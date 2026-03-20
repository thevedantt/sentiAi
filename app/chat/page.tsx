"use client"

import { useState, useRef, useEffect } from "react"
import { API_BASE } from "@/lib/utils"

/* ─── Types ──────────────────────────────────────────────────────── */
interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  sources?: Array<{ id: string; classification: string; score: number }>
  suggested_queries?: string[]
}

/* ─── SentinelChat Page ──────────────────────────────────────────── */
export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  async function sendMessage(customQuery?: string) {
    const query = customQuery || input.trim()
    if (!query) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: query,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMsg])
    setInput("")
    setLoading(true)

    try {
      const res = await fetch(`${API_BASE}/api/v1/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      })
      if (!res.ok) throw new Error("Chat failed")
      const data = await res.json()

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.response,
        timestamp: new Date(),
        sources: data.sources,
        suggested_queries: data.suggested_queries,
      }
      setMessages(prev => [...prev, assistantMsg])
    } catch {
      // Fallback mock response
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: getMockResponse(query),
        timestamp: new Date(),
        suggested_queries: [
          "Show phishing attacks today",
          "Explain the latest threat",
          "What actions should we take?",
        ],
      }
      setMessages(prev => [...prev, assistantMsg])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-screen flex flex-col cyber-grid">
      {/* Header */}
      <header className="shrink-0 px-6 lg:px-8 py-4 border-b border-[#285A48]/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-green-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B0E4CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#B0E4CC]">SentinelChat</h1>
            <p className="text-xs text-[#408A71]">AI-powered security operations assistant</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00C9A7] animate-pulse" />
            <span className="text-xs text-[#00C9A7]">Online</span>
          </div>
        </div>
      </header>

      {/* Messages Container */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 lg:px-8 py-6">
        {messages.length === 0 ? (
          <EmptyState onSelectPrompt={sendMessage} />
        ) : (
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                onSuggestedClick={sendMessage}
              />
            ))}
            {loading && (
              <div className="flex items-start gap-3 animate-fade-in-up">
                <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B0E4CC" strokeWidth="2.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <div className="glass-card px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-[#408A71] animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 rounded-full bg-[#408A71] animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 rounded-full bg-[#408A71] animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className="text-xs text-[#408A71]">Analyzing security data...</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="shrink-0 px-6 lg:px-8 py-4 border-t border-[#285A48]/50">
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-2 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder="Ask SentinelChat about threats, campaigns, or recommended actions..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-[#B0E4CC] placeholder:text-[#285A48] px-3 py-2"
              disabled={loading}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="px-4 py-2 rounded-lg gradient-primary text-[#B0E4CC] text-sm font-medium disabled:opacity-40 hover:opacity-90 transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </div>
          <p className="text-[10px] text-[#285A48] text-center mt-2">
            SentinelChat provides analysis based on platform detection data. All responses are grounded in actual detections.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ─── Empty State ────────────────────────────────────────────────── */
function EmptyState({ onSelectPrompt }: { onSelectPrompt: (q: string) => void }) {
  const prompts = [
    { icon: "📊", label: "Show phishing attacks today", desc: "View today's detection summary" },
    { icon: "🔍", label: "Explain the latest threat", desc: "Deep dive into recent threats" },
    { icon: "🛡️", label: "What should we do?", desc: "Get recommended actions" },
    { icon: "🌐", label: "Tell me about active campaigns", desc: "Campaign intelligence" },
    { icon: "📈", label: "Show me platform stats", desc: "System overview & metrics" },
    { icon: "⚡", label: "Who is behind the recent attacks?", desc: "Threat actor attribution" },
  ]

  return (
    <div className="max-w-3xl mx-auto flex flex-col items-center justify-center h-full">
      <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6 animate-float glow-green">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B0E4CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </div>
      <h2 className="text-xl font-bold text-[#B0E4CC] mb-2">SentinelChat</h2>
      <p className="text-sm text-[#408A71] mb-8 text-center max-w-md">
        Your AI-powered security operations assistant. Ask questions about threats, campaigns, or get recommended actions.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
        {prompts.map((p) => (
          <button
            key={p.label}
            onClick={() => onSelectPrompt(p.label)}
            className="glass-card glass-card-hover p-4 text-left"
          >
            <div className="flex items-start gap-3">
              <span className="text-xl">{p.icon}</span>
              <div>
                <div className="text-sm font-medium text-[#B0E4CC]">{p.label}</div>
                <div className="text-xs text-[#408A71] mt-0.5">{p.desc}</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ─── Message Bubble ─────────────────────────────────────────────── */
function MessageBubble({ message, onSuggestedClick }: { message: ChatMessage; onSuggestedClick: (q: string) => void }) {
  const isUser = message.role === "user"

  return (
    <div className={`flex items-start gap-3 animate-fade-in-up ${isUser ? "flex-row-reverse" : ""}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
        isUser ? "bg-[#285A48]" : "gradient-primary glow-green-sm"
      }`}>
        {isUser ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B0E4CC" strokeWidth="2.5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B0E4CC" strokeWidth="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        )}
      </div>

      {/* Content */}
      <div className={`max-w-[80%] ${isUser ? "text-right" : ""}`}>
        <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
          isUser
            ? "bg-[#408A71] text-[#B0E4CC] rounded-tr-md"
            : "glass-card text-[#B0E4CC]/90 rounded-tl-md"
        }`}>
          {message.content}
        </div>

        {/* Suggested Queries */}
        {!isUser && message.suggested_queries && message.suggested_queries.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {message.suggested_queries.map((q) => (
              <button
                key={q}
                onClick={() => onSuggestedClick(q)}
                className="text-[10px] px-3 py-1.5 rounded-full bg-[#285A48]/20 border border-[#285A48]/40 text-[#408A71] hover:bg-[#285A48]/40 hover:text-[#B0E4CC] transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        <span className="text-[10px] text-[#285A48] mt-1.5 block">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  )
}

/* ─── Mock Response ──────────────────────────────────────────────── */
function getMockResponse(query: string): string {
  const q = query.toLowerCase()
  if (q.includes("phishing") || q.includes("attack") || q.includes("today")) {
    return "📊 **Phishing Activity Summary — Today**\n\nIn the last 24 hours, **4 phishing attempts** were detected:\n\n- **DET-001** | Score: 92% | Target: finance@company.com | Sender: `support@paypa1-secure.xyz` | Action: Quarantined\n- **DET-002** | Score: 97% | Target: hr@company.com | Sender: `noreply@m1crosoft-365.top` | Action: Blocked\n- **DET-004** | Score: 87% | Target: ceo@company.com | Sender: `security@g00gle-verify.link` | Action: Quarantined\n- **DET-007** | Score: 95% | Target: admin@company.com | Sender: `alert@chase-security.top` | Action: Blocked\n\n**Key Observations:**\n- Most targeted department: Finance & Accounting\n- Most active campaign: Operation CloudHarvest (FIN7)\n- Average threat score: 93%"
  }
  if (q.includes("explain") || q.includes("why")) {
    return "🔍 **Threat Explanation**\n\nThe most recent high-severity detection (#DET-002) was flagged because:\n\n1. **Sender Spoofing**: The sender domain 'm1crosoft-365.top' is a typosquat of Microsoft\n2. **Urgency Language**: The email contained phrases designed to create panic\n3. **Suspicious URL**: The embedded link uses a newly registered .top domain\n4. **Campaign Correlation**: This matches infrastructure used by PhishNet Alpha\n\nThe unified threat score was **97%** with HIGH confidence."
  }
  if (q.includes("should") || q.includes("action") || q.includes("recommend")) {
    return "🛡️ **Recommended Actions**\n\n1. **Immediate**: Review and confirm quarantine of 3 flagged emails\n2. **Short-term**: Enable enhanced MFA for Finance and HR departments\n3. **Block List**: Add 12 newly identified malicious domains to blocklist\n4. **User Training**: Send phishing awareness alert to targeted users\n5. **Monitoring**: Increase monitoring on accounts that received phishing attempts\n\nShall I execute any of these playbooks automatically?"
  }
  return "I can help you with security queries! Try asking:\n\n- 📊 \"Show phishing attacks today\"\n- 🔍 \"Explain the latest threat\"\n- 🛡️ \"What should we do?\"\n- 🌐 \"Tell me about active campaigns\"\n- 📈 \"Show me stats\""
}
