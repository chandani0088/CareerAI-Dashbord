"use client"

import { FileText, Upload, CheckCircle } from "lucide-react"

export default function AIResumePage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-2">AI Resume Analyzer</h1>
      <p className="text-gray-400 mb-8">
        Upload resume and get AI feedback
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-zinc-900 p-6 rounded-2xl">
          <FileText className="text-purple-400 mb-3" />
          <h2>Resume Score</h2>
          <p className="text-2xl font-bold">82/100</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <Upload className="text-cyan-400 mb-3" />
          <h2>Uploaded Resume</h2>
          <p>resume.pdf</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <CheckCircle className="text-green-400 mb-3" />
          <h2>ATS Friendly</h2>
          <p>92% Match</p>
        </div>
      </div>

      <div className="bg-zinc-900 p-6 rounded-2xl">
        <h2 className="text-xl mb-4">AI Suggestions</h2>
        <ul className="space-y-2 text-gray-400">
          <li>• Add more project details</li>
          <li>• Improve skills section</li>
          <li>• Add GitHub and LinkedIn links</li>
          <li>• Use action verbs in experience</li>
        </ul>
      </div>
    </div>
  )
}