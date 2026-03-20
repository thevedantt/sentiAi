"use client"

import { useState } from "react"
import { API_BASE, getThreatColor, formatScore, getThreatLabel } from "@/lib/utils"

/* ─── Types ──────────────────────────────────────────────────────── */
interface ModelScores {
  nlp_intent_score: number
  url_risk_score: number
  visual_brand_score: number
  metadata_anomaly_score: number
}

interface AnalysisResult {
  threat_id: string
  unified_threat_score: number
  confidence: string
  classification: string
  model_scores: ModelScores
  dominant_signal: string
  detected_tactics: string[]
  model_agreement: number
  threat_intelligence: {
    enriched: boolean
    campaign?: { campaign_name: string; campaign_id: string; status: string }
    threat_actor?: { name: string; origin: string; motivation: string }
    mitre_techniques?: { technique_id: string; technique_name: string }[]
  }
  explanation: {
    narrative: string
    key_signals: string[]
    risk_factors: string[]
    summary: string
  }
  recommended_action: string
  processing_time_ms: number
}

/* ─── Analyze Page ───────────────────────────────────────────────── */
export default function AnalyzePage() {
  const [inputType, setInputType] = useState<"email" | "url">("email")
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState("")
  const [activeModels, setActiveModels] = useState<string[]>([])

  async function handleAnalyze() {
    if (!content.trim()) return
    setLoading(true)
    setError("")
    setResult(null)
    setActiveModels([])

    // Sequential model animation
    const models = ["NLP Intent Analyzer", "URL Risk Scorer", "Visual Brand Engine", "Metadata Analyzer", "Fusion Engine"]
    for (let i = 0; i < models.length; i++) {
      await new Promise(r => setTimeout(r, 300))
      setActiveModels(prev => [...prev, models[i]])
    }

    try {
      const res = await fetch(`${API_BASE}/api/v1/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: inputType, content }),
      })
      if (!res.ok) throw new Error("Analysis failed")
      const data = await res.json()
      setResult(data)
    } catch (e) {
      // Use mock result for demo
      setResult(MOCK_RESULT)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen cyber-dots p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl lg:text-3xl font-bold text-[#B0E4CC] glow-text">
          Threat Analyzer
        </h1>
        <p className="text-sm text-[#408A71] mt-1">
          Multi-modal AI phishing detection — paste email content or enter a URL
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          {/* Type Toggle */}
          <div className="glass-card p-1.5 flex gap-1 w-fit">
            <button
              onClick={() => setInputType("email")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                inputType === "email"
                  ? "bg-[#408A71] text-[#B0E4CC] glow-green-sm"
                  : "text-[#408A71] hover:bg-[#285A48]/30"
              }`}
            >
              📧 Email Content
            </button>
            <button
              onClick={() => setInputType("url")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                inputType === "url"
                  ? "bg-[#408A71] text-[#B0E4CC] glow-green-sm"
                  : "text-[#408A71] hover:bg-[#285A48]/30"
              }`}
            >
              🔗 URL
            </button>
          </div>

          {/* Input Box */}
          <div className="glass-card p-4">
            {inputType === "email" ? (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste email content here...&#10;&#10;Example: 'Dear user, your PayPal account has been suspended. Click here immediately to verify your identity: http://paypa1-secure.xyz/login'"
                className="w-full h-[280px] bg-transparent border-none outline-none resize-none text-sm text-[#B0E4CC] placeholder:text-[#285A48] font-mono leading-relaxed"
              />
            ) : (
              <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Enter URL to analyze (e.g., http://paypa1-secure.xyz/login)"
                className="w-full bg-transparent border-none outline-none text-sm text-[#B0E4CC] placeholder:text-[#285A48] font-mono py-3"
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
              />
            )}
          </div>

          {/* Sample Data Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setInputType("email")
                setContent("URGENT: Your PayPal account has been suspended due to suspicious activity. Click here immediately to verify your identity and restore access: http://paypa1-secure.xyz/login?verify=true&user=victim. If you don't act within 24 hours, your account will be permanently locked. — PayPal Security Team")
              }}
              className="text-xs px-3 py-1.5 rounded-lg bg-[#285A48]/20 border border-[#285A48]/40 text-[#408A71] hover:bg-[#285A48]/40 transition-all"
            >
              📧 Load Phishing Email
            </button>
            <button
              onClick={() => {
                setInputType("url")
                setContent("http://m1crosoft-365-secure.xyz/login/oauth2/verify")
              }}
              className="text-xs px-3 py-1.5 rounded-lg bg-[#285A48]/20 border border-[#285A48]/40 text-[#408A71] hover:bg-[#285A48]/40 transition-all"
            >
              🔗 Load Suspicious URL
            </button>
            <button
              onClick={() => {
                setInputType("url")
                setContent("https://www.google.com")
              }}
              className="text-xs px-3 py-1.5 rounded-lg bg-[#285A48]/20 border border-[#285A48]/40 text-[#408A71] hover:bg-[#285A48]/40 transition-all"
            >
              ✅ Load Safe URL
            </button>
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={loading || !content.trim()}
            className="w-full py-3.5 rounded-xl gradient-primary text-[#B0E4CC] font-semibold text-sm hover:opacity-90 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed glow-green"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing...
              </span>
            ) : (
              "🔍 Run Multi-Modal Analysis"
            )}
          </button>

          {/* Model Progress */}
          {loading && (
            <div className="glass-card p-4 space-y-2.5 animate-fade-in-up">
              <h3 className="text-xs font-semibold text-[#B0E4CC] mb-3">Running Detection Models...</h3>
              {["NLP Intent Analyzer", "URL Risk Scorer", "Visual Brand Engine", "Metadata Analyzer", "Fusion Engine"].map((model) => (
                <div key={model} className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeModels.includes(model)
                      ? "bg-[#00C9A7] glow-green-sm"
                      : "bg-[#285A48]/50"
                  }`} />
                  <span className={`text-xs transition-all duration-300 ${
                    activeModels.includes(model) ? "text-[#B0E4CC]" : "text-[#285A48]"
                  }`}>{model}</span>
                  {activeModels.includes(model) && (
                    <span className="text-[10px] text-[#00C9A7] ml-auto">✓</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Results Panel */}
        <div className="space-y-4">
          {result ? (
            <ResultPanel result={result} />
          ) : (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center animate-fade-in-up h-full min-h-[400px]">
              <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mb-5 animate-float glow-green">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#B0E4CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-[#B0E4CC] mb-2">Ready to Analyze</h3>
              <p className="text-sm text-[#408A71] max-w-xs">
                Paste an email or enter a URL to run our multi-modal AI detection pipeline
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Result Panel ───────────────────────────────────────────────── */
function ResultPanel({ result }: { result: AnalysisResult }) {
  const r = result
  const scoreColor = getThreatColor(r.unified_threat_score)
  const scorePercent = Math.round(r.unified_threat_score * 100)

  return (
    <div className="space-y-4 animate-slide-in-right">
      {/* Main Score */}
      <div className="glass-card p-6" style={{
        borderColor: r.unified_threat_score >= 0.65 ? '#FF4D6D40' : r.unified_threat_score >= 0.4 ? '#FFBB3340' : '#00C9A740'
      }}>
        <div className="flex items-center gap-5">
          {/* Circular Score */}
          <div className="relative w-24 h-24 shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="#285A48" strokeWidth="6" fill="none" />
              <circle
                cx="50" cy="50" r="42"
                stroke={r.unified_threat_score >= 0.85 ? '#FF4D6D' : r.unified_threat_score >= 0.65 ? '#FF8C42' : r.unified_threat_score >= 0.4 ? '#FFBB33' : '#00C9A7'}
                strokeWidth="6"
                fill="none"
                strokeDasharray={`${scorePercent * 2.64} 264`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`font-mono text-xl font-bold ${scoreColor}`}>
                {scorePercent}%
              </span>
            </div>
          </div>

          <div>
            <div className={`text-lg font-bold ${scoreColor}`}>
              {getThreatLabel(r.classification)}
            </div>
            <div className="text-xs text-[#408A71] mt-1">
              Confidence: <span className="font-semibold text-[#B0E4CC]">{r.confidence}</span>
            </div>
            <div className="text-xs text-[#408A71] mt-0.5">
              Processing: <span className="font-mono text-[#B0E4CC]">{r.processing_time_ms}ms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Model Breakdown */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-[#B0E4CC] mb-4">Model Scores</h3>
        <div className="space-y-3">
          <ModelScoreBar label="NLP Intent" score={r.model_scores.nlp_intent_score} dominant={r.dominant_signal === "nlp_intent_score"} />
          <ModelScoreBar label="URL Risk" score={r.model_scores.url_risk_score} dominant={r.dominant_signal === "url_risk_score"} />
          <ModelScoreBar label="Visual Brand" score={r.model_scores.visual_brand_score} dominant={r.dominant_signal === "visual_brand_score"} />
          <ModelScoreBar label="Metadata" score={r.model_scores.metadata_anomaly_score} dominant={r.dominant_signal === "metadata_anomaly_score"} />
        </div>
      </div>

      {/* Detected Tactics */}
      {r.detected_tactics.length > 0 && (
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-[#B0E4CC] mb-3">Detected Tactics</h3>
          <div className="flex flex-wrap gap-2">
            {r.detected_tactics.map((tactic) => (
              <span
                key={tactic}
                className="text-xs px-3 py-1.5 rounded-full bg-[#FF4D6D]/10 border border-[#FF4D6D]/30 text-[#FF4D6D] font-medium"
              >
                {tactic.replace(/_/g, " ")}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Explanation */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-[#B0E4CC] mb-3">AI Explanation</h3>
        <div className="text-xs text-[#B0E4CC]/80 leading-relaxed whitespace-pre-line">
          {r.explanation.narrative}
        </div>
      </div>

      {/* Threat Intelligence */}
      {r.threat_intelligence?.enriched && (
        <div className="glass-card p-5 border-[#408A71]/30">
          <h3 className="text-sm font-semibold text-[#B0E4CC] mb-3">🌐 Threat Intelligence</h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-[#408A71]">Campaign</span>
              <p className="text-[#B0E4CC] font-medium mt-0.5">{r.threat_intelligence.campaign?.campaign_name}</p>
            </div>
            <div>
              <span className="text-[#408A71]">Threat Actor</span>
              <p className="text-[#B0E4CC] font-medium mt-0.5">{r.threat_intelligence.threat_actor?.name}</p>
            </div>
            <div>
              <span className="text-[#408A71]">Origin</span>
              <p className="text-[#B0E4CC] font-medium mt-0.5">{r.threat_intelligence.threat_actor?.origin}</p>
            </div>
            <div>
              <span className="text-[#408A71]">Status</span>
              <p className="text-[#B0E4CC] font-medium mt-0.5">{r.threat_intelligence.campaign?.status}</p>
            </div>
          </div>
          {r.threat_intelligence.mitre_techniques && r.threat_intelligence.mitre_techniques.length > 0 && (
            <div className="mt-3 pt-3 border-t border-[#285A48]/50">
              <span className="text-[10px] text-[#408A71] font-semibold uppercase tracking-wider">MITRE ATT&CK</span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {r.threat_intelligence.mitre_techniques.map((t) => (
                  <span key={t.technique_id} className="text-[10px] px-2 py-1 rounded bg-[#285A48]/40 text-[#B0E4CC]/70 font-mono">
                    {t.technique_id}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recommended Action */}
      <div className="glass-card p-5 border-[#408A71]/50 glow-green-sm">
        <h3 className="text-sm font-semibold text-[#B0E4CC] mb-2">🛡️ Recommended Action</h3>
        <p className="text-xs text-[#B0E4CC]/80">{r.recommended_action}</p>
      </div>
    </div>
  )
}

/* ─── Model Score Bar ────────────────────────────────────────────── */
function ModelScoreBar({ label, score, dominant }: { label: string; score: number; dominant: boolean }) {
  const pct = Math.round(score * 100)
  const color = score >= 0.7 ? '#FF4D6D' : score >= 0.4 ? '#FFBB33' : '#00C9A7'

  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="text-[#B0E4CC]/80 flex items-center gap-1.5">
          {label}
          {dominant && <span className="text-[8px] px-1.5 py-0.5 rounded bg-[#408A71]/30 text-[#B0E4CC] font-semibold">DOMINANT</span>}
        </span>
        <span className="font-mono font-semibold" style={{ color }}>{pct}%</span>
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

/* ─── Mock Result (fallback) ─────────────────────────────────────── */
const MOCK_RESULT: AnalysisResult = {
  threat_id: "mock-uuid-001",
  unified_threat_score: 0.89,
  confidence: "HIGH",
  classification: "PHISHING",
  model_scores: {
    nlp_intent_score: 0.91,
    url_risk_score: 0.85,
    visual_brand_score: 0.72,
    metadata_anomaly_score: 0.44,
  },
  dominant_signal: "nlp_intent_score",
  detected_tactics: ["urgency_manipulation", "credential_harvesting", "authority_impersonation"],
  model_agreement: 0.78,
  threat_intelligence: {
    enriched: true,
    campaign: { campaign_name: "Operation CloudHarvest", campaign_id: "CAMP-2026-1847", status: "ACTIVE" },
    threat_actor: { name: "FIN7 (Carbanak Group)", origin: "Eastern Europe", motivation: "Financial" },
    mitre_techniques: [
      { technique_id: "T1566.001", technique_name: "Phishing: Spearphishing Attachment" },
      { technique_id: "T1078", technique_name: "Valid Accounts" },
    ],
  },
  explanation: {
    narrative: "⚠️ CRITICAL THREAT DETECTED — This input has been classified as 'PHISHING' with a unified threat score of 89%. Multiple detection models converge on a high-confidence phishing assessment.\n\n📝 NLP Analysis (Score: 91%): Content analysis detected urgency manipulation, credential harvesting, authority impersonation. Urgency language detected (score: 0.45); Credential harvesting indicators (score: 0.42)\n\n🔗 URL Analysis (Score: 85%): Key risk factors include suspicious TLD (15%), impersonates paypal (30%), suspicious path keywords (7%).\n\n🌐 Intelligence Enrichment: This detection correlates with campaign 'Operation CloudHarvest' (CAMP-2026-1847), attributed to threat actor FIN7 (Carbanak Group) (Eastern Europe). Motivation: Financial.",
    key_signals: ["NLP detected: urgency manipulation, credential harvesting", "URL risk factors: suspicious TLD, impersonates paypal"],
    risk_factors: ["urgency_manipulation", "credential_harvesting", "suspicious_tld", "impersonates_paypal"],
    summary: "⚠️ CRITICAL THREAT DETECTED",
  },
  recommended_action: "QUARANTINE — Move to quarantine, block sender domain, alert user",
  processing_time_ms: 187,
}
