"use client"

import { Trophy, Medal, Award, Star } from "lucide-react"

const achievements = [
  "Completed 5 Machine Learning Projects",
  "Solved 250+ DSA Problems",
  "Earned Python Certification",
  "Participated in Kaggle Competition",
]

export default function AchievementPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-2">Achievements</h1>
      <p className="text-gray-400 mb-8">
        Your career milestones and accomplishments
      </p>

      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <div className="bg-zinc-900 p-5 rounded-2xl">
          <Trophy className="mb-3 text-yellow-400" />
          <h2 className="text-2xl font-bold">14</h2>
          <p>Total Achievements</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl">
          <Medal className="mb-3 text-purple-400" />
          <h2 className="text-2xl font-bold">6</h2>
          <p>Certifications</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl">
          <Award className="mb-3 text-cyan-400" />
          <h2 className="text-2xl font-bold">3</h2>
          <p>Hackathons</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl">
          <Star className="mb-3 text-green-400" />
          <h2 className="text-2xl font-bold">250+</h2>
          <p>Problems Solved</p>
        </div>
      </div>

      <div className="bg-zinc-900 rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-6">
          Recent Achievements
        </h2>

        <div className="space-y-4">
          {achievements.map((item, index) => (
            <div key={index} className="border-b border-zinc-800 pb-3">
              🏆 {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}