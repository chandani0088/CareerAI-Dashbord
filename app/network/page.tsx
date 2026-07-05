"use client"

import { Users, UserPlus, Briefcase, MessageSquare } from "lucide-react"

const connections = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer",
    company: "Google",
    status: "Connected",
  },
  {
    name: "Priya Singh",
    role: "Data Scientist",
    company: "Microsoft",
    status: "Pending",
  },
  {
    name: "Aman Verma",
    role: "ML Engineer",
    company: "Amazon",
    status: "Connected",
  },
]

export default function NetworkPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Professional Network</h1>
        <p className="text-gray-400 mt-1">
          Build and manage your career connections
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        
        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <Users className="mb-3 text-purple-400" />
          <h2 className="text-sm text-gray-400">Connections</h2>
          <p className="text-2xl font-bold mt-2">128</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <UserPlus className="mb-3 text-cyan-400" />
          <h2 className="text-sm text-gray-400">Requests</h2>
          <p className="text-2xl font-bold mt-2">12</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <Briefcase className="mb-3 text-yellow-400" />
          <h2 className="text-sm text-gray-400">Recruiters</h2>
          <p className="text-2xl font-bold mt-2">23</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <MessageSquare className="mb-3 text-green-400" />
          <h2 className="text-sm text-gray-400">Messages</h2>
          <p className="text-2xl font-bold mt-2">7 New</p>
        </div>
      </div>

      {/* Connections List */}
      <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-6">
          Recent Connections
        </h2>

        <div className="space-y-4">
          {connections.map((person, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b border-zinc-800 pb-4"
            >
              <div>
                <h3 className="font-medium">{person.name}</h3>
                <p className="text-sm text-gray-400">
                  {person.role} • {person.company}
                </p>
              </div>

              <button
                className={`px-4 py-2 rounded-xl text-sm ${
                  person.status === "Connected"
                    ? "bg-green-600"
                    : "bg-purple-600"
                }`}
              >
                {person.status}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Card */}
      <div className="mt-8 bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-2">
          Networking Tips
        </h2>

        <ul className="text-gray-400 space-y-2">
          <li>• Connect with alumni from your college</li>
          <li>• Follow recruiters from top companies</li>
          <li>• Keep LinkedIn profile updated regularly</li>
          <li>• Participate in hackathons and communities</li>
        </ul>
      </div>
    </div>
  )
}