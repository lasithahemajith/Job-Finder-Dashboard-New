// src/components/layout/Navbar.tsx
"use client"

import { useContext } from "react"
import { ThemeContext } from "../../context/ThemeContext"

export default function Navbar() {
  const { dark, setDark } = useContext(ThemeContext)

  return (
    <div className="flex justify-between p-4 border">
      <h1 className="font-bold">Job Finder</h1>
      <button onClick={() => setDark(!dark)}>
        {dark ? "Light" : "Dark"}
      </button>
    </div>
  )
}