import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { AgentEvent, DetectedSignals, NextBestAction } from "../../types/agent"

interface AgentState {
  events: AgentEvent[]
  isRunning: boolean
  detectedSignals: DetectedSignals | null
  nextBestAction: NextBestAction | null
}

const initialAgentState: AgentState = {
  events: [],
  isRunning: false,
  detectedSignals: null,
  nextBestAction: null,
}

const agentSlice = createSlice({
  name: "agent",
  initialState: initialAgentState,
  reducers: {
    agentRequestStarted: (state) => {
      state.isRunning = true
    },
    agentEventsReceived: (state, action: PayloadAction<AgentEvent[]>) => {
      state.events = action.payload
      state.isRunning = false
    },
    agentRequestFailed: (state) => {
      state.isRunning = false
    },
    detectedSignalsReceived: (state, action: PayloadAction<DetectedSignals | null>) => {
      state.detectedSignals = action.payload
    },
    nextBestActionReceived: (state, action: PayloadAction<NextBestAction | null>) => {
      state.nextBestAction = action.payload
    },
    agentStateReset: () => initialAgentState,
  },
})

export const {
  agentRequestStarted,
  agentEventsReceived,
  agentRequestFailed,
  detectedSignalsReceived,
  nextBestActionReceived,
  agentStateReset,
} = agentSlice.actions
export default agentSlice.reducer
