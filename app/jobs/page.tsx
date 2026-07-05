"use client"

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore, India",
    salary: "₹12 LPA",
    skills: ["React", "Next.js", "TypeScript"],
  },
  {
    id: 2,
    title: "ML Engineer",
    company: "Microsoft",
    location: "Hyderabad, India",
    salary: "₹18 LPA",
    skills: ["Python", "TensorFlow", "Deep Learning"],
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "Amazon",
    location: "Remote",
    salary: "₹10 LPA",
    skills: ["SQL", "Power BI", "Excel"],
  },
]

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-2">Recommended Jobs</h1>
      <p className="text-gray-400 mb-8">
        AI matched jobs based on your profile
      </p>

      <div className="grid gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="border border-gray-800 rounded-2xl p-6 bg-zinc-900 hover:border-purple-500 transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-semibold">{job.title}</h2>
                <p className="text-purple-400 mt-1">{job.company}</p>
                <p className="text-gray-400 text-sm mt-2">
                  {job.location} • {job.salary}
                </p>

                <div className="flex gap-2 mt-4">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm rounded-full bg-gray-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button className="bg-purple-600 px-4 py-2 rounded-xl hover:bg-purple-500">
                Apply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}