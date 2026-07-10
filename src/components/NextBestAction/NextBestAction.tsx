import Card from '../Card'

function NextBestAction() {
  return (
    <Card title="Next Best Action">
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-navy-400/30 bg-surface py-8 text-center">
        <p className="text-sm text-navy-500">
          Recommendations will appear after interaction analysis.
        </p>
      </div>
    </Card>
  )
}

export default NextBestAction
