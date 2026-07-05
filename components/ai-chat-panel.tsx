"use client"

import { useState, useEffect } from "react"
import { Send, Bot, User, Sparkles, Mic, Paperclip } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
}

// FIXED: no dynamic date during SSR
const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content:
      "Hi! I'm your AI Interview Coach. I can help you prepare for technical interviews, behavioral questions, and provide feedback on your responses. What would you like to practice today?",
    timestamp: "2026-07-01T09:00:00.000Z",
  },
]

const suggestions = [
  "Practice a behavioral question",
  "Review STAR method",
  "Mock technical interview",
]

export function AIChatPanel() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  // FIXED: wait for client mount
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getAIResponse(input),
        timestamp: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestion = (suggestion: string) => {
    setInput(suggestion)
  }

  return (
    <div className="flex flex-col h-[400px]">
      <ScrollArea className="flex-1 pr-4">
        <div className="space-y-4 pb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3 animate-fade-in",
                message.role === "user" && "flex-row-reverse"
              )}
            >
              <Avatar
                className={cn(
                  "h-8 w-8 shrink-0",
                  message.role === "assistant"
                    ? "bg-gradient-to-br from-purple-500 to-cyan-500"
                    : "bg-secondary"
                )}
              >
                <AvatarFallback className="bg-transparent">
                  {message.role === "assistant" ? (
                    <Bot className="h-4 w-4 text-white" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </AvatarFallback>
              </Avatar>

              <div
                className={cn(
                  "rounded-2xl px-4 py-2.5 max-w-[80%] text-sm",
                  message.role === "assistant"
                    ? "bg-secondary/80 text-foreground"
                    : "bg-gradient-to-r from-purple-600 to-purple-500 text-white"
                )}
              >
                <p className="leading-relaxed">{message.content}</p>

                {/* FIXED: render time only after client mounts */}
                <span className="text-[10px] opacity-60 mt-1 block">
                  {mounted
                    ? new Date(message.timestamp).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })
                    : ""}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 animate-fade-in">
              <Avatar className="h-8 w-8 bg-gradient-to-br from-purple-500 to-cyan-500">
                <AvatarFallback className="bg-transparent">
                  <Bot className="h-4 w-4 text-white" />
                </AvatarFallback>
              </Avatar>

              <div className="bg-secondary/80 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <span
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Suggestions */}
      <div className="flex gap-2 py-3 overflow-x-auto">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => handleSuggestion(suggestion)}
            className="shrink-0 px-3 py-1.5 text-xs rounded-full bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors border border-border/50 hover:border-primary/30"
          >
            <Sparkles className="h-3 w-3 inline mr-1.5" />
            {suggestion}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask me anything about interviews..."
            className="pr-20 bg-secondary/50 border-border/50 focus:border-primary/50 rounded-xl h-11"
          />

          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-foreground"
            >
              <Paperclip className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-foreground"
            >
              <Mic className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Button
          onClick={handleSend}
          disabled={!input.trim()}
          className="h-11 px-4 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white rounded-xl"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

function getAIResponse(input: string): string {
  const lowerInput = input.toLowerCase()

  if (lowerInput.includes("behavioral") || lowerInput.includes("star")) {
    return "Great choice! Let's practice a behavioral question. Here's one commonly asked: Tell me about a time when you had to deal with a difficult team member. Structure your answer using STAR (Situation, Task, Action, Result)."
  }

  if (lowerInput.includes("technical") || lowerInput.includes("coding")) {
    return "Perfect! Let's try a technical problem: Given an array of integers, find two numbers that add up to a target. Explain your thought process step by step."
  }

  if (lowerInput.includes("weakness") || lowerInput.includes("strength")) {
    return "For weaknesses, choose something genuine but show improvement. Example: I focus too much on details, so I learned to set time limits and prioritize effectively."
  }

  return "That's a good question. Focus on explaining your problem-solving approach clearly. If you want, I can simulate a mock interview for practice."
}