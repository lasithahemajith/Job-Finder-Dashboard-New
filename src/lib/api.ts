// src/lib/api.ts
export async function getJobs() {
  const res = await fetch("https://remotive.com/api/remote-jobs", {
    cache: "no-store",
  })
  return res.json()
}