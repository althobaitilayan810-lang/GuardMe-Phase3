import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'

export default function AlertCancelledPage() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6 pt-8">

      <div className="text-center space-y-4">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-5xl">
          🛡️
        </div>

        <h2 className="text-2xl font-bold text-navy">
          Alert Cancelled
        </h2>

        <p className="text-sm leading-6 text-muted">
          Your demo emergency session has been cancelled.
        </p>
      </div>

      <Card className="space-y-4">

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-navy">
            Alert Status
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Cancelled
          </span>
        </div>

        <div className="border-t border-line" />

        <div>
          <p className="text-sm font-semibold text-navy">
            Notifications
          </p>

          <p className="mt-1 text-sm text-muted">
            No emergency notifications were sent.
          </p>
        </div>

        <div className="border-t border-line" />

        <div>
          <p className="text-sm font-semibold text-navy">
            Location
          </p>

          <p className="mt-1 text-sm text-muted">
            No location was shared.
          </p>
        </div>

      </Card>

      <Button
        className="w-full min-h-14"
        onClick={() => navigate('/home')}
      >
        Return Home
      </Button>

      <p className="text-center text-xs text-muted">
        Demo only. No real emergency alert was sent.
      </p>

    </div>
  )
}