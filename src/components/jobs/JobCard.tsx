// src/components/jobs/JobCard.tsx
export default function JobCard({ job }: any) {
  return (
    <div className="p-4 border rounded shadow bg-white">
      <h2 className="font-bold text-blue-600">{job.title}</h2>
      <p>{job.company_name}</p>
    </div>
  )
}