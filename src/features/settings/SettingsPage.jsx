import { useState } from 'react'
import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'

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

function SettingRow({ title, description, children }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-navy">{title}</p>
        <p className="mt-1 text-xs leading-5 text-muted">
          {description}
        </p>
      </div>
      {children}
    </div>
  )
}

export default function SettingsPage() {
  const navigate = useNavigate()

  const [shareHealth, setShareHealth] = useState(() => {
    return localStorage.getItem('guardme-share-health') === 'true'
  })

  function updateShareHealth(value) {
    setShareHealth(value)
    localStorage.setItem('guardme-share-health', String(value))
  }

  function logout() {
    navigate('/welcome')
  }

  return (
    <div className="space-y-5 pb-4">

      <div>
        <h2 className="text-xl font-bold text-navy">
          Settings & Privacy
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          A few simple choices. Always yours.
        </p>
      </div>

      {/* Account Settings */}
      <Card className="space-y-3">
        <h3 className="font-semibold text-navy">
          Account Settings
        </h3>

        <button
          type="button"
          onClick={() => navigate('/home/account-settings')}
          className="w-full rounded-xl border border-line bg-white py-3 text-sm font-semibold text-navy hover:bg-slate-50"
        >
          Manage Account Details →
        </button>
      </Card>

      {/* Privacy */}
      <button
        type="button"
        onClick={() => navigate('/home/privacy')}
        className="w-full rounded-xl border border-line bg-white py-3 text-sm font-semibold text-navy"
      >
        Manage Privacy & Permissions →
      </button>

      {/* Health Information */}
      <Card className="space-y-3">
        <button
          type="button"
          onClick={() => navigate('/home/profile')}
          className="flex w-full items-center justify-between text-left"
        >
          <div>
            <p className="font-semibold text-navy">
              Your health information
            </p>
            <p className="mt-1 text-xs leading-5 text-muted">
              You can edit or clear it at any time.
            </p>
          </div>
          <span className="text-xl text-muted">›</span>
        </button>

        <div className="border-t border-line" />

        <SettingRow
          title="Share health information during an alert"
          description="When enabled, saved health details can be included in the simulated alert summary."
        >
          <Toggle
            checked={shareHealth}
            onChange={updateShareHealth}
          />
        </SettingRow>
      </Card>

      {/* Logout */}
      <button
        type="button"
        onClick={logout}
        className="w-full rounded-xl border border-line bg-white py-4 text-sm font-semibold text-navy hover:bg-slate-50"
      >
        Log Out
      </button>

      <p className="text-center text-xs text-muted">
        Demo only. No real permissions or notifications are activated.
      </p>

    </div>
  )
}