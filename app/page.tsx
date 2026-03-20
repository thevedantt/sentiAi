"use client"

import { useEffect, useState } from "react"
import { API_BASE, getThreatColor, getThreatBgColor, getThreatLabel, formatScore } from "@/lib/utils"

/* ─── Types ──────────────────────────────────────────────────────── */
interface Detection {
  id: string
  timestamp: string
  type: string
  classification: string
  score: number
  target: string
  sender: string
  campaign: string
  action_taken: string
}

interface Stats {
  threats_detected_24h: number
  emails_analyzed_24h: number
  avg_response_time_ms: number
  active_campaigns: number
  quarantined_today: number
  false_positive_rate: number
}

/* ─── Dashboard Page ─────────────────────────────────────────────── */
export default function DashboardPage() {
  const [detections, setDetections] = useState<Detection[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [detRes, statsRes] = await Promise.all([
          fetch(`${API_BASE}/api/v1/detections`),
          fetch(`${API_BASE}/api/v1/stats`),
        ])
        if (detRes.ok) {
          const d = await detRes.json()
          setDetections(d.detections || [])
        }
        if (statsRes.ok) {
          const s = await statsRes.json()
          setStats(s)
        }
      } catch (e) {
        // Use mock data if backend unavailable
        setDetections(MOCK_DETECTIONS)
        setStats(MOCK_STATS)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Use mock data if fetch failed
  const displayDetections = detections.length > 0 ? detections : MOCK_DETECTIONS
  const displayStats = stats || MOCK_STATS

  return (
    <div className="min-h-screen cyber-grid p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8 animate-fade-in-up">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-[#B0E4CC] glow-text">
              Threat Dashboard
            </h1>
            <p className="text-sm text-[#408A71] mt-1">
              Real-time cyber threat monitoring & intelligence
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-full bg-[#00C9A7]/10 border border-[#00C9A7]/30 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00C9A7] animate-pulse" />
              <span className="text-xs font-medium text-[#00C9A7]">Live Monitoring</span>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Threats Detected"
          value={displayStats.threats_detected_24h}
          suffix="today"
          icon="🛡️"
          color="#FF4D6D"
          delay={0}
        />
        <StatCard
          label="Emails Analyzed"
          value={displayStats.emails_analyzed_24h}
          suffix="today"
          icon="📧"
          color="#408A71"
          delay={1}
        />
        <StatCard
          label="Avg Response"
          value={displayStats.avg_response_time_ms}
          suffix="ms"
          icon="⚡"
          color="#FFBB33"
          delay={2}
        />
        <StatCard
          label="Active Campaigns"
          value={displayStats.active_campaigns}
          suffix=""
          icon="🌐"
          color="#B0E4CC"
          delay={3}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Threat Feed — Takes 2 columns */}
        <div className="lg:col-span-2">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-[#B0E4CC] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF4D6D] animate-pulse" />
                Live Threat Feed
              </h2>
              <span className="text-xs text-[#408A71]">{displayDetections.length} detections</span>
            </div>
            <div className="space-y-3">
              {displayDetections.map((det, i) => (
                <DetectionRow key={det.id} detection={det} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* Side Cards */}
        <div className="space-y-6">
          {/* Risk Distribution */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-[#B0E4CC] mb-4">Risk Distribution</h3>
            <div className="space-y-3">
              <RiskBar label="Critical" count={countByClass(displayDetections, "CRITICAL_PHISHING")} total={displayDetections.length} color="#FF4D6D" />
              <RiskBar label="High" count={countByClass(displayDetections, "PHISHING")} total={displayDetections.length} color="#FF8C42" />
              <RiskBar label="Suspicious" count={countByClass(displayDetections, "SUSPICIOUS")} total={displayDetections.length} color="#FFBB33" />
              <RiskBar label="Safe" count={countByClass(displayDetections, "SAFE")} total={displayDetections.length} color="#00C9A7" />
            </div>
          </div>

          {/* Platform Health */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-[#B0E4CC] mb-4">Detection Models</h3>
            <div className="space-y-3">
              <ModelStatus name="NLP Intent Analyzer" status="active" />
              <ModelStatus name="URL Risk Scorer" status="active" />
              <ModelStatus name="Visual Brand Engine" status="active" />
              <ModelStatus name="Metadata Analyzer" status="active" />
              <ModelStatus name="Fusion Engine" status="active" />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-[#B0E4CC] mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <a href="/analyze" className="block w-full px-4 py-2.5 rounded-lg bg-[#408A71]/20 border border-[#408A71]/40 text-sm text-[#B0E4CC] hover:bg-[#408A71]/30 transition-all duration-200 text-center font-medium">
                🔍 Analyze New Threat
              </a>
              <a href="/chat" className="block w-full px-4 py-2.5 rounded-lg bg-[#285A48]/30 border border-[#285A48]/50 text-sm text-[#B0E4CC]/80 hover:bg-[#285A48]/50 transition-all duration-200 text-center font-medium">
                💬 Open SentinelChat
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Stat Card ──────────────────────────────────────────────────── */
function StatCard({ label, value, suffix, icon, color, delay }: {
  label: string; value: number; suffix: string; icon: string; color: string; delay: number
}) {
  return (
    <div
      className="glass-card glass-card-hover p-5 animate-fade-in-up"
      style={{ animationDelay: `${delay * 100}ms` }}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl">{icon}</span>
        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${color}15`, color: color, border: `1px solid ${color}40` }}
        >
          24h
        </span>
      </div>
      <div className="font-mono text-2xl lg:text-3xl font-bold text-[#B0E4CC] animate-counter-up">
        {value.toLocaleString()}
      </div>
      <div className="flex items-baseline gap-1.5 mt-1">
        <span className="text-xs text-[#408A71]">{label}</span>
        {suffix && <span className="text-[10px] text-[#285A48]">{suffix}</span>}
      </div>
    </div>
  )
}

/* ─── Detection Row ──────────────────────────────────────────────── */
function DetectionRow({ detection, index }: { detection: Detection; index: number }) {
  const d = detection
  const scoreColor = getThreatColor(d.score)
  const bgColor = getThreatBgColor(d.score)

  return (
    <div
      className={`flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-300 hover:scale-[1.01] animate-fade-in-up ${bgColor}`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Score badge */}
      <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${scoreColor}`}
           style={{ background: 'rgba(0,0,0,0.3)' }}>
        {formatScore(d.score)}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#B0E4CC] truncate">{d.sender}</span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${scoreColor}`}
                style={{ background: 'rgba(0,0,0,0.25)' }}>
            {getThreatLabel(d.classification)}
          </span>
        </div>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs text-[#408A71]">→ {d.target}</span>
          <span className="text-xs text-[#285A48]">|</span>
          <span className="text-xs text-[#285A48]">{d.campaign}</span>
        </div>
      </div>

      {/* Action */}
      <div className="shrink-0 text-right">
        <span className="text-xs text-[#408A71]">{d.action_taken}</span>
        <div className="text-[10px] text-[#285A48] mt-0.5">
          {new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  )
}

/* ─── Risk Bar ───────────────────────────────────────────────────── */
function RiskBar({ label, count, total, color }: { label: string; count: number; total: number; color: string }) {
  const pct = total > 0 ? (count / total) * 100 : 0
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="text-[#B0E4CC]/80">{label}</span>
        <span className="font-mono" style={{ color }}>{count}</span>
      </div>
      <div className="h-2 bg-[#091413] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

/* ─── Model Status ───────────────────────────────────────────────── */
function ModelStatus({ name, status }: { name: string; status: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-[#B0E4CC]/70">{name}</span>
      <div className="flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-[#00C9A7]" />
        <span className="text-[10px] text-[#00C9A7] font-medium capitalize">{status}</span>
      </div>
    </div>
  )
}

/* ─── Helpers ────────────────────────────────────────────────────── */
function countByClass(dets: Detection[], cls: string): number {
  return dets.filter(d => d.classification === cls).length
}

/* ─── Mock Data (fallback) ───────────────────────────────────────── */
const MOCK_STATS: Stats = {
  threats_detected_24h: 18,
  emails_analyzed_24h: 2340,
  avg_response_time_ms: 187,
  active_campaigns: 3,
  quarantined_today: 8,
  false_positive_rate: 2.3,
}

const MOCK_DETECTIONS: Detection[] = [
  { id: "DET-001", timestamp: "2026-03-20T08:15:00Z", type: "email", classification: "PHISHING", score: 0.92, target: "finance@company.com", sender: "support@paypa1-secure.xyz", campaign: "Operation CloudHarvest", action_taken: "Quarantined" },
  { id: "DET-002", timestamp: "2026-03-20T09:30:00Z", type: "url", classification: "CRITICAL_PHISHING", score: 0.97, target: "hr@company.com", sender: "noreply@m1crosoft-365.top", campaign: "PhishNet Alpha", action_taken: "Blocked" },
  { id: "DET-003", timestamp: "2026-03-20T10:45:00Z", type: "email", classification: "SUSPICIOUS", score: 0.58, target: "dev@company.com", sender: "newsletter@tech-updates.click", campaign: "Unknown", action_taken: "Flagged for Review" },
  { id: "DET-004", timestamp: "2026-03-20T11:20:00Z", type: "email", classification: "PHISHING", score: 0.87, target: "ceo@company.com", sender: "security@g00gle-verify.link", campaign: "DarkCredential", action_taken: "Quarantined" },
  { id: "DET-005", timestamp: "2026-03-20T12:00:00Z", type: "url", classification: "SAFE", score: 0.05, target: "marketing@company.com", sender: "news@techcrunch.com", campaign: "N/A", action_taken: "Delivered" },
  { id: "DET-006", timestamp: "2026-03-19T14:30:00Z", type: "email", classification: "PHISHING", score: 0.89, target: "accounting@company.com", sender: "invoice@amaz0n-billing.club", campaign: "CryptoLure", action_taken: "Quarantined" },
  { id: "DET-007", timestamp: "2026-03-19T16:00:00Z", type: "email", classification: "CRITICAL_PHISHING", score: 0.95, target: "admin@company.com", sender: "alert@chase-security.top", campaign: "Operation CloudHarvest", action_taken: "Blocked & Escalated" },
]
