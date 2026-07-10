export interface AgentEvent {
  event_type: string
  status: string
  detail?: string | null
  [key: string]: unknown
}

export interface AgentInteractionDraft {
  hcp_name?: string | null
  interaction_type?: string | null
  interaction_date?: string | null
  interaction_time?: string | null
  attendees?: string | null
  topics_discussed?: string | null
  materials_shared?: string | null
  samples_distributed?: string | null
  sentiment?: string | null
  outcomes?: string | null
  follow_up_actions?: string | null
  [key: string]: unknown
}

export interface AgentMessageRequest {
  message: string
  thread_id: string
}

export interface AgentMessageResponse {
  intent: string | null
  response: string | null
  interaction_draft: AgentInteractionDraft | null
  missing_fields: string[] | null
  confidence_scores: Record<string, number> | null
  requires_confirmation: boolean | null
  agent_events: AgentEvent[] | null
  interaction_id: number | null
}
