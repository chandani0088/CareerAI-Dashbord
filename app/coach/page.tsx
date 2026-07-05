"use client"

import { Bot, BookOpen, Target } from "lucide-react"

export default function AICoachPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-2">AI Career Coach</h1>
      <p className="text-gray-400 mb-8">
        Personalized career guidance powered by AI
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-zinc-900 p-6 rounded-2xl">
          <Bot className="text-purple-400 mb-3" />
          <h2>Career Guidance</h2>
          <p>Software Engineer Path</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <BookOpen className="text-cyan-400 mb-3" />
          <h2>Recommended Courses</h2>
          <p>12 Courses</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <Target className="text-green-400 mb-3" />
          <h2>Career Goal</h2>
          <p>FAANG Internship</p>
        </div>
      </div>

      <div className="bg-zinc-900 p-6 rounded-2xl">
        <h2 className="text-xl mb-4">AI Advice</h2>
        <p className="text-gray-400">
          Focus on DSA, System Design, and Full Stack projects for better job opportunities.
        </p>
      </div>
    </div>
  )
}