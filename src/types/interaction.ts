export type Sentiment = "positive" | "neutral" | "negative" | ""

export interface InteractionDraft {
  hcpName: string
  interactionType: string
  date: string
  time: string
  attendees: string
  topicsDiscussed: string
  materialsShared: string
  samplesDistributed: string
  sentiment: Sentiment
  outcomes: string
  followUpActions: string
}
