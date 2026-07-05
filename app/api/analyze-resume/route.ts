import { NextResponse } from "next/server"

const importantKeywords = [
  "javascript",
  "react",
  "node.js",
  "python",
  "sql",
  "machine learning",
  "git",
  "github",
  "api"
]

export async function POST(req: Request) {
  const body = await req.json()
  const resumeText = body.text.toLowerCase()

  let matched = 0

  importantKeywords.forEach((keyword) => {
    if (resumeText.includes(keyword)) {
      matched++
    }
  })

  const atsScore = Math.round((matched / importantKeywords.length) * 100)

  const resumeScore = atsScore + 5

  return NextResponse.json({
    resumeScore,
    atsScore,
    atsFriendly: atsScore >= 70 ? "Yes" : "No",
    missingKeywords: importantKeywords.filter(
      (k) => !resumeText.includes(k)
    ),
    suggestions: [
      "Add more technical keywords",
      "Include GitHub profile",
      "Add measurable achievements"
    ]
  })
}