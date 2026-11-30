import { useState, useEffect, useRef } from 'react'
import Card from '../../components/ui/Card'
import { logFriction } from '../../utils/frictionLogger'
import { db, auth, anonymousSignIn } from '../../firebase'
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
  serverTimestamp
} from 'firebase/firestore'



// Activate high contrast
function activateHighContrast() {
  if (
    localStorage.getItem('guardme-high-contrast') === 'true'
  ) return

  localStorage.setItem('guardme-high-contrast', 'true')

  document.documentElement.classList.add('high-contrast')

 logFriction('high-contrast-activated', 'Trusted Contacts', { reason: 'repeated-input-errors' })
}

// Activate simplified interface
function activateSimplifiedUI(setSimplifiedUI) {
  if (
    localStorage.getItem('guardme-simplified-ui') === 'true'
  ) return

  localStorage.setItem('guardme-simplified-ui', 'true')

  setSimplifiedUI(true)

  logFriction('adaptive-simplification-activated', 'Trusted Contacts', { reason: 'repeated-input-errors' })
}

export default function ContactsPage() {
  // Ensure the user is authenticated
  async function ensureUserAuth() {
    if (auth.currentUser) {
      return auth.currentUser
    }

    const credential = await anonymousSignIn()
    return credential.user
  }

  // Load contacts from Firebase
  async function loadContacts() {
    try {
      const user = await ensureUserAuth()

      const contactsQuery = query(
        collection(db, 'trusted_contacts'),
        where('userId', '==', user.uid)
      )

      const snapshot = await getDocs(contactsQuery)

      const firebaseContacts = snapshot.docs.map((item) => ({
        id: item.id,
        name: item.data().name,
        phone: item.data().phone,
      }))

      setContacts(firebaseContacts)

      localStorage.setItem(
        'guardme-contacts',
        JSON.stringify(firebaseContacts)
      )

      console.log('Contacts loaded from Firebase successfully')
    } catch (error) {
      console.error('Failed to load contacts from Firebase:', error)
    }
  }
  const [contacts, setContacts] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('guardme-contacts') || '[]'
      )
    } catch {
      return []
    }
  })

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')
  const [errorField, setErrorField] = useState('')

  const [simplifiedUI, setSimplifiedUI] = useState(false)

  const errorCount = useRef(0)
  const formOpenedAt = useRef(null)
  const nameInputRef = useRef(null)
  const phoneInputRef = useRef(null)

    // Load contacts when the page opens
  useEffect(() => {
    loadContacts()
  }, [])


  // Restore saved accessibility preferences
  useEffect(() => {
    const highContrast =
      localStorage.getItem('guardme-high-contrast') === 'true'

    document.documentElement.classList.toggle(
      'high-contrast',
      highContrast
    )
  }, [])

  // Detect hesitation after 20 seconds
  useEffect(() => {
    if (!showForm) return

    formOpenedAt.current = Date.now()

    logFriction('form-opened', 'Trusted Contacts')

    const timer = setTimeout(() => {
      const dwellTimeSeconds = Math.round(
        (Date.now() - formOpenedAt.current) / 1000
      )

      logFriction('hesitation-time-exceeded', 'Trusted Contacts', {
        dwellTimeSeconds,
      })
    }, 20000)

    return () => clearTimeout(timer)
  }, [showForm])

  // Handle repeated input errors
  function recordInputError(field, message) {
    errorCount.current += 1

    logFriction('input-error', 'Trusted Contacts', {
      field,
      errorCount: errorCount.current,
  })

    setError(message)
    setErrorField(field)

    if (field === 'name') {
      nameInputRef.current?.focus()
    } else {
      phoneInputRef.current?.focus()
    }

    if (errorCount.current >= 3) {
      logFriction('repeated-input-errors', 'Trusted Contacts', {
  errorCount: errorCount.current,
})

      activateHighContrast()
      activateSimplifiedUI(setSimplifiedUI)

      errorCount.current = 0
    }
  }

  function restoreNormalUI() {
  localStorage.setItem('guardme-simplified-ui', 'false')
  localStorage.setItem('guardme-high-contrast', 'false')

  document.documentElement.classList.remove('high-contrast')

  setSimplifiedUI(false)

  logFriction('adaptive-simplification-deactivated', 'Trusted Contacts', {
  reason: 'task-ended',
})

logFriction('high-contrast-deactivated', 'Trusted Contacts', {
  reason: 'task-ended',
})
}

 // Add a trusted contact
async function addContact(e) {
  e.preventDefault()

  if (!name.trim()) {
    recordInputError('name', 'Please enter the contact name.')
    return
  }

  if (!phone.trim()) {
    recordInputError('phone', 'Please enter the phone number.')
    return
  }

  try {
    // Ensure the user is authenticated
    const user = await ensureUserAuth()

    // Save contact to Firebase
    const docRef = await addDoc(collection(db, 'trusted_contacts'), {
      userId: user.uid,
      name: name.trim(),
      phone: phone.trim(),
      createdAt: serverTimestamp(),
    })

    // Use Firebase document ID
    const newContact = {
      id: docRef.id,
      name: name.trim(),
      phone: phone.trim(),
    }

    // Update local state and localStorage
    const updated = [...contacts, newContact]
    setContacts(updated)

    localStorage.setItem(
      'guardme-contacts',
      JSON.stringify(updated)
    )

    logFriction('contact-added', 'Trusted Contacts')

    // Restore normal interface after successful completion
    errorCount.current = 0
    restoreNormalUI()

    setName('')
    setPhone('')
    setError('')
    setErrorField('')
    setShowForm(false)

  } catch (error) {
    console.error('Failed to save contact to Firebase:', error)
    setError('Unable to save contact. Please check your connection and try again.')
  }
}

  // Delete a trusted contact
  async function deleteContact(id) {
    try {
      // Ensure the user is authenticated
      const user = await ensureUserAuth()

      // Delete contact from Firebase
      await deleteDoc(doc(db, 'trusted_contacts', id))

      // Update local state
      const updated = contacts.filter(
        (contact) => contact.id !== id
      )

      setContacts(updated)

      // Update localStorage
      localStorage.setItem(
        'guardme-contacts',
        JSON.stringify(updated)
      )

      logFriction('contact-deleted', 'Trusted Contacts')

    } catch (error) {
      console.error('Failed to delete contact:', error)
      setError('Unable to delete contact. Please try again.')
    }
  }

  function openForm() {
    setShowForm(true)
    setError('')
    setErrorField('')
  }

  function cancelForm() {
  logFriction('form-cancelled', 'Trusted Contacts', {
  dwellTimeSeconds: formOpenedAt.current
    ? Math.round((Date.now() - formOpenedAt.current) / 1000)
    : 0,
})

  restoreNormalUI()

  setShowForm(false)
  setError('')
  setErrorField('')
}

  return (
    <div className="space-y-5">

      {!simplifiedUI && (
        <div>
          <h2 className="text-xl font-bold text-navy">
            Your trusted people
          </h2>

          <p className="mt-2 text-sm text-muted">
            Add people you trust and can turn to when you need support.
          </p>
        </div>
      )}

      {simplifiedUI && (
        <Card className="border-2 border-navy space-y-2">
          <h3 className="font-bold text-navy">
            Let's make this easier.
          </h3>

          <p className="text-sm leading-6 text-muted">
            Complete one field at a time.
            Check the highlighted field and follow the instructions.
          </p>
        </Card>
      )}

      {!simplifiedUI && (
        <Card className="space-y-3">

          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-navy">
              Trusted contacts
            </h3>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-navy">
              {contacts.length} contacts
            </span>
          </div>

          {contacts.length === 0 ? (
            <div className="py-8 text-center">
              <div className="text-4xl">♡</div>

              <p className="mt-3 font-semibold text-navy">
                No contacts added yet
              </p>

              <p className="mt-2 text-sm text-muted">
                Add someone you trust to your safety circle.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center justify-between rounded-xl border border-line p-3"
                >
                  <div>
                    <p className="font-semibold text-navy">
                      {contact.name}
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      {contact.phone}
                    </p>
                  </div>

                  <button
                    onClick={() => deleteContact(contact.id)}
                    className="text-sm font-semibold text-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

        </Card>
      )}

      {showForm ? (
        <Card className="space-y-4">

          <h3 className="font-semibold text-navy">
            Add a trusted contact
          </h3>

          <form
            onSubmit={addContact}
            noValidate
            className="space-y-4"
          >

            <label className="block space-y-2 text-sm font-medium">
              Full Name

              <input
                ref={nameInputRef}
                value={name}
                onChange={(e) => {
                  setName(e.target.value)

                  if (errorField === 'name') {
                    setError('')
                    setErrorField('')
                  }
                }}
                placeholder="Enter full name"
                aria-invalid={errorField === 'name'}
                className={`w-full rounded-xl border px-4 py-3 outline-none focus:border-navy ${
                  errorField === 'name'
                    ? 'border-red-500 bg-red-50'
                    : 'border-line'
                }`}
              />
            </label>

            <label className="block space-y-2 text-sm font-medium">
              Phone Number

              <input
                ref={phoneInputRef}
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value)

                  if (errorField === 'phone') {
                    setError('')
                    setErrorField('')
                  }
                }}
                placeholder="+966 5XXXXXXXX"
                aria-invalid={errorField === 'phone'}
                className={`w-full rounded-xl border px-4 py-3 outline-none focus:border-navy ${
                  errorField === 'phone'
                    ? 'border-red-500 bg-red-50'
                    : 'border-line'
                }`}
              />
            </label>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-navy py-3 font-semibold text-white"
            >
              Save Contact
            </button>

            <button
              type="button"
              onClick={cancelForm}
              className="w-full rounded-xl border border-line py-3 font-semibold text-navy"
            >
              Cancel
            </button>

          </form>
        </Card>
      ) : (
        <button
          onClick={openForm}
          className="w-full rounded-xl bg-navy py-4 font-semibold text-white"
        >
          + Add Trusted Contact
        </button>
      )}

      <p className="text-center text-xs text-muted">
        Demo only. Contacts are stored locally on this device.
      </p>

    </div>
  )
}