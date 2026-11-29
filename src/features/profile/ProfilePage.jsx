import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'

function getSavedData(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}')
  } catch {
    return {}
  }
}

function InfoItem({ label, value }) {
  return (
    <div className="border-b border-line py-3 last:border-0">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="mt-1 text-sm font-medium text-navy whitespace-pre-wrap">
        {value?.trim() || 'Not provided'}
      </p>
    </div>
  )
}

export default function ProfilePage() {
  const navigate = useNavigate()

  const emergency = getSavedData('guardme-emergency-profile')
  const setup = getSavedData('guardme-profile')
  const user = getSavedData('guardme-user')

  const fullName =
    emergency.name || setup.name || user.name || 'Your name'

  return (
    <div className="space-y-5 pb-4">

      <div>
        <h2 className="text-xl font-bold text-navy">
          Your Information
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          The details you choose to keep close.
        </p>
      </div>

      <Card className="space-y-3">
        <h3 className="font-semibold text-navy">
          Emergency Profile
        </h3>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl">
            👤
          </div>

          <div>
            <p className="text-xs text-muted">Full Name</p>
            <p className="font-semibold text-navy">{fullName}</p>
          </div>
        </div>

        <InfoItem
          label="Date of Birth"
          value={emergency.birthDate}
        />

        <InfoItem
          label="Blood Type"
          value={emergency.bloodType}
        />
      </Card>

      <Card className="space-y-2">
        <h3 className="font-semibold text-navy">
          Health Information
        </h3>

        <InfoItem
          label="Allergies"
          value={emergency.allergies}
        />

        <InfoItem
          label="Medications"
          value={emergency.medications}
        />

        <InfoItem
          label="Medical Conditions"
          value={emergency.conditions}
        />

        <div className="pt-2">
          <p className="text-sm font-semibold text-navy">
            Emergency Notes
          </p>

          <p className="mt-2 text-sm text-muted whitespace-pre-wrap">
            {emergency.notes?.trim() || 'Not provided'}
          </p>
        </div>
      </Card>

      <button
        type="button"
        onClick={() => navigate('/home/profile/edit')}
        className="w-full rounded-xl bg-navy py-4 font-semibold text-white hover:bg-navy-pressed"
      >
        Edit Profile
      </button>

      <p className="text-center text-xs text-muted">
        Demo only. Your information is stored locally on this device.
      </p>

    </div>
  )
}