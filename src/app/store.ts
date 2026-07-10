import { configureStore } from "@reduxjs/toolkit";
import interactionReducer from "../features/interaction/interactionSlice";
import agentReducer from "../features/agent/agentSlice";

export const store = configureStore({
  reducer: {
    interaction: interactionReducer,
    agent: agentReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
