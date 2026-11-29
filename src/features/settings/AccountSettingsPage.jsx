
import { useState } from 'react'
import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'

function getUser() {
  try {
    return JSON.parse(
      localStorage.getItem('guardme-user') || '{}'
    )
  } catch {
    return {}
  }
}

export default function AccountSettingsPage() {
  const navigate = useNavigate()

  const [user, setUser] = useState(getUser)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function updateUser(key, value) {
    setUser((old) => ({
      ...old,
      [key]: value,
    }))
    setMessage('')
    setError('')
  }

  function saveAccount(e) {
    e.preventDefault()

    const updated = {
      ...getUser(),
      ...user,
      name: (user.name || '').trim(),
      email: (user.email || '').trim(),
    }

    if (!updated.name || !updated.email) {
      setError('Please enter your name and email.')
      return
    }

    localStorage.setItem(
      'guardme-user',
      JSON.stringify(updated)
    )

    let profile = {}

    try {
      profile = JSON.parse(
        localStorage.getItem('guardme-profile') || '{}'
      )
    } catch {
      profile = {}
    }

    localStorage.setItem(
      'guardme-profile',
      JSON.stringify({
        ...profile,
        name: updated.name,
      })
    )

    setUser(updated)
    setMessage('Your account details have been updated.')
    setError('')
  }

  return (
    <div className="space-y-5 pb-5">

      <button
        type="button"
        onClick={() => navigate('/home/settings')}
        className="flex items-center gap-2 text-sm font-semibold text-navy"
      >
        ← Back to Settings
      </button>

      <div>
        <h2 className="text-xl font-bold text-navy">
          Account Settings
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Manage your personal account details.
        </p>
      </div>

      <form onSubmit={saveAccount}>
        <Card className="space-y-4">

          <h3 className="font-semibold text-navy">
            Personal Information
          </h3>

          <label className="block space-y-2 text-sm font-medium text-ink">
            Full Name
            <input
              type="text"
              value={user.name || ''}
              onChange={(e) =>
                updateUser('name', e.target.value)
              }
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-navy"
            />
          </label>

          <label className="block space-y-2 text-sm font-medium text-ink">
            Email Address
            <input
              type="email"
              value={user.email || ''}
              onChange={(e) =>
                updateUser('email', e.target.value)
              }
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-navy"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-navy py-3.5 text-sm font-semibold text-white hover:bg-navy-pressed"
          >
            Save Changes
          </button>

        </Card>
      </form>

      <Card className="space-y-3">
        <h3 className="font-semibold text-navy">
          Password & Security
        </h3>

        <p className="text-sm leading-6 text-muted">
          Need to change or reset your password?
          You can request a password reset using your account email.
        </p>

        <button
          type="button"
          onClick={() => navigate('/recovery')}
          className="w-full rounded-xl border border-navy py-3.5 text-sm font-semibold text-navy hover:bg-slate-50"
        >
          Reset Password →
        </button>
      </Card>

      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-center text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {message && (
        <p className="rounded-xl bg-green-50 p-3 text-center text-sm font-medium text-green-700">
          ✓ {message}
        </p>
      )}

      <p className="text-center text-xs text-muted">
        Demo only. Account information is stored locally on this device.
      </p>

    </div>
  )
}
