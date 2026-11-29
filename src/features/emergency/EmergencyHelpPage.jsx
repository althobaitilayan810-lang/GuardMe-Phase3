import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { logFriction } from '../../utils/frictionLogger'

const HESITATION_THRESHOLD = 20 * 1000

export default function EmergencyHelpPage() {
  const navigate = useNavigate()

  // Real-Time Friction Logging
useEffect(() => {
  const startedAt = Date.now()

  // Log page opened
  logFriction('emergency-help-opened', 'Emergency Help')

  const timer = window.setTimeout(() => {
    const dwellTimeSeconds = Math.round(
      (Date.now() - startedAt) / 1000
    )

    logFriction(
      'hesitation-time-exceeded',
      'Emergency Help',
      { dwellTimeSeconds }
    )
  }, HESITATION_THRESHOLD)

  return () => {
    window.clearTimeout(timer)
  }
}, [])

  function confirmSOS() {
    logFriction('sos-confirmed', 'Emergency Help', {

    mode: 'demo',

  })
    const alertData = {
      status: 'pending',
      startedAt: new Date().toISOString(),
    }

    localStorage.setItem(
      'guardme-alert-status',
      JSON.stringify(alertData)
    )

    navigate('/home/alert-status')
  }

  function cancelEmergencyHelp() {
  logFriction(
    'emergency-help-cancelled',
    'Emergency Help'
  )

  navigate('/home')
}

  return (
    <div className="space-y-5">

      <div className="text-center space-y-3">
        <div className="text-5xl">🛡️</div>

        <h2 className="text-2xl font-bold text-navy">
          Emergency Help
        </h2>

        <p className="text-sm text-muted">
          Do you need emergency assistance?
        </p>
      </div>

      <Card className="space-y-3 text-center">
        <h3 className="font-semibold text-navy">
          Start Emergency Alert?
        </h3>

        <p className="text-sm leading-6 text-muted">
          Your trusted contacts will appear in the
          simulated alert process.
        </p>

        <p className="text-xs text-muted">
          Demo only. No real alert or message will be sent.
        </p>
      </Card>

      <Button
        variant="sos"
        className="w-full min-h-14"
        onClick={confirmSOS}
      >
        Confirm SOS
      </Button>

      <button
  type="button"
  onClick={cancelEmergencyHelp}
  className="w-full rounded-xl border border-line bg-white py-4 font-semibold text-navy"
>
  Cancel
</button>

    </div>
  )
}