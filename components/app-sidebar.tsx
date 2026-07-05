"use client"

import {
  Home,
  Briefcase,
  TrendingUp,
  Users,
  FileText,
  MessageSquare,
  Settings,
  Sparkles,
  BarChart3,
  Target,
  Award,
  Zap,
  ChevronRight,
  Bot,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const mainNavItems = [
  { title: "Overview", icon: Home, href: "/", badge: null },
  { title: "Jobs", icon: Briefcase, href: "/jobs", badge: "12" },
  { title: "Skills", icon: TrendingUp, href: "/skills", badge: null },
  { title: "Network", icon: Users, href: "/network", badge: "3" },
]

const analyticsItems = [
  { title: "Performance", icon: BarChart3, href: "/performance" },
  { title: "Goals", icon: Target, href: "/goals" },
  { title: "Achievements", icon: Award, href: "/achievements" },
]

const toolsItems = [
  { title: "AI Resume", icon: FileText, href: "/resume" },
  { title: "AI Coach", icon: MessageSquare, href: "/coach" },
  { title: "AI Interview", icon: Bot, href: "/interview" },
  { title: "Quick Actions", icon: Zap, href: "/actions" },
]

interface AppSidebarProps {
  children: React.ReactNode
}

export function AppSidebar({ children }: AppSidebarProps) {
  const pathname = usePathname()

  return (
    <SidebarProvider>
      <Sidebar className="border-r border-border/40 bg-sidebar/80 backdrop-blur-xl">
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 shadow-lg shadow-purple-500/25 group-hover:shadow-purple-500/40 transition-shadow">
              <Sparkles className="h-5 w-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 blur transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold gradient-text">CareerAI</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Pro Dashboard</span>
            </div>
          </Link>
        </SidebarHeader>

        <SidebarContent className="px-2">
          <SidebarGroup>
            <SidebarGroupLabel className="px-3 text-[10px] uppercase tracking-wider text-muted-foreground/60 font-medium">
              Main
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {mainNavItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      className={cn(
                        "relative rounded-lg transition-all duration-200 group/item",
                        pathname === item.href
                          ? "bg-gradient-to-r from-purple-500/10 to-cyan-500/10 text-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                      )}
                    >
                      <Link href={item.href} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <item.icon className={cn(
                            "h-4 w-4 transition-colors",
                            pathname === item.href ? "text-primary" : "group-hover/item:text-primary"
                          )} />
                          <span className="font-medium">{item.title}</span>
                        </div>
                        {item.badge && (
                          <Badge className="h-5 min-w-5 px-1.5 text-[10px] bg-primary/20 text-primary border-0">
                            {item.badge}
                          </Badge>
                        )}
                        {pathname === item.href && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-gradient-to-b from-purple-500 to-cyan-500" />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="px-3 text-[10px] uppercase tracking-wider text-muted-foreground/60 font-medium">
              Analytics
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {analyticsItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      className={cn(
                        "relative rounded-lg transition-all duration-200 group/item",
                        pathname === item.href
                          ? "bg-gradient-to-r from-purple-500/10 to-cyan-500/10 text-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                      )}
                    >
                      <Link href={item.href} className="flex items-center gap-3">
                        <item.icon className={cn(
                          "h-4 w-4 transition-colors",
                          pathname === item.href ? "text-primary" : "group-hover/item:text-primary"
                        )} />
                        <span className="font-medium">{item.title}</span>
                        {pathname === item.href && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-gradient-to-b from-purple-500 to-cyan-500" />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="px-3 text-[10px] uppercase tracking-wider text-muted-foreground/60 font-medium">
              AI Tools
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {toolsItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      className={cn(
                        "relative rounded-lg transition-all duration-200 group/item",
                        pathname === item.href
                          ? "bg-gradient-to-r from-purple-500/10 to-cyan-500/10 text-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                      )}
                    >
                      <Link href={item.href} className="flex items-center gap-3">
                        <item.icon className={cn(
                          "h-4 w-4 transition-colors",
                          pathname === item.href ? "text-primary" : "group-hover/item:text-primary"
                        )} />
                        <span className="font-medium">{item.title}</span>
                        {pathname === item.href && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-gradient-to-b from-purple-500 to-cyan-500" />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Upgrade Card */}
          <div className="mx-3 mt-4 p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">Upgrade to Pro</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Get unlimited AI insights and priority job matching
            </p>
            <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white text-xs">
              Upgrade Now
              <ChevronRight className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </SidebarContent>

        <SidebarFooter className="p-3 border-t border-border/40">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className="rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              >
                <Link href="/settings" className="flex items-center gap-3">
                  <Settings className="h-4 w-4" />
                  <span className="font-medium">Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <div className="flex items-center gap-3 mt-3 p-3 rounded-xl glass cursor-pointer hover:bg-secondary/50 transition-colors">
            <Avatar className="h-9 w-9 ring-2 ring-primary/20">
              <AvatarImage src="https://wallpaperaccess.com/full/2505868.jpg" />
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-cyan-500 text-white text-sm">CK</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <span className="text-sm font-medium text-foreground block truncate">chandani Doe</span>
              <span className="text-[10px] text-muted-foreground">chandani@example.com</span>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="flex flex-col bg-background">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
