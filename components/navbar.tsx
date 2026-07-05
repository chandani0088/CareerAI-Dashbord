"use client"

import { Bell, Search, Sun, Moon, Menu, Command } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { SidebarTrigger } from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Navbar() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between gap-4 px-4 lg:px-6 glass border-b border-border/40">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden text-muted-foreground hover:text-foreground">
          <Menu className="h-5 w-5" />
        </SidebarTrigger>
        
        <div className="relative hidden md:flex group">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Search jobs, skills, people..."
            className="w-[280px] lg:w-[360px] pl-10 pr-16 bg-secondary/50 border-border/40 focus:border-primary/50 focus:bg-secondary/80 rounded-xl transition-all"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-muted-foreground">
            <kbd className="hidden lg:inline-flex h-5 items-center gap-1 rounded border border-border/50 bg-secondary/50 px-1.5 text-[10px] font-medium">
              <Command className="h-3 w-3" />
              K
            </kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="relative h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>

        <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-500 opacity-40" />
            <span className="relative flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500" />
          </span>
          <span className="sr-only">Notifications</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-lg p-0 hover:bg-secondary/50">
              <Avatar className="h-8 w-8 ring-2 ring-transparent hover:ring-primary/30 transition-all">
                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" />
                <AvatarFallback className="bg-gradient-to-br from-purple-500 to-cyan-500 text-white text-xs">JD</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 glass border-border/40" align="end">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium text-foreground">Chandani Kumari</p>
                <p className="text-xs text-muted-foreground">chandani@example.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border/40" />
            <DropdownMenuItem className="focus:bg-secondary/50">Profile</DropdownMenuItem>
            <DropdownMenuItem className="focus:bg-secondary/50">Settings</DropdownMenuItem>
            <DropdownMenuItem className="focus:bg-secondary/50">Billing</DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border/40" />
            <DropdownMenuItem className="focus:bg-secondary/50 text-red-400 focus:text-red-400">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
