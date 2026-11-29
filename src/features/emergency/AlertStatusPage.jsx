import { useState } from 'react'
import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'

function getAlertStatus() {
  try {
    return JSON.parse(
      localStorage.getItem('guardme-alert-status') || 'null'
    ) || {
      status: 'pending',
      startedAt: new Date().toISOString(),
    }
  } catch {
    return {
      status: 'pending',
      startedAt: new Date().toISOString(),
    }
  }
}

function getContacts() {
  try {
    const contacts = JSON.parse(
      localStorage.getItem('guardme-contacts') || '[]'
    )
    return Array.isArray(contacts) ? contacts : []
  } catch {
    return []
  }
}

export default function AlertStatusPage() {
  const navigate = useNavigate()
  const [alert, setAlert] = useState(getAlertStatus)
  const [showCancel, setShowCancel] = useState(false)
  const [contacts] = useState(getContacts)

  const safe = alert.status === 'resolved'
  const pending = alert.status === 'pending'

  function markSafe() {
    const updated = {
      ...alert,
      status: 'resolved',
      resolvedAt: new Date().toISOString(),
    }

    localStorage.setItem(
      'guardme-alert-status',
      JSON.stringify(updated)
    )

    setAlert(updated)
  }

  function cancelAlert() {
    const updated = {
      ...alert,
      status: 'cancelled',
      cancelledAt: new Date().toISOString(),
    }

    localStorage.setItem(
      'guardme-alert-status',
      JSON.stringify(updated)
    )

    navigate('/home/alert-cancelled')
  }

  return (
    <div className="space-y-5 pb-5">

      <div className="space-y-3 text-center">
        <div className="text-5xl">
          {safe ? '✅' : '🚨'}
        </div>

        <h2 className="text-2xl font-bold text-navy">
          {safe ? 'You Are Safe' : 'Your Alert Status'}
        </h2>

        <p className="text-sm text-muted">
          {safe
            ? 'Your emergency session has ended.'
            : 'Your emergency alert is being processed in demo mode.'}
        </p>
      </div>

      <Card className="space-y-4">

        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-navy">
            Alert Status
          </span>

          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
            safe
              ? 'bg-green-100 text-green-700'
              : 'bg-amber-100 text-amber-700'
          }`}>
            {safe ? 'Resolved' : 'Pending'}
          </span>
        </div>

        <div className="border-t border-line" />

        <div>
          <p className="text-sm font-semibold text-navy">
            Emergency Alert
          </p>
          <p className="mt-1 text-sm text-muted">
            {safe
              ? 'You marked yourself as safe.'
              : 'Your emergency session is active in demo mode.'}
          </p>
        </div>

        <div className="border-t border-line" />

        <div>
          <p className="text-sm font-semibold text-navy">
            Trusted Contacts
          </p>

          {contacts.length === 0 ? (
            <p className="mt-2 text-sm text-muted">
              No trusted contacts added yet.
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center gap-3 rounded-xl border border-line p-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-lg">
                    ♡
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-navy">
                      {contact.name}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {contact.phone}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-line" />

        <div>
          <p className="text-sm font-semibold text-navy">
            Location
          </p>
          <p className="mt-1 text-sm text-muted">
            <span className="font-semibold">Not enabled</span>
            {' '}· Live location is not being shared.
          </p>
        </div>

        <div className="border-t border-line" />

        <div>
          <p className="text-sm font-semibold text-navy">
            Notifications
          </p>
          <p className="mt-1 text-sm text-muted">
            No notifications have been sent.
          </p>
        </div>

      </Card>

      {!safe && (
        <>
          <Button
            className="w-full min-h-14"
            onClick={() => navigate('/home/voice-assistant')}
          >
            Voice Assistant
          </Button>

          <button
            onClick={() => navigate('/home/incident-summary')}
            className="w-full rounded-xl border border-line bg-white py-4 font-semibold text-navy"
          >
            Skip Assistant · View Summary
          </button>

          <button
            onClick={() => setShowCancel(true)}
            className="w-full rounded-xl border border-red-200 bg-white py-4 font-semibold text-red-600"
          >
            Cancel Alert
          </button>

          <button
            onClick={markSafe}
            className="w-full text-sm font-semibold text-muted"
          >
            I'm Safe
          </button>
        </>
      )}

      {safe && (
        <Button
          className="w-full min-h-14"
          onClick={() => navigate('/home')}
        >
          Return to Home
        </Button>
      )}

      <p className="text-center text-xs text-muted">
        Demo only. No real alerts, notifications or location sharing are activated.
      </p>

      {/* Cancel Confirmation Modal */}
      {showCancel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-4 text-center text-4xl">
              ⚠️
            </div>

            <h3 className="text-center text-xl font-bold text-navy">
              Cancel this alert?
            </h3>

            <p className="mt-3 text-center text-sm leading-6 text-muted">
              Are you sure you want to cancel this emergency session?
              You can keep it active if you still need assistance.
            </p>

            <div className="mt-6 space-y-3">

              <button
                onClick={cancelAlert}
                className="w-full rounded-xl bg-red-600 py-4 font-semibold text-white"
              >
                Yes, Cancel Alert
              </button>

              <button
                onClick={() => setShowCancel(false)}
                className="w-full rounded-xl border border-line bg-white py-4 font-semibold text-navy"
              >
                Keep Alert
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  )
}