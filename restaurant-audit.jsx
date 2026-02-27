import { useState } from "react";
import _ from "lodash";

// ── DATA ──
const AUDIT_SECTIONS = [
  {
    id: "google", title: "Google Business Profile", icon: "🔍",
    gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    questions: [
      { id: "g1", text: "Business is claimed on Google Maps", weight: 10 },
      { id: "g2", text: "Hours of operation are listed and accurate", weight: 8 },
      { id: "g3", text: "Has 10+ photos uploaded by the business", weight: 7 },
      { id: "g4", text: "Business description is filled out", weight: 6 },
      { id: "g5", text: "Correct category (e.g. 'Vietnamese Restaurant')", weight: 5 },
      { id: "g6", text: "Phone number and address are correct", weight: 9 },
      { id: "g7", text: "Menu is linked or uploaded", weight: 7 },
    ],
  },
  {
    id: "reviews", title: "Reviews & Reputation", icon: "⭐",
    gradient: "linear-gradient(135deg, #f59e0b, #f97316)",
    questions: [
      { id: "r1", text: "Has 50+ Google reviews", weight: 8 },
      { id: "r2", text: "Average rating is 4.0 or above", weight: 9 },
      { id: "r3", text: "Owner responds to reviews (positive and negative)", weight: 10 },
      { id: "r4", text: "No unanswered negative reviews in last 30 days", weight: 8 },
      { id: "r5", text: "Listed on Yelp with consistent info", weight: 5 },
    ],
  },
  {
    id: "website", title: "Website & Online Presence", icon: "🌐",
    gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    questions: [
      { id: "w1", text: "Has a website", weight: 10 },
      { id: "w2", text: "Website loads in under 3 seconds", weight: 7 },
      { id: "w3", text: "Website is mobile-friendly", weight: 9 },
      { id: "w4", text: "Menu is viewable as text (not just a PDF image)", weight: 8 },
      { id: "w5", text: "Contact info and hours on homepage", weight: 7 },
      { id: "w6", text: "Has SSL certificate (https://)", weight: 6 },
    ],
  },
  {
    id: "ordering", title: "Online Ordering & Delivery", icon: "📦",
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    questions: [
      { id: "o1", text: "Has online ordering available", weight: 10 },
      { id: "o2", text: "Has their OWN ordering system (not just UberEats/DoorDash)", weight: 9 },
      { id: "o3", text: "Menu and prices are up to date on delivery platforms", weight: 7 },
      { id: "o4", text: "Listed on at least 2 delivery platforms", weight: 5 },
      { id: "o5", text: "Ordering link is prominent on Google and website", weight: 8 },
    ],
  },
  {
    id: "social", title: "Social Media", icon: "📱",
    gradient: "linear-gradient(135deg, #ec4899, #f43f5e)",
    questions: [
      { id: "s1", text: "Active Instagram account (posted in last 2 weeks)", weight: 8 },
      { id: "s2", text: "Active Facebook page", weight: 5 },
      { id: "s3", text: "Posts food photos regularly", weight: 7 },
      { id: "s4", text: "Responds to comments and DMs", weight: 6 },
      { id: "s5", text: "Social links on website and Google profile", weight: 4 },
    ],
  },
  {
    id: "conversion", title: "Customer Conversion", icon: "💰",
    gradient: "linear-gradient(135deg, #a855f7, #6366f1)",
    questions: [
      { id: "c1", text: "Has a way to collect customer emails or phone numbers", weight: 9 },
      { id: "c2", text: "Runs any loyalty or rewards program", weight: 7 },
      { id: "c3", text: "Reservation system available (if applicable)", weight: 6 },
      { id: "c4", text: "Google profile has a 'Reserve' or 'Order' action button", weight: 8 },
      { id: "c5", text: "Has any form of retargeting (email, SMS, ads)", weight: 7 },
    ],
  },
];

const getScoreColor = (pct) => {
  if (pct >= 80) return "#10b981";
  if (pct >= 60) return "#f59e0b";
  if (pct >= 40) return "#f97316";
  return "#ef4444";
};

const getScoreGradient = (pct) => {
  if (pct >= 80) return "linear-gradient(135deg, #10b981, #34d399)";
  if (pct >= 60) return "linear-gradient(135deg, #f59e0b, #fbbf24)";
  if (pct >= 40) return "linear-gradient(135deg, #f97316, #fb923c)";
  return "linear-gradient(135deg, #ef4444, #f87171)";
};

const getGrade = (pct) => {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B";
  if (pct >= 60) return "C";
  if (pct >= 50) return "D";
  return "F";
};

const getGradeMessage = (pct) => {
  if (pct >= 80) return "Strong online presence. Minor optimizations could push revenue even higher.";
  if (pct >= 60) return "Decent foundation, but significant gaps are costing you real money every month.";
  if (pct >= 40) return "Major gaps detected. You're likely losing 20-40% of potential new customers.";
  return "Critical issues found. This business is nearly invisible to customers searching online.";
};

// ── COMPONENTS ──

const ScoreRing = ({ pct, size = 180 }) => {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;
  const color = getScoreColor(pct);

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)", filter: `drop-shadow(0 0 20px ${color}40)` }}>
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={color + "cc"} />
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="#1a1a2e" strokeWidth="12" />
        <circle
          cx={size/2} cy={size/2} r={radius} fill="none" stroke="url(#scoreGrad)" strokeWidth="12"
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)" }}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
      }}>
        <span style={{
          fontSize: size * 0.28, fontWeight: 900, color: "#fff",
          fontFamily: "'Inter', system-ui, sans-serif",
          letterSpacing: "-2px",
        }}>{pct}</span>
        <span style={{ fontSize: size * 0.085, color: "#64748b", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase" }}>out of 100</span>
      </div>
    </div>
  );
};

const SectionBar = ({ title, icon, pct, gradient }) => {
  const color = getScoreColor(pct);
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
        <span style={{ color: "#c4b5fd" }}>{icon} {title}</span>
        <span style={{ color, fontWeight: 800 }}>{pct}%</span>
      </div>
      <div style={{ height: 10, background: "#1a1a2e", borderRadius: 99, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: gradient || `linear-gradient(90deg, ${color}, ${color}aa)`,
          borderRadius: 99,
          transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: `0 0 12px ${color}40`,
        }} />
      </div>
    </div>
  );
};

// ── LEAD CAPTURE MODAL ──
const LeadModal = ({ onClose, bizInfo }) => {
  const [lead, setLead] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    // In production, this would POST to your backend / email service
    // For now, log it and show confirmation
    console.log("LEAD CAPTURED:", { ...lead, restaurant: bizInfo.name, city: bizInfo.city, date: new Date().toISOString() });
    setSubmitted(true);
  };

  const overlay = {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
    backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 1000, padding: 20,
  };
  const modal = {
    background: "rgba(26, 26, 46, 0.95)", borderRadius: 24, padding: 36,
    maxWidth: 440, width: "100%",
    border: "1px solid rgba(139, 92, 246, 0.25)",
    boxShadow: "0 24px 64px rgba(0,0,0,0.5), 0 0 60px rgba(139, 92, 246, 0.1)",
  };
  const inputStyle = {
    width: "100%", padding: "14px 18px", borderRadius: 14,
    border: "1px solid rgba(139, 92, 246, 0.15)",
    background: "rgba(10, 10, 26, 0.6)", color: "#e2e8f0", fontSize: 16, outline: "none",
    marginBottom: 14, boxSizing: "border-box",
  };

  if (submitted) {
    return (
      <div style={overlay} onClick={onClose}>
        <div style={modal} onClick={(e) => e.stopPropagation()}>
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%", margin: "0 auto 20px",
              background: "linear-gradient(135deg, #10b981, #059669)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 36, boxShadow: "0 0 30px rgba(16, 185, 129, 0.3)",
            }}>✓</div>
            <h3 style={{ color: "#fff", margin: "0 0 8px", fontSize: 24, fontWeight: 800 }}>
              You're All Set!
            </h3>
            <p style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.6, margin: "0 0 24px" }}>
              We'll reach out within 24 hours to discuss how we can fix the issues
              found in <strong style={{ color: "#c4b5fd" }}>{bizInfo.name}</strong>'s audit.
            </p>
            <button
              onClick={onClose}
              style={{
                padding: "12px 32px", borderRadius: 14, border: "none", cursor: "pointer",
                background: "rgba(139, 92, 246, 0.15)", color: "#c4b5fd",
                fontWeight: 700, fontSize: 15,
              }}
            >
              Back to Report
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={(e) => e.stopPropagation()}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20,
        }}>
          <div>
            <h3 style={{ color: "#fff", margin: "0 0 4px", fontSize: 22, fontWeight: 800 }}>
              Book a Free Consultation
            </h3>
            <p style={{ color: "#94a3b8", margin: 0, fontSize: 14 }}>
              We'll review your audit and build a fix plan.
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none", border: "none", color: "#64748b", cursor: "pointer",
              fontSize: 24, padding: "0 4px", lineHeight: 1,
            }}
          >×</button>
        </div>

        <label style={{ fontSize: 12, color: "#c4b5fd", marginBottom: 4, display: "block", fontWeight: 700, letterSpacing: "0.5px" }}>
          YOUR NAME *
        </label>
        <input
          style={inputStyle}
          placeholder="Full name"
          value={lead.name}
          onChange={(e) => setLead({ ...lead, name: e.target.value })}
        />

        <label style={{ fontSize: 12, color: "#c4b5fd", marginBottom: 4, display: "block", fontWeight: 700, letterSpacing: "0.5px" }}>
          EMAIL *
        </label>
        <input
          style={inputStyle}
          placeholder="you@email.com"
          type="email"
          value={lead.email}
          onChange={(e) => setLead({ ...lead, email: e.target.value })}
        />

        <label style={{ fontSize: 12, color: "#c4b5fd", marginBottom: 4, display: "block", fontWeight: 700, letterSpacing: "0.5px" }}>
          PHONE (OPTIONAL)
        </label>
        <input
          style={inputStyle}
          placeholder="(555) 123-4567"
          type="tel"
          value={lead.phone}
          onChange={(e) => setLead({ ...lead, phone: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          disabled={!lead.name || !lead.email}
          style={{
            width: "100%", padding: "14px", borderRadius: 14, border: "none", cursor: "pointer",
            background: lead.name && lead.email
              ? "linear-gradient(135deg, #8b5cf6, #6366f1)"
              : "#334155",
            color: lead.name && lead.email ? "#fff" : "#64748b",
            fontWeight: 700, fontSize: 16, marginTop: 4,
            boxShadow: lead.name && lead.email ? "0 4px 20px rgba(139, 92, 246, 0.4)" : "none",
            transition: "all 0.3s",
          }}
        >
          Request Consultation →
        </button>
        <p style={{ textAlign: "center", color: "#475569", fontSize: 12, marginTop: 12, marginBottom: 0 }}>
          No spam. We'll only contact you about your audit.
        </p>
      </div>
    </div>
  );
};

// ── PDF EXPORT ──
const generatePDFData = (bizInfo, answers, sections, calcSectionScore, calcTotalScore, failedItems, getGrade) => {
  const total = calcTotalScore();
  const grade = getGrade(total);
  const failures = failedItems().slice(0, 5);
  const date = new Date().toLocaleDateString("en-CA");

  // Build a text-based report that we render as a downloadable HTML-to-print
  const sectionScores = sections.map(s => ({
    title: s.title,
    icon: s.icon,
    score: calcSectionScore(s),
    passed: s.questions.filter(q => answers[q.id] === "yes").length,
    total: s.questions.length,
    failed: s.questions.filter(q => answers[q.id] !== "yes").map(q => q.text),
  }));

  return { bizInfo, total, grade, date, sectionScores, failures };
};

const PDFReport = ({ data, onClose }) => {
  const { bizInfo, total, grade, date, sectionScores, failures } = data;
  const scoreColor = getScoreColor(total);

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`<!DOCTYPE html><html><head><title>DineScore Audit - ${bizInfo.name}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', -apple-system, sans-serif; color: #1a1a2e; padding: 48px; max-width: 800px; margin: 0 auto; }
  .header { text-align: center; margin-bottom: 40px; padding-bottom: 24px; border-bottom: 3px solid #8b5cf6; }
  .header h1 { font-size: 32px; font-weight: 900; color: #1a1a2e; margin-bottom: 4px; }
  .header .brand { font-size: 14px; color: #8b5cf6; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 8px; }
  .header .meta { color: #64748b; font-size: 14px; }
  .score-box { text-align: center; padding: 32px; background: #f8f7ff; border-radius: 16px; margin-bottom: 32px; border: 2px solid #8b5cf620; }
  .score-number { font-size: 72px; font-weight: 900; color: ${scoreColor}; }
  .score-grade { display: inline-block; padding: 4px 20px; background: ${scoreColor}; color: white; border-radius: 99px; font-weight: 800; font-size: 18px; margin-top: 8px; }
  .score-msg { color: #64748b; font-size: 15px; margin-top: 12px; line-height: 1.5; }
  .section { margin-bottom: 20px; }
  .section-header { display: flex; justify-content: space-between; margin-bottom: 8px; font-weight: 700; font-size: 15px; }
  .section-bar { height: 12px; background: #e2e8f0; border-radius: 99px; overflow: hidden; }
  .section-fill { height: 100%; border-radius: 99px; }
  .section-details { margin-top: 6px; padding-left: 4px; }
  .section-details li { font-size: 13px; color: #ef4444; margin-bottom: 3px; list-style: none; }
  .section-details li::before { content: "✗ "; }
  h2 { font-size: 20px; font-weight: 800; margin-bottom: 20px; color: #1a1a2e; }
  .fix-item { display: flex; gap: 12px; padding: 12px 16px; border-radius: 12px; background: #fef2f2; margin-bottom: 8px; align-items: flex-start; }
  .fix-num { width: 28px; height: 28px; border-radius: 8px; background: #8b5cf6; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px; flex-shrink: 0; }
  .fix-text { font-weight: 600; font-size: 14px; color: #1a1a2e; }
  .fix-meta { font-size: 12px; color: #64748b; margin-top: 2px; }
  .impact-box { padding: 24px; background: #f8f7ff; border-radius: 16px; border-left: 4px solid #8b5cf6; margin: 32px 0; }
  .impact-box h3 { color: #8b5cf6; font-size: 18px; margin-bottom: 8px; }
  .impact-box p { font-size: 14px; color: #475569; line-height: 1.6; }
  .footer { text-align: center; margin-top: 48px; padding-top: 24px; border-top: 1px solid #e2e8f0; color: #94a3b8; font-size: 12px; }
  @media print { body { padding: 24px; } }
</style></head><body>
  <div class="header">
    <div class="brand">DineScore Digital Audit Report</div>
    <h1>${bizInfo.name}</h1>
    <div class="meta">${bizInfo.city} &bull; ${date}${bizInfo.owner ? ` &bull; Prepared for ${bizInfo.owner}` : ""}</div>
  </div>

  <div class="score-box">
    <div class="score-number">${total}</div>
    <div>/100</div>
    <div><span class="score-grade">Grade: ${grade}</span></div>
    <div class="score-msg">${getGradeMessage(total)}</div>
  </div>

  <h2>Score Breakdown</h2>
  ${sectionScores.map(s => `
    <div class="section">
      <div class="section-header">
        <span>${s.icon} ${s.title}</span>
        <span style="color: ${getScoreColor(s.score)}">${s.score}% (${s.passed}/${s.total})</span>
      </div>
      <div class="section-bar">
        <div class="section-fill" style="width: ${s.score}%; background: ${getScoreColor(s.score)};"></div>
      </div>
      ${s.failed.length > 0 ? `<ul class="section-details">${s.failed.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}
    </div>
  `).join("")}

  ${failures.length > 0 ? `
    <h2 style="margin-top: 32px;">Top ${failures.length} Priority Fixes</h2>
    <p style="color: #64748b; font-size: 14px; margin: -12px 0 16px;">Ranked by impact on customer acquisition</p>
    ${failures.map((f, i) => `
      <div class="fix-item">
        <div class="fix-num">${i + 1}</div>
        <div>
          <div class="fix-text">${f.text}</div>
          <div class="fix-meta">${f.section} &bull; Impact: ${f.weight >= 9 ? "Critical" : f.weight >= 7 ? "High" : "Medium"}</div>
        </div>
      </div>
    `).join("")}
  ` : ""}

  <div class="impact-box">
    <h3>Estimated Revenue Impact</h3>
    <p>Restaurants scoring below 60% on digital presence typically miss 15-35% of potential new customers
    who search online before choosing where to eat. ${failures.length} issues were found across
    ${sectionScores.filter(s => s.score < 100).length} categories. Fixing the top 5 alone could meaningfully
    increase monthly walk-ins and online orders.</p>
  </div>

  <div class="footer">
    <strong>Powered by DineScore</strong> &bull; &copy; ${new Date().getFullYear()}<br/>
    Want these issues fixed? Contact us for a free consultation.
  </div>
</body></html>`);
    printWindow.document.close();
    setTimeout(() => { printWindow.print(); }, 500);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
      backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, padding: 20,
    }} onClick={onClose}>
      <div style={{
        background: "rgba(26, 26, 46, 0.95)", borderRadius: 24, padding: 36,
        maxWidth: 440, width: "100%", textAlign: "center",
        border: "1px solid rgba(139, 92, 246, 0.25)",
        boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
      }} onClick={(e) => e.stopPropagation()}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%", margin: "0 auto 20px",
          background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 32, boxShadow: "0 0 30px rgba(139, 92, 246, 0.3)",
        }}>📄</div>
        <h3 style={{ color: "#fff", margin: "0 0 8px", fontSize: 22, fontWeight: 800 }}>
          Export PDF Report
        </h3>
        <p style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.6, margin: "0 0 24px" }}>
          A professional audit report for <strong style={{ color: "#c4b5fd" }}>{bizInfo.name}</strong> will
          open in a new tab. Use your browser's print/save as PDF.
        </p>
        <button
          onClick={handlePrint}
          style={{
            width: "100%", padding: "14px", borderRadius: 14, border: "none", cursor: "pointer",
            background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
            color: "#fff", fontWeight: 700, fontSize: 16,
            boxShadow: "0 4px 20px rgba(139, 92, 246, 0.4)",
          }}
        >
          Generate & Print PDF →
        </button>
        <button
          onClick={onClose}
          style={{
            width: "100%", padding: "12px", borderRadius: 14, border: "none", cursor: "pointer",
            background: "transparent", color: "#64748b", fontWeight: 600, fontSize: 14, marginTop: 8,
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

// ── BRAND ──
const BRAND = { name: "DineScore", tagline: "Free Digital Audit for Restaurants" };
const ACCENT = "#8b5cf6";
const ACCENT2 = "#06b6d4";
const BG_DARK = "#0a0a1a";
const BG_CARD = "rgba(26, 26, 46, 0.7)";
const BG_GLASS = "rgba(139, 92, 246, 0.06)";
const BORDER = "rgba(139, 92, 246, 0.15)";

export default function App() {
  const [step, setStep] = useState("intro");
  const [bizInfo, setBizInfo] = useState({ name: "", city: "", owner: "" });
  const [answers, setAnswers] = useState({});
  const [currentSection, setCurrentSection] = useState(0);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showPDFModal, setShowPDFModal] = useState(false);

  const toggle = (id) => setAnswers((a) => ({ ...a, [id]: a[id] === "yes" ? "no" : a[id] === "no" ? "" : "yes" }));
  const setNo = (id) => setAnswers((a) => ({ ...a, [id]: a[id] === "no" ? "" : "no" }));

  const calcSectionScore = (section) => {
    const qs = section.questions;
    const maxWeight = _.sumBy(qs, "weight");
    const earned = _.sumBy(qs, (q) => (answers[q.id] === "yes" ? q.weight : 0));
    return Math.round((earned / maxWeight) * 100);
  };

  const calcTotalScore = () => {
    const allQs = AUDIT_SECTIONS.flatMap((s) => s.questions);
    const maxWeight = _.sumBy(allQs, "weight");
    const earned = _.sumBy(allQs, (q) => (answers[q.id] === "yes" ? q.weight : 0));
    return Math.round((earned / maxWeight) * 100);
  };

  const failedItems = () =>
    AUDIT_SECTIONS.flatMap((s) =>
      s.questions.filter((q) => answers[q.id] !== "yes").map((q) => ({ ...q, section: s.title, icon: s.icon, gradient: s.gradient }))
    ).sort((a, b) => b.weight - a.weight);

  const totalAnswered = Object.values(answers).filter((v) => v === "yes" || v === "no").length;
  const totalQuestions = AUDIT_SECTIONS.flatMap((s) => s.questions).length;

  // ── STYLES ──
  const page = {
    minHeight: "100vh",
    background: BG_DARK,
    backgroundImage: `
      radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.15), transparent),
      radial-gradient(ellipse 60% 40% at 80% 50%, rgba(6, 182, 212, 0.08), transparent)
    `,
    color: "#e2e8f0",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  };
  const container = { maxWidth: 740, margin: "0 auto", padding: "40px 20px" };
  const card = {
    background: BG_CARD,
    backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
    borderRadius: 20, padding: 32, marginBottom: 24,
    border: `1px solid ${BORDER}`,
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
  };
  const btn = (primary = true, disabled = false) => ({
    padding: "14px 36px", borderRadius: 14, border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: 700, fontSize: 16,
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    background: primary
      ? disabled ? "#334155" : `linear-gradient(135deg, ${ACCENT}, #6366f1)`
      : "rgba(139, 92, 246, 0.1)",
    color: primary ? (disabled ? "#64748b" : "#fff") : "#c4b5fd",
    boxShadow: primary && !disabled ? `0 4px 20px ${ACCENT}40` : "none",
    letterSpacing: "0.3px",
  });
  const inputStyle = {
    width: "100%", padding: "14px 18px", borderRadius: 14,
    border: `1px solid ${BORDER}`,
    background: "rgba(10, 10, 26, 0.6)", color: "#e2e8f0", fontSize: 16, outline: "none",
    marginBottom: 16, boxSizing: "border-box",
    transition: "border-color 0.3s, box-shadow 0.3s",
  };

  // ── INTRO ──
  if (step === "intro") {
    return (
      <div style={page}>
        <div style={{ ...container, textAlign: "center", paddingTop: 72 }}>
          <div style={{
            width: 100, height: 100, borderRadius: "50%", margin: "0 auto 24px",
            background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 48, boxShadow: `0 0 60px ${ACCENT}50, 0 0 120px ${ACCENT}20`,
          }}>
            🍽️
          </div>
          <h1 style={{
            fontSize: 52, fontWeight: 900, margin: "0 0 8px", letterSpacing: "-1.5px",
            background: `linear-gradient(135deg, #fff, ${ACCENT2})`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            {BRAND.name}
          </h1>
          <p style={{
            fontSize: 19, color: "#94a3b8", maxWidth: 520, margin: "0 auto 48px", lineHeight: 1.6,
          }}>
            Find out what's costing your restaurant customers online — in 5 minutes flat.
          </p>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12,
            maxWidth: 560, margin: "0 auto 40px",
          }}>
            {AUDIT_SECTIONS.map((s) => (
              <div key={s.id} style={{
                ...card, padding: "16px 12px", marginBottom: 0, textAlign: "center",
                borderColor: "transparent", background: BG_GLASS,
              }}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#c4b5fd", lineHeight: 1.3 }}>
                  {s.title}
                </div>
              </div>
            ))}
          </div>
          <button style={btn()} onClick={() => setStep("info")}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 8px 30px ${ACCENT}60`; }}
            onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = `0 4px 20px ${ACCENT}40`; }}
          >
            Start Free Audit →
          </button>
          <p style={{ fontSize: 13, color: "#64748b", marginTop: 20, letterSpacing: "0.5px" }}>
            5 minutes • No sign-up • 100% free
          </p>
        </div>
      </div>
    );
  }

  // ── BUSINESS INFO ──
  if (step === "info") {
    return (
      <div style={page}>
        <div style={container}>
          <button onClick={() => setStep("intro")}
            style={{ background: "none", border: "none", color: "#8b5cf6", cursor: "pointer", marginBottom: 24, fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}
          >← Back</button>
          <div style={card}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: `linear-gradient(135deg, ${ACCENT}, #6366f1)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, marginBottom: 20, boxShadow: `0 4px 16px ${ACCENT}30`,
            }}>🏪</div>
            <h2 style={{ margin: "0 0 4px", color: "#fff", fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px" }}>
              Restaurant Details
            </h2>
            <p style={{ color: "#94a3b8", margin: "0 0 28px", fontSize: 15, lineHeight: 1.5 }}>
              We'll use this to personalize your audit report.
            </p>
            <label style={{ fontSize: 13, color: "#c4b5fd", marginBottom: 6, display: "block", fontWeight: 600, letterSpacing: "0.5px" }}>RESTAURANT NAME *</label>
            <input style={inputStyle} placeholder="e.g. Pho Saigon" value={bizInfo.name}
              onChange={(e) => setBizInfo({ ...bizInfo, name: e.target.value })}
              onFocus={(e) => { e.target.style.borderColor = ACCENT; e.target.style.boxShadow = `0 0 0 3px ${ACCENT}20`; }}
              onBlur={(e) => { e.target.style.borderColor = BORDER; e.target.style.boxShadow = "none"; }}
            />
            <label style={{ fontSize: 13, color: "#c4b5fd", marginBottom: 6, display: "block", fontWeight: 600, letterSpacing: "0.5px" }}>CITY *</label>
            <input style={inputStyle} placeholder="e.g. Vancouver, BC" value={bizInfo.city}
              onChange={(e) => setBizInfo({ ...bizInfo, city: e.target.value })}
              onFocus={(e) => { e.target.style.borderColor = ACCENT; e.target.style.boxShadow = `0 0 0 3px ${ACCENT}20`; }}
              onBlur={(e) => { e.target.style.borderColor = BORDER; e.target.style.boxShadow = "none"; }}
            />
            <label style={{ fontSize: 13, color: "#c4b5fd", marginBottom: 6, display: "block", fontWeight: 600, letterSpacing: "0.5px" }}>OWNER / MANAGER NAME</label>
            <input style={inputStyle} placeholder="e.g. David Nguyen" value={bizInfo.owner}
              onChange={(e) => setBizInfo({ ...bizInfo, owner: e.target.value })}
              onFocus={(e) => { e.target.style.borderColor = ACCENT; e.target.style.boxShadow = `0 0 0 3px ${ACCENT}20`; }}
              onBlur={(e) => { e.target.style.borderColor = BORDER; e.target.style.boxShadow = "none"; }}
            />
            <div style={{ marginTop: 8 }}>
              <button style={btn(true, !bizInfo.name || !bizInfo.city)} disabled={!bizInfo.name || !bizInfo.city}
                onClick={() => { setCurrentSection(0); setStep("audit"); }}
              >Begin Audit →</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── AUDIT ──
  if (step === "audit") {
    const section = AUDIT_SECTIONS[currentSection];
    const progressPct = (totalAnswered / totalQuestions) * 100;
    return (
      <div style={page}>
        <div style={container}>
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#94a3b8", marginBottom: 8, fontWeight: 600 }}>
              <span>Section {currentSection + 1} of {AUDIT_SECTIONS.length}</span>
              <span style={{ color: "#c4b5fd" }}>{totalAnswered} / {totalQuestions} checked</span>
            </div>
            <div style={{ height: 6, background: "#1a1a2e", borderRadius: 99, overflow: "hidden" }}>
              <div style={{
                height: "100%", background: `linear-gradient(90deg, ${ACCENT}, ${ACCENT2})`,
                borderRadius: 99, width: `${progressPct}%`,
                transition: "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                boxShadow: `0 0 12px ${ACCENT}40`,
              }} />
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
            {AUDIT_SECTIONS.map((s, i) => {
              const done = s.questions.every((q) => answers[q.id] === "yes" || answers[q.id] === "no");
              const active = i === currentSection;
              return (
                <button key={s.id} onClick={() => setCurrentSection(i)}
                  style={{
                    padding: "8px 16px", borderRadius: 12,
                    border: `1.5px solid ${active ? ACCENT : done ? "#10b981" : "rgba(139, 92, 246, 0.15)"}`,
                    background: active ? `${ACCENT}18` : done ? "rgba(16, 185, 129, 0.08)" : "transparent",
                    color: active ? "#c4b5fd" : done ? "#34d399" : "#64748b",
                    cursor: "pointer", fontSize: 13, fontWeight: 700, transition: "all 0.2s",
                  }}
                >{s.icon} {s.title}</button>
              );
            })}
          </div>

          <div style={card}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, background: section.gradient,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}>{section.icon}</div>
              <h2 style={{ margin: 0, color: "#fff", fontSize: 22, fontWeight: 800, letterSpacing: "-0.3px" }}>{section.title}</h2>
            </div>
            <p style={{ color: "#94a3b8", margin: "0 0 28px", fontSize: 14, paddingLeft: 58 }}>
              Rate each item for <strong style={{ color: "#c4b5fd" }}>{bizInfo.name}</strong>
            </p>

            {section.questions.map((q) => {
              const val = answers[q.id];
              return (
                <div key={q.id} style={{
                  display: "flex", alignItems: "center", gap: 14, padding: "14px 18px",
                  borderRadius: 14, marginBottom: 10,
                  background: val === "yes" ? "rgba(16, 185, 129, 0.08)" : val === "no" ? "rgba(239, 68, 68, 0.08)" : "rgba(10, 10, 26, 0.5)",
                  border: `1px solid ${val === "yes" ? "rgba(16, 185, 129, 0.25)" : val === "no" ? "rgba(239, 68, 68, 0.25)" : "rgba(139, 92, 246, 0.08)"}`,
                  transition: "all 0.2s",
                }}>
                  <div style={{ flex: 1, fontSize: 15, color: "#e2e8f0", lineHeight: 1.4 }}>{q.text}</div>
                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    <button onClick={() => toggle(q.id)} style={{
                      padding: "8px 18px", borderRadius: 10, border: "none", cursor: "pointer",
                      background: val === "yes" ? "linear-gradient(135deg, #10b981, #059669)" : "rgba(139, 92, 246, 0.1)",
                      color: val === "yes" ? "#fff" : "#94a3b8", fontWeight: 700, fontSize: 13,
                      boxShadow: val === "yes" ? "0 2px 8px rgba(16, 185, 129, 0.3)" : "none", transition: "all 0.2s",
                    }}>✓ Yes</button>
                    <button onClick={() => setNo(q.id)} style={{
                      padding: "8px 18px", borderRadius: 10, border: "none", cursor: "pointer",
                      background: val === "no" ? "linear-gradient(135deg, #ef4444, #dc2626)" : "rgba(139, 92, 246, 0.1)",
                      color: val === "no" ? "#fff" : "#94a3b8", fontWeight: 700, fontSize: 13,
                      boxShadow: val === "no" ? "0 2px 8px rgba(239, 68, 68, 0.3)" : "none", transition: "all 0.2s",
                    }}>✗ No</button>
                  </div>
                </div>
              );
            })}

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28 }}>
              <button style={btn(false)} disabled={currentSection === 0} onClick={() => setCurrentSection((c) => c - 1)}>← Previous</button>
              {currentSection < AUDIT_SECTIONS.length - 1 ? (
                <button style={btn()} onClick={() => setCurrentSection((c) => c + 1)}>Next Section →</button>
              ) : (
                <button style={btn(true, totalAnswered < totalQuestions)} disabled={totalAnswered < totalQuestions}
                  onClick={() => setStep("results")}
                >See Results →</button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── RESULTS ──
  if (step === "results") {
    const total = calcTotalScore();
    const grade = getGrade(total);
    const failures = failedItems();
    const topFixes = failures.slice(0, 5);

    const pdfData = generatePDFData(bizInfo, answers, AUDIT_SECTIONS, calcSectionScore, calcTotalScore, failedItems, getGrade);

    return (
      <div style={page}>
        {showLeadModal && <LeadModal onClose={() => setShowLeadModal(false)} bizInfo={bizInfo} />}
        {showPDFModal && <PDFReport data={pdfData} onClose={() => setShowPDFModal(false)} />}

        <div style={container}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 12 }}>
            <div style={{
              display: "inline-block", padding: "6px 20px", borderRadius: 99,
              background: "rgba(139, 92, 246, 0.1)", border: `1px solid ${BORDER}`,
              fontSize: 13, color: "#c4b5fd", fontWeight: 600, marginBottom: 12, letterSpacing: "0.5px",
            }}>DIGITAL AUDIT REPORT</div>
            <h1 style={{
              margin: "0 0 4px", fontSize: 32, fontWeight: 900, letterSpacing: "-1px",
              background: "linear-gradient(135deg, #fff, #c4b5fd)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>{bizInfo.name}</h1>
            <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>{bizInfo.city} • {new Date().toLocaleDateString("en-CA")}</p>
          </div>

          {/* PDF Export Button */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
            <button onClick={() => setShowPDFModal(true)} style={{
              padding: "8px 20px", borderRadius: 10, border: `1px solid ${BORDER}`,
              background: BG_GLASS, color: "#c4b5fd", cursor: "pointer",
              fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6,
              transition: "all 0.2s",
            }}
              onMouseEnter={(e) => { e.target.style.background = "rgba(139, 92, 246, 0.15)"; }}
              onMouseLeave={(e) => { e.target.style.background = BG_GLASS; }}
            >📄 Export PDF</button>
          </div>

          {/* Score Card */}
          <div style={{
            ...card, textAlign: "center",
            background: `linear-gradient(180deg, rgba(139, 92, 246, 0.08), ${BG_CARD})`,
          }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <ScoreRing pct={total} />
            </div>
            <div style={{
              display: "inline-block", padding: "6px 24px", borderRadius: 99,
              background: getScoreGradient(total),
              fontWeight: 800, fontSize: 20, marginBottom: 16, color: "#fff",
              boxShadow: `0 4px 16px ${getScoreColor(total)}40`, letterSpacing: "0.5px",
            }}>Grade: {grade}</div>
            <p style={{
              color: "#94a3b8", fontSize: 16, margin: 0,
              maxWidth: 500, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6,
            }}>{getGradeMessage(total)}</p>
          </div>

          {/* Section Breakdown */}
          <div style={card}>
            <h3 style={{ margin: "0 0 24px", color: "#fff", fontSize: 20, fontWeight: 800 }}>Score Breakdown</h3>
            {AUDIT_SECTIONS.map((s) => (
              <SectionBar key={s.id} title={s.title} icon={s.icon} pct={calcSectionScore(s)} gradient={s.gradient} />
            ))}
          </div>

          {/* Top Fixes */}
          {topFixes.length > 0 && (
            <div style={card}>
              <h3 style={{ margin: "0 0 4px", color: "#fff", fontSize: 20, fontWeight: 800 }}>
                Top {topFixes.length} Priority Fixes
              </h3>
              <p style={{ color: "#94a3b8", fontSize: 14, margin: "0 0 24px" }}>Ranked by impact on customer acquisition</p>
              {topFixes.map((item, i) => (
                <div key={item.id} style={{
                  display: "flex", gap: 14, padding: "16px 18px", borderRadius: 16,
                  background: "rgba(10, 10, 26, 0.6)", marginBottom: 10, alignItems: "flex-start",
                  border: "1px solid rgba(139, 92, 246, 0.1)",
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                    background: item.gradient, color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 800, fontSize: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                  }}>{i + 1}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#fff", fontSize: 15, lineHeight: 1.4 }}>{item.text}</div>
                    <div style={{ color: "#64748b", fontSize: 13, marginTop: 4, fontWeight: 500 }}>
                      {item.icon} {item.section} • Impact: {
                        item.weight >= 9
                          ? <span style={{ color: "#ef4444", fontWeight: 700 }}>Critical</span>
                          : item.weight >= 7
                          ? <span style={{ color: "#f59e0b", fontWeight: 700 }}>High</span>
                          : <span style={{ color: "#10b981", fontWeight: 700 }}>Medium</span>
                      }
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Revenue Impact */}
          <div style={{
            ...card,
            background: `linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.08))`,
            border: `1px solid rgba(139, 92, 246, 0.25)`,
          }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 20, fontWeight: 800 }}>
              <span style={{
                background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>Estimated Revenue Impact</span>
            </h3>
            <p style={{ color: "#e2e8f0", fontSize: 16, margin: "0 0 12px", lineHeight: 1.6 }}>
              Restaurants scoring below 60% on digital presence typically miss{" "}
              <strong style={{
                background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>15-35% of potential new customers</strong> who search online before choosing where to eat.
            </p>
            <p style={{ color: "#94a3b8", fontSize: 14, margin: 0, lineHeight: 1.5 }}>
              {failures.length} issues found across {AUDIT_SECTIONS.filter((s) => calcSectionScore(s) < 100).length} categories.
              Fixing the top 5 alone could meaningfully increase monthly walk-ins and online orders.
            </p>
          </div>

          {/* CTA */}
          <div style={{
            ...card, textAlign: "center",
            background: `linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(99, 102, 241, 0.1))`,
            border: `2px solid ${ACCENT}50`, boxShadow: `0 0 40px ${ACCENT}15`,
          }}>
            <h3 style={{ margin: "0 0 8px", fontSize: 26, fontWeight: 900, letterSpacing: "-0.5px", color: "#fff" }}>
              Want These Issues Fixed?
            </h3>
            <p style={{ color: "#94a3b8", margin: "0 0 24px", fontSize: 16, lineHeight: 1.6, maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
              We'll optimize your entire digital presence — Google profile, website, ordering,
              reviews, and social — so you stop losing customers.
            </p>
            <button
              onClick={() => setShowLeadModal(true)}
              style={{ ...btn(), fontSize: 18, padding: "16px 48px", borderRadius: 16 }}
              onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 8px 30px ${ACCENT}60`; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = `0 4px 20px ${ACCENT}40`; }}
            >
              Get a Free Consultation →
            </button>
            <p style={{ color: "#64748b", fontSize: 13, marginTop: 16, marginBottom: 0 }}>
              No commitment • Results in 2 weeks
            </p>
          </div>

          {/* Restart */}
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button style={btn(false)}
              onClick={() => { setStep("intro"); setAnswers({}); setBizInfo({ name: "", city: "", owner: "" }); }}
            >Audit Another Restaurant</button>
          </div>

          <p style={{ textAlign: "center", color: "#334155", fontSize: 12, marginTop: 40, letterSpacing: "1px" }}>
            POWERED BY {BRAND.name.toUpperCase()} • © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    );
  }

  return null;
}
