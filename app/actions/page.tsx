"use client"

import { Zap, FilePlus, Search, Send } from "lucide-react"

const actions = [
  "Generate Resume",
  "Find Internship",
  "Analyze Skills",
  "Apply to Jobs",
  "Start Mock Interview",
]

export default function QuickActionsPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-2">Quick Actions</h1>
      <p className="text-gray-400 mb-8">
        Fast shortcuts for career tasks
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {actions.map((action, index) => (
          <button
            key={index}
            className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl text-left hover:border-purple-500 transition"
          >
            <Zap className="text-purple-400 mb-3" />
            <h2 className="text-lg font-semibold">{action}</h2>
          </button>
        ))}
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 p-5 rounded-xl">
          <FilePlus className="mb-2 text-cyan-400" />
          Resume Builder
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl">
          <Search className="mb-2 text-green-400" />
          Job Search
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl">
          <Send className="mb-2 text-yellow-400" />
          Quick Apply
        </div>
      </div>
    </div>
  )
}