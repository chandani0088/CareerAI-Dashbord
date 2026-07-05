"use client"

import { TrendingUp, Target, Code, Trophy } from "lucide-react"

const performanceData = [
  { skill: "DSA Practice", progress: 78 },
  { skill: "Mock Interviews", progress: 65 },
  { skill: "Projects Completed", progress: 85 },
  { skill: "Resume Strength", progress: 72 },
]

export default function PerformancePage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Performance Analytics</h1>
        <p className="text-gray-400 mt-1">
          Track your career preparation progress
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <TrendingUp className="mb-3 text-purple-400" />
          <h2 className="text-sm text-gray-400">Growth Score</h2>
          <p className="text-2xl font-bold mt-2">84%</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <Target className="mb-3 text-cyan-400" />
          <h2 className="text-sm text-gray-400">Goal Completion</h2>
          <p className="text-2xl font-bold mt-2">71%</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <Code className="mb-3 text-yellow-400" />
          <h2 className="text-sm text-gray-400">Coding Score</h2>
          <p className="text-2xl font-bold mt-2">92%</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <Trophy className="mb-3 text-green-400" />
          <h2 className="text-sm text-gray-400">Achievements</h2>
          <p className="text-2xl font-bold mt-2">14</p>
        </div>
      </div>

      {/* Progress Section */}
      <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-6">
          Weekly Performance Breakdown
        </h2>

        <div className="space-y-5">
          {performanceData.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span>{item.skill}</span>
                <span>{item.progress}%</span>
              </div>

              <div className="w-full bg-zinc-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 h-3 rounded-full"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="mt-8 bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-4">
          AI Recommendations
        </h2>

        <ul className="text-gray-400 space-y-2">
          <li>• Solve 3 more DSA problems this week</li>
          <li>• Improve communication with mock interviews</li>
          <li>• Add one new project to portfolio</li>
          <li>• Update resume with recent achievements</li>
        </ul>
      </div>
    </div>
  )
}