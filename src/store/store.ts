import { configureStore } from "@reduxjs/toolkit"
import jobsReducer from "../features/jobs/jobsSlice"

export const store = configureStore({
  reducer: {
    jobs: jobsReducer,
  },
})

// ✅ VERY IMPORTANT
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch