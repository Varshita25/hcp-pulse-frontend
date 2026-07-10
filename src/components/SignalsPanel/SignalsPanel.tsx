import Card from '../Card'

function SignalsPanel() {
  return (
    <Card title="AI Extracted Signals">
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-navy-400/30 bg-surface py-8 text-center">
        <p className="text-sm text-navy-500">
          Signals will appear after the agent analyzes the interaction.
        </p>
      </div>
    </Card>
  )
}

export default SignalsPanel
