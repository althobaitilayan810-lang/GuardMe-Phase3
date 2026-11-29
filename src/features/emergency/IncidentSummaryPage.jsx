import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'

function getData(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}')
  } catch {
    return {}
  }
}

function Info({ label, value }) {
  return (
    <div className="border-b border-line py-3 last:border-0">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-sm font-medium text-navy whitespace-pre-wrap">
        {value?.trim() || 'Not provided'}
      </p>
    </div>
  )
}

export default function IncidentSummaryPage() {
  const navigate = useNavigate()

  const profile = getData('guardme-emergency-profile')
  const user = getData('guardme-user')

  return (
    <div className="space-y-5 pb-5">

      <div className="text-center space-y-3">
        <div className="text-5xl">📋</div>

        <h2 className="text-2xl font-bold text-navy">
          Here's What's You've Shared
        </h2>

        <p className="text-sm leading-6 text-muted">
          Review the information included in your demo emergency summary.
        </p>
      </div>

      <Card className="space-y-3">
        <h3 className="font-semibold text-navy">
          Personal Information
        </h3>

        <Info
          label="Full Name"
          value={profile.name || user.name}
        />

        <Info
          label="Date of Birth"
          value={profile.birthDate}
        />

        <Info
          label="Blood Type"
          value={profile.bloodType}
        />
      </Card>

      <Card className="space-y-3">
        <h3 className="font-semibold text-navy">
          Health Information
        </h3>

        <Info label="Allergies" value={profile.allergies} />

        <Info label="Medications" value={profile.medications} />

        <Info label="Medical Conditions" value={profile.conditions} />

        <Info label="Emergency Notes" value={profile.notes} />
      </Card>

      <Card className="space-y-3">
        <h3 className="font-semibold text-navy">
          Location Information
        </h3>

        <Info
          label="Live Location"
          value="Not enabled · No GPS location shared."
        />

        <Info
          label="Manually Entered Location"
          value="No manual location provided."
        />
      </Card>

      <Card className="space-y-2">
        <h3 className="font-semibold text-navy">
          Notification Status
        </h3>

        <p className="text-sm text-muted">
          No notifications or emergency messages have been sent.
        </p>
      </Card>

      <Button
        className="w-full min-h-14"
        onClick={() => navigate('/home/alert-status')}
      >
        Back to Alert Status
      </Button>

    </div>
  )
}