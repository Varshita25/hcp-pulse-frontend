import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { AgentEvent } from "../../types/agent"

interface AgentState {
  events: AgentEvent[]
  isRunning: boolean
}

const initialAgentState: AgentState = {
  events: [],
  isRunning: false,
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
  },
})

export const { agentRequestStarted, agentEventsReceived, agentRequestFailed } =
  agentSlice.actions
export default agentSlice.reducer
