// src/app/page.tsx
import Navbar from "../components/layout/Navbar"
import dynamic from "next/dynamic"

const JobList = dynamic(() => import("../components/jobs/JobList"), {
  loading: () => <p>Loading...</p>,
})

export default function Home() {
  return (
    <main className="p-6">
      <Navbar />
      <JobList />
    </main>
  )
}