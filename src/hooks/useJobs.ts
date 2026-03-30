"use client"

import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { fetchJobs } from "../features/jobs/jobsSlice"

export function useJobs() {
  const dispatch = useAppDispatch()

  const jobs = useAppSelector((state) => state.jobs.jobs)

  useEffect(() => {
    dispatch(fetchJobs())
  }, [dispatch])

  return jobs
}