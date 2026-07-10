import type { ChangeEvent } from 'react'
import Card from '../Card'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { updateField } from '../../features/interaction/interactionSlice'
import type { InteractionDraft, Sentiment } from '../../types/interaction'

const interactionTypes = ['Meeting', 'Call', 'Email', 'Conference', 'Other']

const sentimentOptions: { value: Sentiment; label: string }[] = [
  { value: 'positive', label: 'Positive' },
  { value: 'neutral', label: 'Neutral' },
  { value: 'negative', label: 'Negative' },
]

const labelClasses = 'block text-sm font-medium text-navy-800 mb-1.5'
const inputClasses =
  'w-full rounded-lg border border-navy-400/30 bg-white px-3 py-2 text-sm text-navy-900 placeholder:text-navy-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20'

function InteractionForm() {
  const draft = useAppSelector((state) => state.interaction)
  const dispatch = useAppDispatch()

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
    <Card title="Interaction Draft">
      <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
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
        </div>

        <div>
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

        <div className="grid grid-cols-2 gap-4">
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

        <div>
          <span className={labelClasses}>HCP Sentiment</span>
          <div className="flex gap-2">
            {sentimentOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSentimentSelect(option.value)}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  draft.sentiment === option.value
                    ? 'border-accent bg-accent-soft text-accent-dark'
                    : 'border-navy-400/30 bg-white text-navy-600 hover:border-navy-400/50'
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

        <div className="pt-2">
          <button
            type="submit"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Review &amp; Save
          </button>
        </div>
      </form>
    </Card>
  )
}

export default InteractionForm
