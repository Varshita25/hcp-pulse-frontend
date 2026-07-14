import type { AgentInteractionDraft, AgentMessageResponse, ConfirmLogResponse } from '../types/agent'
import type { InteractionDraft } from '../types/interaction'

const AGENT_API_BASE_URL = 'http://localhost:8000/api/agent'

export class AgentServiceError extends Error {}

function mapReduxDraftToAgentDraft(draft: InteractionDraft): AgentInteractionDraft {
  return {
    interaction_type: draft.interactionType,
    interaction_date: draft.date,
    interaction_time: draft.time,
    attendees: draft.attendees,
    topics_discussed: draft.topicsDiscussed,
    materials_shared: draft.materialsShared,
    samples_distributed: draft.samplesDistributed,
    sentiment: draft.sentiment,
    outcomes: draft.outcomes,
    follow_up_actions: draft.followUpActions,
  }
}

export async function sendAgentMessage(
  message: string,
  threadId: string,
): Promise<AgentMessageResponse> {
  let res: Response
  try {
    res = await fetch(`${AGENT_API_BASE_URL}/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, thread_id: threadId }),
    })
  } catch {
    throw new AgentServiceError('Could not reach the agent service. Is the backend running?')
  }

  if (!res.ok) {
    let detail = `Agent request failed (${res.status}).`
    try {
      const body = await res.json()
      if (typeof body?.detail === 'string') {
        detail = body.detail
      }
    } catch {
      // response body wasn't JSON; keep the generic detail message
    }
    throw new AgentServiceError(detail)
  }

  return (await res.json()) as AgentMessageResponse
}

export async function confirmLogInteraction(
  hcpId: number,
  draft: InteractionDraft,
): Promise<ConfirmLogResponse> {
  let res: Response
  try {
    res = await fetch(`${AGENT_API_BASE_URL}/confirm-log`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hcp_id: hcpId,
        interaction_draft: mapReduxDraftToAgentDraft(draft),
      }),
    })
  } catch {
    throw new AgentServiceError('Could not reach the agent service. Is the backend running?')
  }

  if (!res.ok) {
    let detail = `Confirm log request failed (${res.status}).`
    try {
      const body = await res.json()
      if (typeof body?.detail === 'string') {
        detail = body.detail
      }
    } catch {
      // response body wasn't JSON; keep the generic detail message
    }
    throw new AgentServiceError(detail)
  }

  return (await res.json()) as ConfirmLogResponse
}
