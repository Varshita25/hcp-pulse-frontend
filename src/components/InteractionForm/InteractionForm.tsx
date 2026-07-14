import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { CalendarClock, CheckCircle2, MessageSquareText, Sparkles, Target } from 'lucide-react'
import Card from '../Card'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { resetDraft, updateField } from '../../features/interaction/interactionSlice'
import { agentStateReset } from '../../features/agent/agentSlice'
import type { InteractionDraft, Sentiment } from '../../types/interaction'
import { AgentServiceError, confirmLogInteraction } from '../../services/agentService'
import type { ConfirmLogResponse } from '../../types/agent'

const RESET_DELAY_MS = 2000

const interactionTypes = ['In-person', 'Virtual', 'Phone', 'Email']

const sentimentOptions: { value: Sentiment; label: string }[] = [
  { value: 'positive', label: 'Positive' },
  { value: 'neutral', label: 'Neutral' },
  { value: 'negative', label: 'Negative' },
]

const labelClasses = 'block text-sm font-medium text-navy-800 mb-1.5'
const inputClasses =
  'w-full rounded-lg border border-navy-400 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-500 transition-shadow focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15'
const sectionLabelClasses =
  'flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-500'

function InteractionForm() {
  const draft = useAppSelector((state) => state.interaction)
  const dispatch = useAppDispatch()
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saveResult, setSaveResult] = useState<ConfirmLogResponse | null>(null)
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current)
      }
    }
  }, [])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSaveError(null)
    setSaveResult(null)

    if (draft.hcpId == null) {
      setSaveError('HCP must be resolved before saving.')
      return
    }

    setIsSaving(true)
    try {
      const result = await confirmLogInteraction(draft.hcpId, draft)
      setSaveResult(result)
      resetTimeoutRef.current = setTimeout(() => {
        dispatch(resetDraft())
        dispatch(agentStateReset())
      }, RESET_DELAY_MS)
    } catch (err) {
      const message =
        err instanceof AgentServiceError
          ? err.message
          : 'Something went wrong while saving this interaction.'
      setSaveError(message)
    } finally {
      setIsSaving(false)
    }
  }

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target
    dispatch(updateField({ field: name as keyof InteractionDraft, value }))
  }

  function handleSentimentSelect(value: Sentiment) {
    dispatch(updateField({ field: 'sentiment', value }))
  }

  return (
    <Card
      title="Interaction Record"
      actions={
        draft.hcpId != null ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-dark">
            <Sparkles className="h-3 w-3" strokeWidth={2.5} />
            Synced from Copilot
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-400 px-2.5 py-1 text-xs font-medium text-navy-600">
            Manual entry
          </span>
        )
      }
    >
      <form className="space-y-8" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <p className={sectionLabelClasses}>
            <CalendarClock className="h-3.5 w-3.5" strokeWidth={2.5} />
            Visit Details
          </p>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className={labelClasses} htmlFor="hcpName">
                HCP Name
              </label>
              <input
                id="hcpName"
                name="hcpName"
                type="text"
                placeholder="Dr. Sarah Mitchell"
                className={inputClasses}
                value={draft.hcpName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className={labelClasses} htmlFor="interactionType">
                Interaction Type
              </label>
              <select
                id="interactionType"
                name="interactionType"
                className={inputClasses}
                value={draft.interactionType}
                onChange={handleChange}
              >
                <option value="">Select type</option>
                {interactionTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClasses} htmlFor="date">
                Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                className={inputClasses}
                value={draft.date}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className={labelClasses} htmlFor="time">
                Time
              </label>
              <input
                id="time"
                name="time"
                type="time"
                className={inputClasses}
                value={draft.time}
                onChange={handleChange}
              />
            </div>
            <div className="col-span-2">
              <label className={labelClasses} htmlFor="attendees">
                Attendees
              </label>
              <input
                id="attendees"
                name="attendees"
                type="text"
                placeholder="Names of attendees present"
                className={inputClasses}
                value={draft.attendees}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t border-navy-400 pt-8">
          <p className={sectionLabelClasses}>
            <MessageSquareText className="h-3.5 w-3.5" strokeWidth={2.5} />
            Discussion
          </p>
          <div>
            <label className={labelClasses} htmlFor="topicsDiscussed">
              Topics Discussed
            </label>
            <textarea
              id="topicsDiscussed"
              name="topicsDiscussed"
              rows={3}
              placeholder="Key discussion points"
              className={inputClasses}
              value={draft.topicsDiscussed}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className={labelClasses} htmlFor="materialsShared">
                Materials Shared
              </label>
              <input
                id="materialsShared"
                name="materialsShared"
                type="text"
                placeholder="Brochures, studies, etc."
                className={inputClasses}
                value={draft.materialsShared}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className={labelClasses} htmlFor="samplesDistributed">
                Samples Distributed
              </label>
              <input
                id="samplesDistributed"
                name="samplesDistributed"
                type="text"
                placeholder="Product name and quantity"
                className={inputClasses}
                value={draft.samplesDistributed}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t border-navy-400 pt-8">
          <p className={sectionLabelClasses}>
            <Target className="h-3.5 w-3.5" strokeWidth={2.5} />
            Outcome
          </p>
          <div>
            <span className={labelClasses}>HCP Sentiment</span>
            <div className="inline-flex rounded-lg border border-navy-400 bg-surface p-1">
              {sentimentOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSentimentSelect(option.value)}
                  className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
                    draft.sentiment === option.value
                      ? 'bg-white text-accent shadow-sm ring-1 ring-navy-400'
                      : 'text-navy-500 hover:text-navy-800'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={labelClasses} htmlFor="outcomes">
              Outcomes
            </label>
            <textarea
              id="outcomes"
              name="outcomes"
              rows={2}
              placeholder="Results and agreements from the interaction"
              className={inputClasses}
              value={draft.outcomes}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className={labelClasses} htmlFor="followUpActions">
              Follow-up Actions
            </label>
            <textarea
              id="followUpActions"
              name="followUpActions"
              rows={2}
              placeholder="Next steps and commitments"
              className={inputClasses}
              value={draft.followUpActions}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="border-t border-navy-400 pt-8">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              'Saving...'
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" strokeWidth={2.5} />
                Review &amp; Save
              </>
            )}
          </button>

          {saveError && (
            <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                !
              </span>
              <p className="text-sm text-red-700">{saveError}</p>
            </div>
          )}

          {saveResult && (
            <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
              <div className="text-sm text-emerald-800">
                <p className="font-semibold">Interaction saved successfully.</p>
                {saveResult.interaction_id != null && (
                  <p className="text-emerald-700">Interaction ID: {saveResult.interaction_id}</p>
                )}
                {saveResult.response && <p className="text-emerald-700">{saveResult.response}</p>}
              </div>
            </div>
          )}
        </div>
      </form>
    </Card>
  )
}

export default InteractionForm
