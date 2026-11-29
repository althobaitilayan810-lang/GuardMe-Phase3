import { useState } from 'react'
import Card from '../../components/ui/Card'

const initialProfile = {
  name: '',
  birthDate: '',
  bloodType: '',
  allergies: '',
  medications: '',
  conditions: '',
  notes: '',
}

function Field({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="block space-y-2 text-sm font-medium text-ink">
      {label}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        lang={type === 'date' ? 'en' : undefined}
        dir={type === 'date' ? 'ltr' : undefined}
        className={`w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-navy ${
        type === 'date' ? 'text-left' : ''
        }`}
      />
    </label>
  )
}

function TextArea({ label, value, onChange, placeholder }) {
  return (
    <label className="block space-y-2 text-sm font-medium text-ink">
      {label}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={3}
        className="w-full resize-y rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-navy"
      />
    </label>
  )
}

export default function EditProfilePage()  {
  const [profile, setProfile] = useState(() => {
    try {
      return {
        ...initialProfile,
        ...JSON.parse(localStorage.getItem('guardme-emergency-profile') || '{}'),
      }
    } catch {
      return initialProfile
    }
  })

  const [saved, setSaved] = useState(false)

  function update(key, value) {
    setProfile((old) => ({ ...old, [key]: value }))
    setSaved(false)
  }

  function saveProfile(e) {
    e.preventDefault()

    localStorage.setItem(
      'guardme-emergency-profile',
      JSON.stringify(profile)
    )

    setSaved(true)
  }

  return (
    <div className="space-y-5">

      <div>
        <h2 className="text-xl font-bold text-navy">
          Emergency Profile
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Keep important information available in case of an emergency.
        </p>
      </div>

      <Card className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-2xl">
            👤
          </div>
          <div>
            <p className="font-semibold text-navy">
              Personal Information
            </p>
            <p className="text-xs text-muted">
              Basic details about you
            </p>
          </div>
        </div>
      </Card>

      <form onSubmit={saveProfile} className="space-y-5">

        <Card className="space-y-4">
          <h3 className="font-semibold text-navy">
            Personal Details
          </h3>

          <Field
            label="Full Name"
            value={profile.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Enter your full name"
          />

          <label className="block space-y-2 text-sm font-medium text-ink">
            Date of Birth
            <input
              type="text"
              dir="ltr"
              lang="en"
              value={profile.birthDate}
              onChange={(e) => update('birthDate', e.target.value)}
              placeholder="YYYY-MM-DD"
              onFocus={(e) => {
                e.target.type = 'date'
              }}
              onBlur={(e) => {
                e.target.type = 'text'
              }}
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-left outline-none focus:border-navy"
            />
          </label>

          <label className="block space-y-2 text-sm font-medium text-ink">
            Blood Type
            <select
              value={profile.bloodType}
              onChange={(e) => update('bloodType', e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-4 py-3"
            >
              <option value="">Select blood type</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
              <option value="Unknown">I don't know</option>
            </select>
          </label>
        </Card>

        <Card className="space-y-4">
          <h3 className="font-semibold text-navy">
            Medical Information
          </h3>

          <TextArea
            label="Allergies"
            value={profile.allergies}
            onChange={(e) => update('allergies', e.target.value)}
            placeholder="List any allergies..."
          />

          <TextArea
            label="Medications"
            value={profile.medications}
            onChange={(e) => update('medications', e.target.value)}
            placeholder="List current medications..."
          />

          <TextArea
            label="Medical Conditions"
            value={profile.conditions}
            onChange={(e) => update('conditions', e.target.value)}
            placeholder="List any medical conditions..."
          />
        </Card>

        <Card className="space-y-3">
          <h3 className="font-semibold text-navy">
            Emergency Notes
          </h3>

          <TextArea
            label="Additional Information"
            value={profile.notes}
            onChange={(e) => update('notes', e.target.value)}
            placeholder="Anything else emergency responders should know..."
          />
        </Card>

        <button
          type="submit"
          className="w-full rounded-xl bg-navy py-4 font-semibold text-white hover:bg-navy-pressed"
        >
          Save Emergency Profile
        </button>

        {saved && (
          <p className="rounded-xl bg-green-50 p-3 text-center text-sm font-medium text-green-700">
            ✓ Your profile has been saved successfully.
          </p>
        )}

      </form>

      <p className="text-center text-xs text-muted">
        Demo only. Information is stored locally on this device.
      </p>

    </div>
  )
}