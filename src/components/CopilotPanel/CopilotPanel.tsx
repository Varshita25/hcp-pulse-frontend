import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Send, Sparkles, UserRound } from 'lucide-react'
import Card from '../Card'
import Toast from '../Toast/Toast'
import { AgentServiceError, sendAgentMessage } from '../../services/agentService'
import type { AgentInteractionDraft, AgentMessageResponse } from '../../types/agent'
import { useAppDispatch } from '../../app/hooks'
import { setDraft } from '../../features/interaction/interactionSlice'
import {
  agentEventsReceived,
  agentRequestFailed,
  agentRequestStarted,
  detectedSignalsReceived,
  nextBestActionReceived,
} from '../../features/agent/agentSlice'
import type { InteractionDraft, Sentiment } from '../../types/interaction'

interface Message {
  id: number
  role: 'user' | 'agent' | 'error' | 'system'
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

function AgentAvatar() {
  return (
    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-white">
      <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
    </div>
  )
}

function UserAvatar() {
  return (
    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-800 text-white">
      <UserRound className="h-3.5 w-3.5" strokeWidth={2.5} />
    </div>
  )
}

function CopilotPanel() {
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraftText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  // One thread_id per conversation (component lifetime) so the backend
  // agent can preserve state across follow-up messages. A browser
  // refresh remounts the component and starts a new conversation.
  const [threadId] = useState(() => crypto.randomUUID())
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const dispatch = useAppDispatch()
  const scrollRef = useRef<HTMLDivElement>(null)
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [messages, isLoading])

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current)
      }
    }
  }, [])

  function showToast(text: string) {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current)
    }
    setToastMessage(text)
    toastTimeoutRef.current = setTimeout(() => setToastMessage(null), 4000)
  }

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

      const mapped = data.interaction_draft ? mapAgentDraftToReduxDraft(data.interaction_draft) : {}
      if (data.hcp_id != null) mapped.hcpId = data.hcp_id
      const didUpdateRecord = Object.keys(mapped).length > 0
      if (didUpdateRecord) {
        dispatch(setDraft(mapped))
      }

      dispatch(agentEventsReceived(data.agent_events ?? []))
      dispatch(detectedSignalsReceived(data.detected_signals ?? null))
      dispatch(nextBestActionReceived(data.next_best_action ?? null))

      const summary = buildFallbackSummary(data)
      showToast(summary)

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'agent', text: summary },
        ...(didUpdateRecord
          ? [
              {
                id: Date.now() + 2,
                role: 'system' as const,
                text: 'Interaction record updated →',
              },
            ]
          : []),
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
    <>
      {toastMessage && (
        <div className="pointer-events-none fixed bottom-6 right-6 z-50">
          <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
        </div>
      )}
      <Card
        title={
          <>
            <Sparkles className="h-4 w-4 text-accent" strokeWidth={2.5} />
            HCP Copilot
          </>
        }
        className="flex flex-col"
      >
        <div
          ref={scrollRef}
          className="flex h-[420px] flex-col gap-3 overflow-y-auto rounded-xl border border-navy-400 bg-surface p-4"
        >
          {messages.length === 0 ? (
            <p className="text-sm leading-relaxed text-navy-500">
              Describe an HCP interaction naturally and the copilot will help you
              capture the details, e.g. &ldquo;Met with Dr. Patel about the new
              cardiology study, she was very interested and asked for
              follow-up data.&rdquo;
            </p>
          ) : (
            messages.map((message) => {
              if (message.role === 'system') {
                return (
                  <div key={message.id} className="my-1 flex justify-center">
                    <span className="rounded-full bg-navy-400 px-3 py-1 text-xs font-medium text-navy-600">
                      {message.text}
                    </span>
                  </div>
                )
              }

              const isUser = message.role === 'user'
              const isError = message.role === 'error'

              return (
                <div
                  key={message.id}
                  className={isUser ? 'flex items-end justify-end gap-2' : 'flex items-end gap-2'}
                >
                  {!isUser && <AgentAvatar />}
                  <div
                    className={
                      isUser
                        ? 'max-w-[80%] rounded-2xl rounded-br-sm bg-accent px-3.5 py-2.5 text-sm leading-relaxed text-white shadow-sm'
                        : isError
                          ? 'max-w-[80%] rounded-2xl rounded-bl-sm border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm leading-relaxed text-red-700'
                          : 'max-w-[80%] rounded-2xl rounded-bl-sm border border-navy-400 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-navy-900 shadow-sm'
                    }
                  >
                    {message.text}
                  </div>
                  {isUser && <UserAvatar />}
                </div>
              )
            })
          )}
          {isLoading && (
            <div className="flex items-end gap-2">
              <AgentAvatar />
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-navy-400 bg-white px-3.5 py-2.5 shadow-sm">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-navy-500 [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-navy-500 [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-navy-500" />
              </div>
            </div>
          )}
        </div>

        <form className="mt-4 flex gap-2" onSubmit={handleSend}>
          <input
            type="text"
            placeholder="Describe the interaction..."
            className="flex-1 rounded-lg border border-navy-400 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-500 transition-shadow focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15 disabled:opacity-60"
            value={draft}
            onChange={(event) => setDraftText(event.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isLoading || !draft.trim()}
          >
            <Send className="h-3.5 w-3.5" strokeWidth={2.5} />
            Send
          </button>
        </form>
      </Card>
    </>
  )
}

export default CopilotPanel
