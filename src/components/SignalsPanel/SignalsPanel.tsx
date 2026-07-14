import { Sparkles } from 'lucide-react'
import Card from '../Card'
import { useAppSelector } from '../../app/hooks'
import type { DetectedSignals } from '../../types/agent'

const SIGNAL_LABELS: Record<keyof Pick<
  DetectedSignals,
  'positive_signals' | 'objections' | 'requests' | 'competitor_mentions' | 'unresolved_questions'
>, string> = {
  positive_signals: 'Positive Signals',
  objections: 'Objections',
  requests: 'Requests',
  competitor_mentions: 'Competitor Mentions',
  unresolved_questions: 'Unresolved Questions',
}

const SIGNAL_KEYS = Object.keys(SIGNAL_LABELS) as Array<keyof typeof SIGNAL_LABELS>

const CHIP_CLASSES: Record<keyof typeof SIGNAL_LABELS, string> = {
  positive_signals: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  objections: 'bg-red-50 text-red-700 border-red-200',
  requests: 'bg-blue-50 text-blue-700 border-blue-200',
  competitor_mentions: 'bg-purple-50 text-purple-700 border-purple-200',
  unresolved_questions: 'bg-amber-50 text-amber-700 border-amber-200',
}

const OVERALL_SIGNAL_CLASSES: Record<string, string> = {
  positive: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  mixed: 'bg-amber-50 text-amber-700 border-amber-200',
  negative: 'bg-red-50 text-red-700 border-red-200',
  neutral: 'bg-navy-400 text-navy-600 border-navy-400',
}

function SignalsPanel() {
  const detectedSignals = useAppSelector((state) => state.agent.detectedSignals)

  if (!detectedSignals) {
    return (
      <Card
        title={
          <>
            <Sparkles className="h-4 w-4 text-accent" strokeWidth={2.5} />
            AI Extracted Signals
          </>
        }
      >
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-navy-400 bg-surface py-8 text-center">
          <p className="text-sm text-navy-500">
            Signals will appear after the agent analyzes the interaction.
          </p>
        </div>
      </Card>
    )
  }

  const nonEmptyKeys = SIGNAL_KEYS.filter((key) => detectedSignals[key]?.length > 0)
  const overallClass =
    OVERALL_SIGNAL_CLASSES[detectedSignals.overall_signal] ?? OVERALL_SIGNAL_CLASSES.neutral

  return (
    <Card
      title={
        <>
          <Sparkles className="h-4 w-4 text-accent" strokeWidth={2.5} />
          AI Extracted Signals
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${overallClass}`}
          >
            {detectedSignals.overall_signal}
          </span>
          <span className="text-xs font-medium text-navy-500">
            {Math.round(detectedSignals.confidence_score * 100)}% confidence
          </span>
        </div>

        {nonEmptyKeys.length === 0 ? (
          <p className="text-sm text-navy-500">No supported signals detected.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {nonEmptyKeys.map((key) => (
              <div key={key} className="flex flex-col gap-1.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">
                  {SIGNAL_LABELS[key]}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {detectedSignals[key].map((item, index) => (
                    <span
                      key={`${key}-${index}`}
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium ${CHIP_CLASSES[key]}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}

export default SignalsPanel
