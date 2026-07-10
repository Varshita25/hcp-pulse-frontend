import Card from '../Card'
import { useAppSelector } from '../../app/hooks'
import type { AgentEvent } from '../../types/agent'

const EVENT_LABELS: Record<string, string> = {
  intent_classified: 'Intent Classified',
  interaction_extracted: 'Interaction Extracted',
  validation_required: 'Validation Required',
  hcp_resolved: 'HCP Resolved',
  hcp_resolution_failed: 'HCP Resolution Failed',
  hcp_resolution_ambiguous: 'HCP Resolution Ambiguous',
  hcp_id_missing: 'HCP ID Missing',
  interaction_id_missing: 'Interaction ID Missing',
  no_updatable_fields: 'No Updatable Fields',
  clarification_required: 'Clarification Required',
  draft_ready: 'Draft Ready',
  tool_started: 'Tool Started',
  tool_completed: 'Tool Completed',
  confirmation_received: 'Confirmation Received',
  validation_failed: 'Validation Failed',
  signals_analyzed: 'Signals Analyzed',
  hcp_context_retrieved: 'HCP Context Retrieved',
  recommendation_skipped: 'Recommendation Skipped',
}

function toReadableLabel(eventType: string): string {
  if (EVENT_LABELS[eventType]) return EVENT_LABELS[eventType]
  return eventType
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

const STATUS_STYLES: Record<string, string> = {
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  attention: 'bg-amber-50 text-amber-700 border-amber-200',
  failed: 'bg-red-50 text-red-700 border-red-200',
  running: 'bg-accent-soft text-accent-dark border-accent/30',
  'in_progress': 'bg-accent-soft text-accent-dark border-accent/30',
}

function statusBadgeClasses(status: string): string {
  return STATUS_STYLES[status] ?? 'bg-navy-400/10 text-navy-600 border-navy-400/20'
}

function statusLabel(status: string): string {
  if (status === 'in_progress') return 'running'
  return status
}

function EventRow({ event }: { event: AgentEvent }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-lg border border-navy-400/15 bg-white px-3 py-2">
      <div className="min-w-0">
        <p className="text-sm font-medium text-navy-900">
          {toReadableLabel(event.event_type)}
        </p>
        {event.detail && (
          <p className="mt-0.5 truncate text-xs text-navy-500">{event.detail}</p>
        )}
      </div>
      <span
        className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium capitalize ${statusBadgeClasses(
          event.status,
        )}`}
      >
        {statusLabel(event.status)}
      </span>
    </div>
  )
}

function AgentActivity() {
  const events = useAppSelector((state) => state.agent.events)
  const isRunning = useAppSelector((state) => state.agent.isRunning)

  return (
    <Card title="Agent Activity">
      {events.length === 0 && !isRunning ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-navy-400/30 bg-surface py-6 text-center">
          <p className="text-sm text-navy-500">Agent actions will appear here.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {events.map((event, index) => (
            <EventRow key={`${event.event_type}-${index}`} event={event} />
          ))}
          {isRunning && (
            <div className="flex items-center justify-between gap-3 rounded-lg border border-navy-400/15 bg-white px-3 py-2">
              <p className="text-sm font-medium text-navy-900">Agent Running</p>
              <span className="shrink-0 rounded-full border border-accent/30 bg-accent-soft px-2 py-0.5 text-xs font-medium capitalize text-accent-dark">
                running
              </span>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}

export default AgentActivity
