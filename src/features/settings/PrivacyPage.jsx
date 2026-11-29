import { useState } from 'react'
import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'

function getSavedSetting(key) {
  return localStorage.getItem(key) === 'true'
}

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? 'bg-navy' : 'bg-slate-300'
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
          checked ? 'left-6' : 'left-1'
        }`}
      />
    </button>
  )
}

function PermissionRow({
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-navy">
          {title}
        </p>

        <p className="mt-1 text-xs leading-5 text-muted">
          {description}
        </p>

        <span
          className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
            checked
              ? 'bg-green-100 text-green-700'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          {checked ? 'On' : 'Off'}
        </span>
      </div>

      <Toggle
        checked={checked}
        onChange={onChange}
      />
    </div>
  )
}

export default function PrivacyPage() {
  const navigate = useNavigate()

  const [location, setLocation] = useState(
    () => getSavedSetting('guardme-permission-location')
  )

  const [microphone, setMicrophone] = useState(
    () => getSavedSetting('guardme-permission-microphone')
  )

  const [notifications, setNotifications] = useState(
    () => getSavedSetting('guardme-permission-notifications')
  )

  function updateSetting(key, setState, value) {
    setState(value)
    localStorage.setItem(key, String(value))
  }

  return (
    <div className="space-y-5 pb-4">

      <button
        type="button"
        onClick={() => navigate('/home/settings')}
        className="flex items-center gap-2 text-sm font-semibold text-navy"
      >
        ← Back
      </button>

      <div>
        <h2 className="text-xl font-bold text-navy">
          Privacy & Permissions
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted">
          Know what's used, and choose what feels right for you.
        </p>
      </div>

      <Card className="space-y-2">

        {/* Location */}
        <PermissionRow
          title="Location access"
          description="No live GPS in this demo."
          checked={location}
          onChange={(value) =>
            updateSetting(
              'guardme-permission-location',
              setLocation,
              value
            )
          }
        />

        <div className="border-t border-line" />

        {/* Microphone */}
        <PermissionRow
          title="Microphone access"
          description="Voice responses are simulated. No audio is recorded."
          checked={microphone}
          onChange={(value) =>
            updateSetting(
              'guardme-permission-microphone',
              setMicrophone,
              value
            )
          }
        />

        <div className="border-t border-line" />

        {/* Notifications */}
        <PermissionRow
          title="Notification preference"
          description="Manage your notification preferences."
          checked={notifications}
          onChange={(value) =>
            updateSetting(
              'guardme-permission-notifications',
              setNotifications,
              value
            )
          }
        />

      </Card>

      <p className="text-center text-xs text-muted">
        Demo only. No real permissions are requested or activated.
        No real notifications are sent.
      </p>

    </div>
  )
}