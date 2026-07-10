import type { AgentMessageResponse } from '../types/agent'

const AGENT_API_BASE_URL = 'http://localhost:8000/api/agent'

export class AgentServiceError extends Error {}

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
