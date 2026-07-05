"use client"

import { Target, Calendar, CheckCircle } from "lucide-react"

const goals = [
  { title: "Complete DSA 100 Questions", progress: 70 },
  { title: "Build 3 ML Projects", progress: 45 },
  { title: "Apply to 20 Internships", progress: 60 },
  { title: "Improve Aptitude Skills", progress: 80 },
]

export default function GoalsPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-2">Career Goals</h1>
      <p className="text-gray-400 mb-8">
        Track your short-term and long-term goals
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-zinc-900 p-5 rounded-2xl">
          <Target className="mb-3 text-purple-400" />
          <p>Active Goals</p>
          <h2 className="text-2xl font-bold">12</h2>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl">
          <Calendar className="mb-3 text-cyan-400" />
          <p>Deadline This Month</p>
          <h2 className="text-2xl font-bold">4</h2>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl">
          <CheckCircle className="mb-3 text-green-400" />
          <p>Completed Goals</p>
          <h2 className="text-2xl font-bold">7</h2>
        </div>
      </div>

      <div className="space-y-5">
        {goals.map((goal, index) => (
          <div key={index} className="bg-zinc-900 p-5 rounded-xl">
            <div className="flex justify-between mb-2">
              <span>{goal.title}</span>
              <span>{goal.progress}%</span>
            </div>

            <div className="w-full bg-zinc-700 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-purple-500 to-cyan-500 h-3 rounded-full"
                style={{ width: `${goal.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}