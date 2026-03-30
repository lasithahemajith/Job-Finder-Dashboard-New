import Navbar from "../components/layout/Navbar"
import dynamic from "next/dynamic"

const JobList = dynamic(() => import("../components/jobs/JobList"), {
  loading: () => <p>Loading jobs...</p>,
})

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      
      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <div className="p-6 max-w-5xl mx-auto">
        
        {/* Title */}
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Job Finder Dashboard
        </h1>

        {/* Job List */}
        <JobList />

      </div>
    </main>
  )
}