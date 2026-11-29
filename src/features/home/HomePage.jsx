
import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'

function getSavedData(key, fallback = {}) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback))
  } catch {
    return fallback
  }
}

export default function HomePage() {
  const navigate = useNavigate()

  const user = getSavedData('guardme-user')
  const profile = getSavedData('guardme-emergency-profile')
  const contacts = getSavedData('guardme-contacts', [])

  const name = user.name || 'there'

  const profileComplete = Boolean(
    profile.name &&
    profile.birthDate &&
    profile.bloodType
  )

  return (
    <div className="space-y-5 pb-4">

      <div className="space-y-2">
        <p className="text-sm font-semibold text-muted">
          GuardMe
        </p>

        <h2 className="text-2xl font-bold text-navy">
          Hi, {name}.
        </h2>

        <p className="text-sm text-muted">
          Your safety space, always close.
        </p>
      </div>

      <Card className="space-y-4 text-center">
        <div className="space-y-2">
          <div className="text-3xl">🛡️</div>

          <h3 className="font-semibold text-navy">
            Need help?
          </h3>

          <p className="text-sm text-muted">
            We're here whenever you need us.
          </p>
        </div>

        <Button
          variant="sos"
          className="w-full min-h-20 text-2xl font-bold"
          onClick={() => navigate('/home/emergency-help')}
        >
          SOS
        </Button>

        <p className="text-xs text-muted">
          Tap SOS if you need help.
        </p>
      </Card>

      <button
        type="button"
        onClick={() => navigate('/home/profile')}
        className="w-full text-left"
      >
        <Card className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-2xl">
            👤
          </div>

          <div className="flex-1">
            <h3 className="font-semibold text-navy">
              Emergency Profile
            </h3>

            <p className="mt-1 text-sm text-muted">
              {profileComplete
                ? 'Your profile is ready'
                : 'Complete your emergency details'}
            </p>
          </div>

          <span className="text-xl text-muted">›</span>
        </Card>
      </button>

      <button
        type="button"
        onClick={() => navigate('/home/contacts')}
        className="w-full text-left"
      >
        <Card className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pink-100 text-2xl">
            ♡
          </div>

          <div className="flex-1">
            <h3 className="font-semibold text-navy">
              Trusted Contacts
            </h3>

            <p className="mt-1 text-sm text-muted">
              {contacts.length} trusted {contacts.length === 1 ? 'contact' : 'contacts'}
            </p>
          </div>

          <span className="text-xl text-muted">›</span>
        </Card>
      </button>

      <button
        type="button"
        onClick={() => navigate('/home/settings')}
        className="w-full text-left"
      >
        <Card className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-2xl">
            ⚙️
          </div>

          <div className="flex-1">
            <h3 className="font-semibold text-navy">
              Settings & Privacy
            </h3>

            <p className="mt-1 text-sm text-muted">
              Manage your preferences
            </p>
          </div>

          <span className="text-xl text-muted">›</span>
        </Card>
      </button>

      <p className="text-center text-xs text-muted">
        Your safety. Your choices. Always.
      </p>

    </div>
  )
}
