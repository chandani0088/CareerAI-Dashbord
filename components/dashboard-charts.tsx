"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
} from "recharts"
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

// Profile Views Data
const profileViewsData = [
  { month: "Jan", views: 186, connections: 80 },
  { month: "Feb", views: 305, connections: 120 },
  { month: "Mar", views: 237, connections: 150 },
  { month: "Apr", views: 273, connections: 190 },
  { month: "May", views: 409, connections: 230 },
  { month: "Jun", views: 514, connections: 280 },
]

const profileViewsConfig = {
  views: {
    label: "Profile Views",
    color: "oklch(0.7 0.2 280)",
  },
  connections: {
    label: "Connections",
    color: "oklch(0.75 0.18 195)",
  },
} satisfies ChartConfig

export function ProfileViewsChart() {
  return (
    <ChartContainer config={profileViewsConfig} className="h-[200px] w-full">
      <AreaChart data={profileViewsData}>
        <defs>
          <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="oklch(0.7 0.2 280)" stopOpacity={0.4} />
            <stop offset="95%" stopColor="oklch(0.7 0.2 280)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorConnections" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="oklch(0.75 0.18 195)" stopOpacity={0.4} />
            <stop offset="95%" stopColor="oklch(0.75 0.18 195)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.03 280)" vertical={false} />
        <XAxis 
          dataKey="month" 
          stroke="oklch(0.5 0.02 280)" 
          fontSize={11} 
          tickLine={false} 
          axisLine={false}
          dy={8}
        />
        <YAxis 
          stroke="oklch(0.5 0.02 280)" 
          fontSize={11} 
          tickLine={false} 
          axisLine={false}
          dx={-8}
        />
        <Tooltip 
          content={<ChartTooltipContent />}
          cursor={{ stroke: 'oklch(0.5 0.15 280)', strokeWidth: 1, strokeDasharray: '4 4' }}
        />
        <Area
          type="monotone"
          dataKey="views"
          stroke="oklch(0.7 0.2 280)"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorViews)"
        />
        <Area
          type="monotone"
          dataKey="connections"
          stroke="oklch(0.75 0.18 195)"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorConnections)"
        />
      </AreaChart>
    </ChartContainer>
  )
}

// Skills Progress Data
const skillsData = [
  { skill: "React", level: 92, target: 95 },
  { skill: "TypeScript", level: 85, target: 90 },
  { skill: "Node.js", level: 78, target: 85 },
  { skill: "Python", level: 72, target: 80 },
  { skill: "AWS", level: 65, target: 75 },
]

const skillsConfig = {
  level: {
    label: "Current Level",
    color: "oklch(0.7 0.2 280)",
  },
  target: {
    label: "Target",
    color: "oklch(0.75 0.18 195)",
  },
} satisfies ChartConfig

export function SkillsChart() {
  return (
    <ChartContainer config={skillsConfig} className="h-[200px] w-full">
      <BarChart data={skillsData} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.03 280)" horizontal={false} />
        <XAxis 
          type="number" 
          domain={[0, 100]} 
          stroke="oklch(0.5 0.02 280)" 
          fontSize={11} 
          tickLine={false} 
          axisLine={false} 
        />
        <YAxis 
          dataKey="skill" 
          type="category" 
          stroke="oklch(0.5 0.02 280)" 
          fontSize={11} 
          tickLine={false} 
          axisLine={false} 
          width={70} 
        />
        <Tooltip content={<ChartTooltipContent />} />
        <Bar 
          dataKey="level" 
          fill="url(#barGradient)" 
          radius={[0, 6, 6, 0]} 
          barSize={14}
        >
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.65 0.2 280)" />
              <stop offset="100%" stopColor="oklch(0.75 0.18 195)" />
            </linearGradient>
          </defs>
        </Bar>
        <Bar 
          dataKey="target" 
          fill="oklch(0.3 0.03 280)" 
          radius={[0, 6, 6, 0]} 
          barSize={14} 
        />
      </BarChart>
    </ChartContainer>
  )
}

// Application Status Data
const applicationData = [
  { week: "Week 1", applied: 12, interviews: 4, offers: 1 },
  { week: "Week 2", applied: 18, interviews: 6, offers: 2 },
  { week: "Week 3", applied: 15, interviews: 8, offers: 1 },
  { week: "Week 4", applied: 22, interviews: 10, offers: 3 },
]

const applicationConfig = {
  applied: {
    label: "Applied",
    color: "oklch(0.65 0.18 145)",
  },
  interviews: {
    label: "Interviews",
    color: "oklch(0.7 0.2 280)",
  },
  offers: {
    label: "Offers",
    color: "oklch(0.75 0.18 195)",
  },
} satisfies ChartConfig

export function ApplicationsChart() {
  return (
    <ChartContainer config={applicationConfig} className="h-[200px] w-full">
      <LineChart data={applicationData}>
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.03 280)" vertical={false} />
        <XAxis 
          dataKey="week" 
          stroke="oklch(0.5 0.02 280)" 
          fontSize={11} 
          tickLine={false} 
          axisLine={false}
          dy={8}
        />
        <YAxis 
          stroke="oklch(0.5 0.02 280)" 
          fontSize={11} 
          tickLine={false} 
          axisLine={false}
          dx={-8}
        />
        <Tooltip content={<ChartTooltipContent />} />
        <Line 
          type="monotone" 
          dataKey="applied" 
          stroke="oklch(0.65 0.18 145)" 
          strokeWidth={2} 
          dot={{ fill: "oklch(0.65 0.18 145)", r: 4, strokeWidth: 0 }}
          activeDot={{ r: 6, strokeWidth: 2, stroke: "oklch(0.12 0.025 280)" }}
        />
        <Line 
          type="monotone" 
          dataKey="interviews" 
          stroke="oklch(0.7 0.2 280)" 
          strokeWidth={2} 
          dot={{ fill: "oklch(0.7 0.2 280)", r: 4, strokeWidth: 0 }}
          activeDot={{ r: 6, strokeWidth: 2, stroke: "oklch(0.12 0.025 280)" }}
        />
        <Line 
          type="monotone" 
          dataKey="offers" 
          stroke="oklch(0.75 0.18 195)" 
          strokeWidth={2} 
          dot={{ fill: "oklch(0.75 0.18 195)", r: 4, strokeWidth: 0 }}
          activeDot={{ r: 6, strokeWidth: 2, stroke: "oklch(0.12 0.025 280)" }}
        />
      </LineChart>
    </ChartContainer>
  )
}

// Industry Distribution Data
const industryData = [
  { name: "Technology", value: 45, color: "oklch(0.7 0.2 280)" },
  { name: "Finance", value: 25, color: "oklch(0.75 0.18 195)" },
  { name: "Healthcare", value: 15, color: "oklch(0.65 0.18 145)" },
  { name: "Other", value: 15, color: "oklch(0.7 0.15 320)" },
]

export function IndustryChart() {
  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <defs>
            <linearGradient id="pieGradient1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.65 0.2 280)" />
              <stop offset="100%" stopColor="oklch(0.7 0.2 280)" />
            </linearGradient>
            <linearGradient id="pieGradient2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.7 0.18 195)" />
              <stop offset="100%" stopColor="oklch(0.75 0.18 195)" />
            </linearGradient>
          </defs>
          <Pie
            data={industryData}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {industryData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.color}
                className="transition-all duration-300 hover:opacity-80"
              />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="glass rounded-lg p-2.5 shadow-xl border border-border/40">
                    <p className="text-sm font-medium text-foreground">{payload[0].name}</p>
                    <p className="text-xs text-muted-foreground">{payload[0].value}% of recruiters</p>
                  </div>
                )
              }
              return null
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap justify-center gap-3 -mt-2">
        {industryData.map((item, index) => (
          <div key={index} className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-[10px] text-muted-foreground">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
