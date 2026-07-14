import { Activity } from 'lucide-react'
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
  running: 'bg-blue-50 text-blue-700 border-blue-200',
  'in_progress': 'bg-blue-50 text-blue-700 border-blue-200',
}

const STATUS_DOT_STYLES: Record<string, string> = {
  completed: 'bg-emerald-500',
  attention: 'bg-amber-500',
  failed: 'bg-red-500',
  running: 'bg-accent',
  'in_progress': 'bg-accent',
}

function statusBadgeClasses(status: string): string {
  return STATUS_STYLES[status] ?? 'bg-navy-400 text-navy-600 border-navy-400'
}

function statusDotClasses(status: string): string {
  return STATUS_DOT_STYLES[status] ?? 'bg-navy-500'
}

function statusLabel(status: string): string {
  if (status === 'in_progress') return 'running'
  return status
}

function EventRow({ event, isLast }: { event: AgentEvent; isLast: boolean }) {
  return (
    <div className="relative flex gap-3 pb-4">
      {!isLast && (
        <span className="absolute left-[5px] top-3 h-full w-px bg-navy-400" aria-hidden="true" />
      )}
      <span
        className={`relative mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-white ${statusDotClasses(
          event.status,
        )}`}
      />
      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-navy-900">{toReadableLabel(event.event_type)}</p>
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
    </div>
  )
}

function AgentActivity() {
  const events = useAppSelector((state) => state.agent.events)
  const isRunning = useAppSelector((state) => state.agent.isRunning)

  return (
    <Card
      title={
        <>
          <Activity className="h-4 w-4 text-accent" strokeWidth={2.5} />
          Agent Activity
        </>
      }
    >
      {events.length === 0 && !isRunning ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-navy-400 bg-surface py-8 text-center">
          <p className="text-sm text-navy-500">Agent actions will appear here.</p>
        </div>
      ) : (
        <div className="flex flex-col">
          {events.map((event, index) => (
            <EventRow
              key={`${event.event_type}-${index}`}
              event={event}
              isLast={index === events.length - 1 && !isRunning}
            />
          ))}
          {isRunning && (
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-accent ring-4 ring-white" />
              <div className="flex flex-1 items-center justify-between gap-3">
                <p className="text-sm font-medium text-navy-900">Agent Running</p>
                <span className="shrink-0 rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-medium capitalize text-blue-700">
                  running
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}

export default AgentActivity
