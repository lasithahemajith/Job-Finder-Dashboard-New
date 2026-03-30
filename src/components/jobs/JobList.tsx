"use client"

// src/components/jobs/JobList.tsx
import { useMemo } from "react"
import { useJobs } from "../../hooks/useJobs"
import JobCard from "./JobCard"

export default function JobList() {
  const jobs = useJobs()

  const topJobs = useMemo(() => jobs?.slice(0, 20), [jobs])

  return (
    <div className="grid gap-4">
      {topJobs?.map((job: any) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}