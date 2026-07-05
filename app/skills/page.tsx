"use client"

import { Search, TrendingUp, BookOpen, Award } from "lucide-react"

const skills = [
  { name: "JavaScript", level: 85, growth: "+8%" },
  { name: "React", level: 78, growth: "+12%" },
  { name: "Node.js", level: 72, growth: "+5%" },
  { name: "Python", level: 90, growth: "+15%" },
  { name: "SQL", level: 68, growth: "+4%" },
]

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Skills Dashboard</h1>
          <p className="text-gray-400 mt-1">
            Track and improve your technical skills
          </p>
        </div>

        <div className="flex items-center gap-2 bg-zinc-900 px-4 py-2 rounded-xl">
          <Search className="w-4 h-4" />
          <input
            placeholder="Search skills..."
            className="bg-transparent outline-none"
          />
        </div>
      </div>

      {/* Top Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <BookOpen className="mb-3 text-purple-400" />
          <h2 className="text-lg font-semibold">Learning Progress</h2>
          <p className="text-2xl font-bold mt-2">76%</p>
          <p className="text-green-400 text-sm mt-1">+6% this week</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <TrendingUp className="mb-3 text-cyan-400" />
          <h2 className="text-lg font-semibold">Skill Growth</h2>
          <p className="text-2xl font-bold mt-2">12 Skills</p>
          <p className="text-green-400 text-sm mt-1">3 improved recently</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <Award className="mb-3 text-yellow-400" />
          <h2 className="text-lg font-semibold">Certificates</h2>
          <p className="text-2xl font-bold mt-2">8 Earned</p>
          <p className="text-green-400 text-sm mt-1">2 new this month</p>
        </div>
      </div>

      {/* Skills List */}
      <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-6">Your Skill Levels</h2>

        <div className="space-y-5">
          {skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span>{skill.name}</span>
                <span className="text-green-400">{skill.growth}</span>
              </div>

              <div className="w-full bg-zinc-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 h-3 rounded-full"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <p className="text-sm text-gray-400 mt-1">
                Proficiency: {skill.level}%
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}