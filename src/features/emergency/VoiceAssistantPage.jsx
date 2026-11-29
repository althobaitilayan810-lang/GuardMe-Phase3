import { useNavigate } from 'react-router'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'

export default function VoiceAssistantPage() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6 pb-5">

      <div className="pt-5 text-center space-y-4">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-5xl">
          🎧
        </div>

        <h2 className="text-2xl font-bold text-navy">
          We're Here to Listen
        </h2>

        <p className="text-sm leading-6 text-muted">
          Take a moment. You can share what happened
          or skip this step whenever you want.
        </p>
      </div>

      <Card className="space-y-3 text-center">
        <div className="text-3xl">🎙️</div>

        <h3 className="font-semibold text-navy">
          Voice Assistant
        </h3>

        <p className="text-sm leading-6 text-muted">
          This is an optional demo experience.
          No audio is recorded or transmitted.
        </p>
      </Card>

      <Button
        className="w-full min-h-14"
        onClick={() => navigate('/home/incident-summary')}
      >
        View Incident Summary
      </Button>

      <button
        onClick={() => navigate('/home/incident-summary')}
        className="w-full rounded-xl border border-line bg-white py-4 font-semibold text-navy"
      >
        Skip Assistant
      </button>

    </div>
  )
}