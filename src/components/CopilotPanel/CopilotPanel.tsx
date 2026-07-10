import { useState } from 'react'
import type { FormEvent } from 'react'
import Card from '../Card'
import { AgentServiceError, sendAgentMessage } from '../../services/agentService'
import type { AgentInteractionDraft, AgentMessageResponse } from '../../types/agent'
import { useAppDispatch } from '../../app/hooks'
import { setDraft } from '../../features/interaction/interactionSlice'
import {
  agentEventsReceived,
  agentRequestFailed,
  agentRequestStarted,
} from '../../features/agent/agentSlice'
import type { InteractionDraft, Sentiment } from '../../types/interaction'

interface Message {
  id: number
  role: 'user' | 'agent' | 'error'
  text: string
}

function buildFallbackSummary(data: AgentMessageResponse): string {
  if (data.response && data.response.trim()) {
    return data.response
  }

  const parts: string[] = []
  if (data.intent) {
    parts.push(`Intent detected: ${data.intent}`)
  }
  const lastEvent = data.agent_events?.[data.agent_events.length - 1]
  if (lastEvent?.detail) {
    parts.push(lastEvent.detail)
  }

  return parts.length > 0
    ? parts.join(' — ')
    : 'The agent completed the request but returned no further details.'
}

function mapAgentDraftToReduxDraft(draft: AgentInteractionDraft): Partial<InteractionDraft> {
  const mapped: Partial<InteractionDraft> = {}

  if (draft.hcp_name != null) mapped.hcpName = draft.hcp_name
  if (draft.interaction_type != null) mapped.interactionType = draft.interaction_type
  if (draft.interaction_date != null) mapped.date = draft.interaction_date
  if (draft.interaction_time != null) mapped.time = draft.interaction_time
  if (draft.attendees != null) mapped.attendees = draft.attendees
  if (draft.topics_discussed != null) mapped.topicsDiscussed = draft.topics_discussed
  if (draft.materials_shared != null) mapped.materialsShared = draft.materials_shared
  if (draft.samples_distributed != null) mapped.samplesDistributed = draft.samples_distributed
  if (draft.sentiment != null) mapped.sentiment = draft.sentiment as Sentiment
  if (draft.outcomes != null) mapped.outcomes = draft.outcomes
  if (draft.follow_up_actions != null) mapped.followUpActions = draft.follow_up_actions

  return mapped
}

function CopilotPanel() {
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraftText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  // One thread_id per conversation (component lifetime) so the backend
  // agent can preserve state across follow-up messages. A browser
  // refresh remounts the component and starts a new conversation.
  const [threadId] = useState(() => crypto.randomUUID())
  const dispatch = useAppDispatch()

  async function handleSend(event: FormEvent) {
    event.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed || isLoading) return

    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', text: trimmed }])
    setDraftText('')
    setIsLoading(true)
    dispatch(agentRequestStarted())

    try {
      const data = await sendAgentMessage(trimmed, threadId)

      if (data.interaction_draft) {
        const mapped = mapAgentDraftToReduxDraft(data.interaction_draft)
        if (Object.keys(mapped).length > 0) {
          dispatch(setDraft(mapped))
        }
      }

      dispatch(agentEventsReceived(data.agent_events ?? []))

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'agent', text: buildFallbackSummary(data) },
      ])
    } catch (err) {
      dispatch(agentRequestFailed())
      const message =
        err instanceof AgentServiceError
          ? err.message
          : 'Something went wrong while contacting the agent.'
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'error', text: message }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card title="HCP Copilot" className="flex flex-col">
      <div className="flex h-64 flex-col gap-3 overflow-y-auto rounded-lg border border-navy-400/15 bg-surface p-4">
        {messages.length === 0 ? (
          <p className="text-sm leading-relaxed text-navy-500">
            Describe an HCP interaction naturally and the copilot will help you
            capture the details, e.g. &ldquo;Met with Dr. Patel about the new
            cardiology study, she was very interested and asked for
            follow-up data.&rdquo;
          </p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={
                message.role === 'user'
                  ? 'ml-auto max-w-[85%] rounded-lg bg-accent-soft px-3 py-2 text-sm text-navy-900'
                  : message.role === 'error'
                    ? 'mr-auto max-w-[85%] rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700'
                    : 'mr-auto max-w-[85%] rounded-lg border border-navy-400/15 bg-white px-3 py-2 text-sm text-navy-900'
              }
            >
              {message.text}
            </div>
          ))
        )}
        {isLoading && (
          <div className="mr-auto max-w-[85%] rounded-lg border border-navy-400/15 bg-white px-3 py-2 text-sm text-navy-500">
            Agent is analyzing...
          </div>
        )}
      </div>

      <form className="mt-4 flex gap-2" onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Describe the interaction..."
          className="flex-1 rounded-lg border border-navy-400/30 bg-white px-3 py-2 text-sm text-navy-900 placeholder:text-navy-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
          value={draft}
          onChange={(event) => setDraftText(event.target.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isLoading || !draft.trim()}
        >
          Send
        </button>
      </form>
    </Card>
  )
}

export default CopilotPanel
