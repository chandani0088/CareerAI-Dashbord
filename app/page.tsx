"use client"

import {
  TrendingUp,
  Users,
  Briefcase,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Clock,
  MapPin,
  Building2,
  ChevronRight,
  Star,
  Zap,
  Bot,
  MessageSquare,
  Target,
  Award,
  Bookmark,
  ExternalLink,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navbar } from "@/components/navbar"
import { AppSidebar } from "@/components/app-sidebar"
import { AIChatPanel } from "@/components/ai-chat-panel"
import { ResumeScoreCard, SkillProgressCard } from "@/components/resume-score-card"
import {
  ProfileViewsChart,
  SkillsChart,
  ApplicationsChart,
  IndustryChart,
} from "@/components/dashboard-charts"

const statsCards = [
  {
    title: "Profile Views",
    value: "2,847",
    change: "+12.5%",
    trend: "up" as const,
    icon: Eye,
    description: "vs last month",
    gradient: "from-purple-500 to-purple-400",
  },
  {
    title: "Connections",
    value: "1,234",
    change: "+8.2%",
    trend: "up" as const,
    icon: Users,
    description: "new this month",
    gradient: "from-cyan-500 to-cyan-400",
  },
  {
    title: "Job Matches",
    value: "48",
    change: "+23.1%",
    trend: "up" as const,
    icon: Briefcase,
    description: "AI-matched roles",
    gradient: "from-purple-600 to-pink-500",
  },
  {
    title: "Interview Score",
    value: "87",
    change: "+5",
    trend: "up" as const,
    icon: Target,
    description: "readiness level",
    gradient: "from-emerald-500 to-cyan-400",
  },
]

const recommendedJobs = [
  {
    title: "Senior Frontend Engineer",
    company: "Linear",
    location: "San Francisco, CA",
    salary: "$180k - $220k",
    match: 95,
    posted: "2 hours ago",
    logo: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=100&h=100&fit=crop",
    tags: ["React", "TypeScript", "Remote"],
  },
  {
    title: "Full Stack Developer",
    company: "Vercel",
    location: "Remote",
    salary: "$150k - $190k",
    match: 91,
    posted: "5 hours ago",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
    tags: ["Next.js", "Node.js", "Edge"],
  },
  {
    title: "Lead Software Engineer",
    company: "Stripe",
    location: "New York, NY",
    salary: "$200k - $250k",
    match: 88,
    posted: "1 day ago",
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop",
    tags: ["Go", "Distributed", "Payments"],
  },
]

const aiInsights = [
  {
    title: "Skill Gap Detected",
    description: "Adding Kubernetes expertise could boost your match rate by 23%",
    type: "suggestion",
    icon: Sparkles,
    action: "Start Learning",
  },
  {
    title: "Peak Apply Window",
    description: "Tuesday 9-11 AM has 40% higher response rates for your target roles",
    type: "tip",
    icon: Clock,
    action: "Set Reminder",
  },
  {
    title: "Recruiter Activity",
    description: "3 hiring managers from FAANG companies viewed your profile",
    type: "alert",
    icon: Users,
    action: "View Profile",
  },
]

export default function DashboardPage() {
  return (
    <AppSidebar>
      <Navbar />
      <main className="flex-1 overflow-auto">
        {/* Gradient Background Glow */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative p-4 lg:p-6 space-y-6">
          {/* Welcome Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                Welcome back, <span className="gradient-text">Chandani</span>
              </h1>
              <p className="text-muted-foreground mt-1">
                Your career dashboard is looking strong today
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="border-border/50 hover:border-primary/50 hover:bg-primary/5">
                <Award className="h-4 w-4 mr-2" />
                View Achievements
              </Button>
              <Button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white shadow-lg shadow-purple-500/25">
                <Zap className="h-4 w-4 mr-2" />
                Quick Apply
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 stagger-children">
            {statsCards.map((stat, index) => (
              <Card 
                key={index} 
                className="glass-card border-border/50 hover:border-primary/30 transition-all duration-300 group cursor-pointer"
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}>
                    <stat.icon className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="flex items-center gap-1.5 mt-1 text-xs">
                    {stat.trend === "up" ? (
                      <span className="flex items-center text-green-400">
                        <ArrowUpRight className="h-3 w-3" />
                        {stat.change}
                      </span>
                    ) : (
                      <span className="flex items-center text-red-400">
                        <ArrowDownRight className="h-3 w-3" />
                        {stat.change}
                      </span>
                    )}
                    <span className="text-muted-foreground">{stat.description}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-4 lg:grid-cols-3">
            {/* Left Column - Resume & Skills */}
            <div className="space-y-4">
              <ResumeScoreCard />
              <SkillProgressCard />
            </div>

            {/* Center Column - Charts */}
            <div className="lg:col-span-2 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="glass-card border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-foreground text-base">Profile Analytics</CardTitle>
                    <CardDescription className="text-xs">Views and connections over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ProfileViewsChart />
                  </CardContent>
                </Card>

                <Card className="glass-card border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-foreground text-base">Application Tracker</CardTitle>
                    <CardDescription className="text-xs">Your activity this month</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ApplicationsChart />
                  </CardContent>
                </Card>
              </div>

              {/* AI Interview Chat */}
              <Card className="glass-card border-border/50">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500">
                        <MessageSquare className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-foreground">AI Interview Coach</CardTitle>
                        <CardDescription>Practice interviews with real-time feedback</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-green-500/50 text-green-400 bg-green-500/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse" />
                      Online
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <AIChatPanel />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid gap-4 lg:grid-cols-3">
            {/* AI Insights */}
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  AI Insights
                </CardTitle>
                <CardDescription>Personalized career recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiInsights.map((insight, index) => (
                  <div
                    key={index}
                    className="group p-3 rounded-xl bg-secondary/50 hover:bg-secondary/80 transition-all duration-200 cursor-pointer border border-transparent hover:border-primary/20"
                  >
                    <div className="flex gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 group-hover:from-purple-500/30 group-hover:to-cyan-500/30 transition-colors">
                        <insight.icon className="h-4 w-4 text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{insight.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{insight.description}</p>
                        <Button variant="link" className="h-auto p-0 text-xs text-primary mt-2">
                          {insight.action}
                          <ChevronRight className="h-3 w-3 ml-0.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recommended Jobs */}
            <Card className="lg:col-span-2 glass-card border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-foreground">Recommended Jobs</CardTitle>
                    <CardDescription>AI-matched based on your profile</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                    View All
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {recommendedJobs.map((job, index) => (
                  <div
                    key={index}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary/80 transition-all duration-200 cursor-pointer border border-transparent hover:border-primary/20"
                  >
                    <Avatar className="h-12 w-12 rounded-xl ring-2 ring-border/50 group-hover:ring-primary/30 transition-all">
                      <AvatarImage src={job.logo} className="object-cover" />
                      <AvatarFallback className="rounded-xl bg-secondary">
                        <Building2 className="h-6 w-6 text-muted-foreground" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {job.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">{job.company}</p>
                        </div>
                        <Badge className="shrink-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-accent border-0">
                          <Star className="h-3 w-3 mr-1" />
                          {job.match}%
                        </Badge>
                      </div>
                      <div className="flex items-center flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </span>
                        <span>{job.salary}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {job.posted}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {job.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <Bookmark className="h-4 w-4" />
                      </Button>
                      <Button size="icon" className="h-8 w-8 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </AppSidebar>
  )
}
