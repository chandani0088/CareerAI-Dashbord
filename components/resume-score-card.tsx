"use client"

import { FileText, CheckCircle2, AlertCircle, TrendingUp, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface ResumeScoreCardProps {
  className?: string
}

const scoreCategories = [
  { name: "Keywords Match", score: 85, status: "good" as const },
  { name: "ATS Compatibility", score: 92, status: "excellent" as const },
  { name: "Readability", score: 78, status: "good" as const },
  { name: "Impact Statements", score: 65, status: "needs-work" as const },
  { name: "Skills Coverage", score: 88, status: "good" as const },
]

const improvements = [
  { text: "Add 3 more quantifiable achievements", priority: "high" as const },
  { text: "Include cloud certification keywords", priority: "medium" as const },
  { text: "Optimize summary section length", priority: "low" as const },
]

export function ResumeScoreCard({ className }: ResumeScoreCardProps) {
  const overallScore = 82

  return (
    <Card className={cn("glass-card border-border/50 overflow-hidden", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-foreground">
          <FileText className="h-5 w-5 text-accent" />
          Resume Score
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Score Circle */}
        <div className="flex items-center gap-6">
          <div className="relative">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-secondary"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${overallScore * 2.51} 251`}
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="oklch(0.65 0.2 280)" />
                  <stop offset="100%" stopColor="oklch(0.75 0.18 195)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-2xl font-bold gradient-text">{overallScore}</span>
              <span className="text-xs text-muted-foreground">/ 100</span>
            </div>
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-400" />
              <span className="text-sm text-green-400">+8 pts this week</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Your resume ranks in the top 15% for Software Engineer roles
            </p>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="space-y-3">
          {scoreCategories.map((category, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{category.name}</span>
                <span className={cn(
                  "font-medium",
                  category.status === "excellent" && "text-green-400",
                  category.status === "good" && "text-accent",
                  category.status === "needs-work" && "text-yellow-400"
                )}>
                  {category.score}%
                </span>
              </div>
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-700 ease-out",
                    category.status === "excellent" && "bg-gradient-to-r from-green-500 to-green-400",
                    category.status === "good" && "bg-gradient-to-r from-purple-500 to-cyan-400",
                    category.status === "needs-work" && "bg-gradient-to-r from-yellow-500 to-orange-400"
                  )}
                  style={{ width: `${category.score}%`, animationDelay: `${index * 100}ms` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* AI Improvements */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-foreground">
            <Zap className="h-3.5 w-3.5 text-primary" />
            AI Suggestions
          </div>
          <div className="space-y-2">
            {improvements.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-2 text-xs p-2 rounded-lg bg-secondary/50"
              >
                {item.priority === "high" ? (
                  <AlertCircle className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
                )}
                <span className="text-muted-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface SkillProgressCardProps {
  className?: string
}

const skillsData = [
  { name: "React", level: 92, trend: "+5", category: "Frontend" },
  { name: "TypeScript", level: 88, trend: "+8", category: "Languages" },
  { name: "Node.js", level: 82, trend: "+3", category: "Backend" },
  { name: "AWS", level: 68, trend: "+12", category: "Cloud" },
  { name: "System Design", level: 75, trend: "+6", category: "Architecture" },
  { name: "GraphQL", level: 60, trend: "+15", category: "API" },
]

export function SkillProgressCard({ className }: SkillProgressCardProps) {
  return (
    <Card className={cn("glass-card border-border/50", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-foreground">
          <TrendingUp className="h-5 w-5 text-primary" />
          Skill Progress
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {skillsData.map((skill, index) => (
            <div key={index} className="group">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">{skill.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
                    {skill.category}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-green-400">{skill.trend}</span>
                  <span className="text-sm font-medium text-foreground">{skill.level}%</span>
                </div>
              </div>
              <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 via-purple-400 to-cyan-400 rounded-full transition-all duration-700 ease-out group-hover:shadow-[0_0_12px_rgba(168,85,247,0.5)]"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
