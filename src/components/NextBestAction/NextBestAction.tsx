import { CheckCircle2, Clock, MessageSquareText, Target, TrendingUp } from 'lucide-react'
import Card from '../Card'
import { useAppSelector } from '../../app/hooks'

const PRIORITY_BADGE_CLASSES: Record<string, string> = {
  high: 'bg-red-50 text-red-700 border-red-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

function NextBestAction() {
  const nextBestAction = useAppSelector((state) => state.agent.nextBestAction)

  if (!nextBestAction) {
    return (
      <Card
        title={
          <>
            <TrendingUp className="h-4 w-4 text-accent" strokeWidth={2.5} />
            Next Best Action
          </>
        }
      >
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-navy-400 bg-surface py-8 text-center">
          <p className="text-sm text-navy-500">
            Recommendations will appear after interaction analysis.
          </p>
        </div>
      </Card>
    )
  }

  const priorityKey = nextBestAction.priority?.toLowerCase()
  const priorityBadgeClass = PRIORITY_BADGE_CLASSES[priorityKey] ?? PRIORITY_BADGE_CLASSES.low

  return (
    <Card
      title={
        <>
          <TrendingUp className="h-4 w-4 text-accent" strokeWidth={2.5} />
          Next Best Action
        </>
      }
      className="border-l-4 border-l-accent"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3">
          {nextBestAction.priority && (
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${priorityBadgeClass}`}
            >
              {nextBestAction.priority} priority
            </span>
          )}
          {nextBestAction.suggested_timing && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-navy-500">
              <Clock className="h-3.5 w-3.5" strokeWidth={2.5} />
              {nextBestAction.suggested_timing}
            </span>
          )}
        </div>

        {nextBestAction.action && (
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy-500">
              <Target className="h-3.5 w-3.5" strokeWidth={2.5} />
              Recommended Action
            </p>
            <p className="mt-1.5 text-sm font-medium text-navy-900">{nextBestAction.action}</p>
          </div>
        )}

        {nextBestAction.reason && (
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy-500">
              <MessageSquareText className="h-3.5 w-3.5" strokeWidth={2.5} />
              Reason
            </p>
            <p className="mt-1.5 text-sm text-navy-900">{nextBestAction.reason}</p>
          </div>
        )}

        {nextBestAction.preparation_items.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">
              Preparation
            </p>
            <ul className="mt-1.5 flex flex-col gap-1.5">
              {nextBestAction.preparation_items.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-navy-900">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  )
}

export default NextBestAction
