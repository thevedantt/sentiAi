"use client"

import { useEffect, useState } from "react"
import { API_BASE } from "@/lib/utils"

/* ─── Types ──────────────────────────────────────────────────────── */
interface Campaign {
  campaign_id: string
  name: string
  actor: string
  status: string
  start_date: string
  domains_used: number
  emails_sent: number
  target_sector: string
}

interface ThreatActor {
  id: string
  name: string
  origin: string
  motivation: string
  techniques: string[]
  targets: string[]
  severity: string
}

/* ─── Intelligence Page ──────────────────────────────────────────── */
export default function IntelligencePage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [actors, setActors] = useState<ThreatActor[]>([])
  const [activeTab, setActiveTab] = useState<"campaigns" | "actors">("campaigns")

  useEffect(() => {
    async function fetchData() {
      try {
        const [campRes, actorRes] = await Promise.all([
          fetch(`${API_BASE}/api/v1/campaigns`),
          fetch(`${API_BASE}/api/v1/threat-actors`),
        ])
        if (campRes.ok) {
          const c = await campRes.json()
          setCampaigns(c.campaigns || [])
        }
        if (actorRes.ok) {
          const a = await actorRes.json()
          setActors(a.threat_actors || [])
        }
      } catch {
        setCampaigns(MOCK_CAMPAIGNS)
        setActors(MOCK_ACTORS)
      }
    }
    fetchData()
  }, [])

  const displayCampaigns = campaigns.length > 0 ? campaigns : MOCK_CAMPAIGNS
  const displayActors = actors.length > 0 ? actors : MOCK_ACTORS

  return (
    <div className="min-h-screen cyber-grid p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl lg:text-3xl font-bold text-[#B0E4CC] glow-text">
          Threat Intelligence
        </h1>
        <p className="text-sm text-[#408A71] mt-1">
          Campaign tracking, threat actor profiles, and MITRE ATT&CK mappings
        </p>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <QuickStat label="Active Campaigns" value="3" color="#FF4D6D" />
        <QuickStat label="Tracked Actors" value={displayActors.length.toString()} color="#FF8C42" />
        <QuickStat label="IOCs Indexed" value="1,247" color="#FFBB33" />
        <QuickStat label="MITRE Techniques" value="10" color="#408A71" />
      </div>

      {/* Tab Toggle */}
      <div className="glass-card p-1.5 flex gap-1 w-fit mb-6 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
        <button
          onClick={() => setActiveTab("campaigns")}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeTab === "campaigns"
              ? "bg-[#408A71] text-[#B0E4CC] glow-green-sm"
              : "text-[#408A71] hover:bg-[#285A48]/30"
          }`}
        >
          🌐 Active Campaigns
        </button>
        <button
          onClick={() => setActiveTab("actors")}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeTab === "actors"
              ? "bg-[#408A71] text-[#B0E4CC] glow-green-sm"
              : "text-[#408A71] hover:bg-[#285A48]/30"
          }`}
        >
          👤 Threat Actors
        </button>
      </div>

      {/* Content */}
      {activeTab === "campaigns" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {displayCampaigns.map((camp, i) => (
            <CampaignCard key={camp.campaign_id} campaign={camp} index={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {displayActors.map((actor, i) => (
            <ActorCard key={actor.id} actor={actor} index={i} />
          ))}
        </div>
      )}

      {/* Knowledge Graph Placeholder */}
      <div className="mt-10 glass-card p-8 text-center animate-fade-in-up" style={{ animationDelay: "400ms" }}>
        <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 animate-float glow-green">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B0E4CC" strokeWidth="2">
            <circle cx="12" cy="5" r="3" />
            <circle cx="5" cy="19" r="3" />
            <circle cx="19" cy="19" r="3" />
            <path d="M12 8v4M8.5 17.5 10 14M15.5 17.5 14 14" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-[#B0E4CC] mb-2">Knowledge Graph</h3>
        <p className="text-sm text-[#408A71] max-w-md mx-auto">
          Interactive threat relationship graph connecting campaigns, actors, domains, and MITRE ATT&CK techniques. Maps infrastructure overlap between threat groups.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3 max-w-sm mx-auto">
          <GraphNode label="FIN7" type="Actor" color="#FF4D6D" />
          <GraphNode label="T1566" type="Technique" color="#FFBB33" />
          <GraphNode label="CloudHarvest" type="Campaign" color="#408A71" />
        </div>
      </div>
    </div>
  )
}

/* ─── Quick Stat ─────────────────────────────────────────────────── */
function QuickStat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="glass-card glass-card-hover p-5 animate-fade-in-up">
      <div className="font-mono text-2xl font-bold" style={{ color }}>{value}</div>
      <div className="text-xs text-[#408A71] mt-1">{label}</div>
    </div>
  )
}

/* ─── Campaign Card ──────────────────────────────────────────────── */
function CampaignCard({ campaign, index }: { campaign: Campaign; index: number }) {
  const statusColors: Record<string, string> = {
    ACTIVE: "#FF4D6D",
    MONITORING: "#FFBB33",
    CONTAINED: "#00C9A7",
  }
  const color = statusColors[campaign.status] || "#408A71"

  return (
    <div className="glass-card glass-card-hover p-6 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-[#B0E4CC]">{campaign.name}</h3>
          <p className="text-xs text-[#408A71] font-mono mt-0.5">{campaign.campaign_id}</p>
        </div>
        <span
          className="text-[10px] font-bold px-2.5 py-1 rounded-full"
          style={{ backgroundColor: `${color}15`, color, border: `1px solid ${color}40` }}
        >
          {campaign.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <InfoItem label="Threat Actor" value={campaign.actor} />
        <InfoItem label="Target Sector" value={campaign.target_sector} />
        <InfoItem label="Domains Used" value={campaign.domains_used.toString()} />
        <InfoItem label="Emails Sent" value={campaign.emails_sent.toLocaleString()} />
      </div>

      <div className="mt-4 pt-3 border-t border-[#285A48]/30 flex items-center justify-between">
        <span className="text-[10px] text-[#285A48]">Active since {campaign.start_date}</span>
        <button className="text-[10px] text-[#408A71] hover:text-[#B0E4CC] transition-colors font-medium">
          View Details →
        </button>
      </div>
    </div>
  )
}

/* ─── Actor Card ─────────────────────────────────────────────────── */
function ActorCard({ actor, index }: { actor: ThreatActor; index: number }) {
  const severityColors: Record<string, string> = {
    CRITICAL: "#FF4D6D",
    HIGH: "#FF8C42",
    MEDIUM: "#FFBB33",
    LOW: "#00C9A7",
  }
  const color = severityColors[actor.severity] || "#408A71"

  return (
    <div className="glass-card glass-card-hover p-6 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-[#B0E4CC]">{actor.name}</h3>
          <p className="text-xs text-[#408A71] mt-0.5">{actor.origin}</p>
        </div>
        <span
          className="text-[10px] font-bold px-2.5 py-1 rounded-full"
          style={{ backgroundColor: `${color}15`, color, border: `1px solid ${color}40` }}
        >
          {actor.severity}
        </span>
      </div>

      <div className="mb-3">
        <span className="text-[10px] text-[#408A71] uppercase tracking-wider font-semibold">Motivation</span>
        <p className="text-sm text-[#B0E4CC] mt-0.5">{actor.motivation}</p>
      </div>

      <div className="mb-3">
        <span className="text-[10px] text-[#408A71] uppercase tracking-wider font-semibold">Target Sectors</span>
        <div className="flex flex-wrap gap-1.5 mt-1.5">
          {actor.targets.map((t) => (
            <span key={t} className="text-[10px] px-2 py-1 rounded bg-[#285A48]/30 text-[#B0E4CC]/70">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div>
        <span className="text-[10px] text-[#408A71] uppercase tracking-wider font-semibold">MITRE ATT&CK</span>
        <div className="flex flex-wrap gap-1.5 mt-1.5">
          {actor.techniques.map((t) => (
            <span key={t} className="text-[10px] px-2 py-1 rounded bg-[#408A71]/20 text-[#B0E4CC]/80 font-mono">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Info Item ───────────────────────────────────────────────────── */
function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-[10px] text-[#408A71]">{label}</span>
      <p className="text-sm text-[#B0E4CC] font-medium mt-0.5">{value}</p>
    </div>
  )
}

/* ─── Graph Node ─────────────────────────────────────────────────── */
function GraphNode({ label, type, color }: { label: string; type: string; color: string }) {
  return (
    <div className="glass-card p-3 text-center">
      <div
        className="w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center"
        style={{ backgroundColor: `${color}20`, border: `2px solid ${color}` }}
      >
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
      </div>
      <div className="text-xs text-[#B0E4CC] font-medium">{label}</div>
      <div className="text-[9px] text-[#408A71]">{type}</div>
    </div>
  )
}

/* ─── Mock Data ──────────────────────────────────────────────────── */
const MOCK_CAMPAIGNS: Campaign[] = [
  { campaign_id: "CAMP-2026-1847", name: "Operation CloudHarvest", actor: "FIN7", status: "ACTIVE", start_date: "2026-02-15", domains_used: 47, emails_sent: 12500, target_sector: "Financial Services" },
  { campaign_id: "CAMP-2026-2103", name: "PhishNet Alpha", actor: "SilverTerrier", status: "ACTIVE", start_date: "2026-03-01", domains_used: 23, emails_sent: 8900, target_sector: "Enterprise" },
  { campaign_id: "CAMP-2026-0934", name: "DarkCredential", actor: "APT28", status: "MONITORING", start_date: "2026-01-20", domains_used: 15, emails_sent: 3400, target_sector: "Government" },
  { campaign_id: "CAMP-2026-1567", name: "CryptoLure", actor: "Lazarus", status: "ACTIVE", start_date: "2026-03-10", domains_used: 31, emails_sent: 6700, target_sector: "Cryptocurrency" },
]

const MOCK_ACTORS: ThreatActor[] = [
  { id: "FIN7", name: "FIN7 (Carbanak Group)", origin: "Eastern Europe", motivation: "Financial", techniques: ["T1566.001", "T1078", "T1059.001"], targets: ["Financial Services", "Retail", "Hospitality"], severity: "HIGH" },
  { id: "APT28", name: "APT28 (Fancy Bear)", origin: "Russia", motivation: "Espionage", techniques: ["T1566.002", "T1583.001", "T1071.001"], targets: ["Government", "Military", "Defense"], severity: "CRITICAL" },
  { id: "Lazarus", name: "Lazarus Group", origin: "North Korea", motivation: "Financial / Espionage", techniques: ["T1566.001", "T1059.005", "T1027"], targets: ["Cryptocurrency", "Banking", "Technology"], severity: "CRITICAL" },
  { id: "SilverTerrier", name: "SilverTerrier (BEC Group)", origin: "Nigeria", motivation: "Financial (BEC)", techniques: ["T1566.001", "T1534", "T1098"], targets: ["Enterprise", "SMB", "Education"], severity: "MEDIUM" },
]
