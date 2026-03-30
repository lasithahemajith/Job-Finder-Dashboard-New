// src/features/jobs/jobsSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

export const fetchJobs = createAsyncThunk("jobs/fetch", async () => {
  const res = await fetch("https://remotive.com/api/remote-jobs")
  const data = await res.json()
  return data.jobs
})

const jobsSlice = createSlice({
  name: "jobs",
  initialState: { jobs: [] as any[] },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchJobs.fulfilled, (state, action) => {
      state.jobs = action.payload
    })
  },
})

export default jobsSlice.reducer