import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { InteractionDraft } from "../../types/interaction"

export const initialInteractionDraft: InteractionDraft = {
  hcpId: null,
  hcpName: "",
  interactionType: "",
  date: "",
  time: "",
  attendees: "",
  topicsDiscussed: "",
  materialsShared: "",
  samplesDistributed: "",
  sentiment: "",
  outcomes: "",
  followUpActions: "",
}

interface UpdateFieldPayload<K extends keyof InteractionDraft = keyof InteractionDraft> {
  field: K
  value: InteractionDraft[K]
}

const interactionSlice = createSlice({
  name: "interaction",
  initialState: initialInteractionDraft,
  reducers: {
    updateField: (state, action: PayloadAction<UpdateFieldPayload>) => {
      const { field, value } = action.payload
      state[field] = value as never
    },
    setDraft: (state, action: PayloadAction<Partial<InteractionDraft>>) => {
      return { ...state, ...action.payload }
    },
    resetDraft: () => initialInteractionDraft,
  },
})

export const { updateField, setDraft, resetDraft } = interactionSlice.actions
export default interactionSlice.reducer
