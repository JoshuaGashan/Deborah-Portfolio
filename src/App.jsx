import { useState, useEffect, useRef } from "react";

/* ══════════════════════════════════════════════════════════════
   EXACT REACT PORT OF: Deborah Jebasuhirtha | Nursing Officer
   Source: index.html (uploaded)
══════════════════════════════════════════════════════════════ */

/* ── SVG ICONS (replacing lucide) ─────────────────────────── */
const Icon = {
  Sun: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  ),
  Moon: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  ),
  Mail: ({ size = 20 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  LinkedIn: ({ size = 20 }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  MapPin: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="40" height="40">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Languages: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="40" height="40">
      <path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>
    </svg>
  ),
  History: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>
    </svg>
  ),
  Activity: ({ size = 32 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),
  Heart: ({ size = 32 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  ),
  HeartPulse: ({ size = 24 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>
    </svg>
  ),
  BookOpen: ({ size = 32 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  ),
  ChevronRight: ({ size = 20 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  ),
  Cpu: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/>
      <line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/>
      <line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>
      <line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/>
      <line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>
    </svg>
  ),
  ClipboardCheck: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>
    </svg>
  ),
  Stethoscope: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>
    </svg>
  ),
  Mic: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  ),
  BarChart: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
    </svg>
  ),
  ActivitySmall: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),
  Users: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  HeartHandshake: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
      <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08v0c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/>
      <path d="m18 15-2-2"/><path d="m15 18-2-2"/>
    </svg>
  ),
  Award: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
    </svg>
  ),
  Check: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Send: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="96" height="96">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  ),
  ArrowUpRight: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
    </svg>
  ),
  User: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="128" height="128">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  GraduationCap: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  ),
  Calculator: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/>
      <line x1="16" y1="14" x2="16" y2="18"/><line x1="8" y1="14" x2="8" y2="14"/><line x1="12" y1="14" x2="12" y2="14"/><line x1="8" y1="18" x2="8" y2="18"/><line x1="12" y1="18" x2="12" y2="18"/>
    </svg>
  ),
  Menu: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  ),
  Monitor: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  LayoutGrid: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  Zap: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Wind: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>,
  Droplet: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>,
  Flame: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>,
  Gauge: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>,
  Syringe: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/></svg>,
  TestTube: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5V2"/><path d="M8.5 2h7"/><path d="M14.5 16h-5"/></svg>,
  CloudFog: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 17H7"/><path d="M17 21H9"/></svg>,
  WhatsApp: ({ size = 24 }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.446 4.432-9.877 9.881-9.877 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.979c-.002 5.447-4.434 9.879-9.884 9.879m8.377-18.262A11.845 11.845 0 0012.046 0C5.412 0 .011 5.4.008 12.036c0 2.12.553 4.189 1.605 6.007L0 24l6.12-1.605a11.815 11.815 0 005.92 1.576h.005c6.632 0 12.033-5.4 12.036-12.038A11.84 11.84 0 0020.43 3.523z"/>
    </svg>
  ),
  WhatsAppSmall: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.446 4.432-9.877 9.881-9.877 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.979c-.002 5.447-4.434 9.879-9.884 9.879m8.377-18.262A11.845 11.845 0 0012.046 0C5.412 0 .011 5.4.008 12.036c0 2.12.553 4.189 1.605 6.007L0 24l6.12-1.605a11.815 11.815 0 005.92 1.576h.005c6.632 0 12.033-5.4 12.036-12.038A11.84 11.84 0 0020.43 3.523z"/>
    </svg>
  ),
};

/* ── MACHINES DATA ─────────────────────────────────────────── */
const MACHINES = [
  [<Icon.Monitor />,       "Cardiac Monitor"],
  [<Icon.LayoutGrid />,    "Multi Parameter Monitor"],
  [<Icon.Zap />,           "Defibrillator Monitor"],
  [<Icon.Wind />,          "Ventilator"],
  [<Icon.Droplet />,       "Suction Machine"],
  [<Icon.Heart size={16}/>, "IABP Machine"],
  [<Icon.Flame />,         "Autoclave Machine"],
  [<Icon.Gauge />,         "Sphygmomanometer"],
  [<Icon.Syringe />,       "Infusion Pump"],
  [<Icon.TestTube />,      "Syringe Pump"],
  [<Icon.CloudFog />,      "Nebulizer Machine"],
  [<Icon.ActivitySmall />, "Glucometer"],
];

const CLINICAL = [
  "Cardiothoracic ICU Experience","Critical Thinking & Decision Making",
  "Wound Dressing & Post-op Care","Health Promotion & Patient Education",
  "Vital Signs Monitoring & Clinical Assessment","Cardiac Life Support Certification",
  "Intravenous Therapy Administration","Medical Documentation & Quality Improvement",
  "Surgical Assistance & Discharge Planning",
];

/* ── SCROLL REVEAL ─────────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  return [ref, visible];
}
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, v] = useReveal();
  return (
    <div ref={ref} className={className} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(20px)", transition: `opacity .5s ease ${delay}s, transform .5s ease ${delay}s` }}>
      {children}
    </div>
  );
}

/* ── SKILL BAR ─────────────────────────────────────────────── */
function SkillBar({ label, levelLabel, pct, dark }) {
  const [ref, v] = useReveal();
  return (
    <div ref={ref} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.875rem", fontWeight: 500, color: dark ? "#cbd5e1" : "#1e293b" }}>{label}</span>
        <span style={{ fontSize: "0.875rem", color: "#3b82f6" }}>{levelLabel}</span>
      </div>
      <div style={{ width: "100%", height: 6, borderRadius: 9999, background: dark ? "#334155" : "#f1f5f9", overflow: "hidden" }}>
        <div style={{ height: "100%", width: v ? `${pct}%` : "0%", background: "#2563eb", borderRadius: 9999, transition: "width 1s ease" }} />
      </div>
    </div>
  );
}

/* ── TYPEWRITER BUBBLE ─────────────────────────────────────── */
const TW_LINES = [
  { text: "Hello! I'm Deborah 👋",       color: null },
  { text: "Nursing Officer 🩺",           color: "pink" },
  { text: "Welcome to my Portfolio ✨",   color: "blue" },
];
const TYPE_SPEED  = 55;   // ms per char while typing
const ERASE_SPEED = 28;   // ms per char while erasing
const HOLD_MS     = 1200; // pause after fully typed
const GAP_MS      = 380;  // pause between lines (empty)

function TypewriterBubble({ dark }) {
  const [lineIdx,    setLineIdx]    = useState(0);
  const [displayed,  setDisplayed]  = useState("");
  const [phase,      setPhase]      = useState("typing"); // typing | holding | erasing | gap

  const curLine = TW_LINES[lineIdx].text;

  useEffect(() => {
    let t;
    if (phase === "typing") {
      if (displayed.length < curLine.length) {
        t = setTimeout(() => setDisplayed(curLine.slice(0, displayed.length + 1)), TYPE_SPEED);
      } else {
        t = setTimeout(() => setPhase("holding"), HOLD_MS);
      }
    } else if (phase === "holding") {
      setPhase("erasing");
    } else if (phase === "erasing") {
      if (displayed.length > 0) {
        t = setTimeout(() => setDisplayed(d => d.slice(0, -1)), ERASE_SPEED);
      } else {
        t = setTimeout(() => {
          setLineIdx(i => (i + 1) % TW_LINES.length);
          setPhase("gap");
        }, GAP_MS);
      }
    } else if (phase === "gap") {
      t = setTimeout(() => setPhase("typing"), GAP_MS);
    }
    return () => clearTimeout(t);
  }, [phase, displayed, curLine]);

  const lineColor = TW_LINES[lineIdx].color;
  const textColor = lineColor === "pink"
    ? (dark ? "#f472b6" : "#db2777")
    : lineColor === "blue"
    ? (dark ? "#60a5fa" : "#2563eb")
    : (dark ? "#e2e8f0" : "#1e3a8a");

  const showCursor = phase === "typing" || phase === "erasing";

  return (
    <div className="speech-bubble" style={{
      position: "relative",
      background: dark ? "rgba(15,23,42,0.72)" : "rgba(255,255,255,0.88)",
      backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
      border: `1.5px solid ${dark ? "rgba(96,165,250,0.4)" : "rgba(59,130,246,0.28)"}`,
      borderRadius: 22, padding: "14px 22px", marginBottom: 14,
      boxShadow: dark
        ? "0 6px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.07)"
        : "0 6px 24px rgba(59,130,246,0.14), inset 0 1px 0 rgba(255,255,255,0.9)",
      minWidth: 240, maxWidth: 270,
    }}>
      {/* glass sheen */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:1,
                    background: dark ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.95)",
                    borderRadius:"22px 22px 0 0" }} />

      {/* line indicator dots */}
      <div style={{ display:"flex", justifyContent:"center", gap:5, marginBottom:8 }}>
        {TW_LINES.map((_, i) => (
          <div key={i} style={{
            width: i === lineIdx ? 16 : 6, height: 6, borderRadius: 3,
            background: i === lineIdx
              ? (dark ? "#60a5fa" : "#2563eb")
              : (dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.12)"),
            transition: "all 0.3s ease",
          }}/>
        ))}
      </div>

      {/* text */}
      <p style={{
        fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: "0.87rem",
        color: textColor, margin: 0, lineHeight: 1.5, textAlign: "center",
        minHeight: "1.4em", letterSpacing: "0.01em",
        transition: "color 0.2s ease",
      }}>
        {displayed}
        {showCursor && (
          <span style={{
            display: "inline-block", width: 2, height: "0.88em",
            background: textColor, marginLeft: 2,
            verticalAlign: "text-bottom",
            animation: "cursorBlink 0.65s step-end infinite",
          }}/>
        )}
      </p>

      {/* bubble tail */}
      <div style={{ position:"absolute", bottom:-11, left:"50%", transform:"translateX(-50%)",
                    width:0, height:0, borderLeft:"11px solid transparent",
                    borderRight:"11px solid transparent",
                    borderTop:`11px solid ${dark ? "rgba(96,165,250,0.4)" : "rgba(59,130,246,0.28)"}` }} />
      <div style={{ position:"absolute", bottom:-9, left:"50%", transform:"translateX(-50%)",
                    width:0, height:0, borderLeft:"9px solid transparent",
                    borderRight:"9px solid transparent",
                    borderTop:`9px solid ${dark ? "rgba(15,23,42,0.72)" : "rgba(255,255,255,0.88)"}` }} />

      <style>{`@keyframes cursorBlink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </div>
  );
}

/* ── MAIN APP ──────────────────────────────────────────────── */
export default function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const D = dark;
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  /* colour tokens matching the HTML exactly */
  const bg       = D ? "#020617" : "#f8fafc";   // slate-950 / slate-50
  const bg2      = D ? "#020617" : "#ffffff";   // slate-950 / white
  const bg3      = D ? "#0f172a" : "#f1f5f9";   // slate-900 / slate-100
  const bg4      = D ? "#0f172a" : "#ffffff";   // slate-900 / white
  const bg5      = D ? "#1e293b" : "#f8fafc";   // slate-800 / slate-50
  const bgCard   = D ? "#0f172a" : "#ffffff";   // card bg
  const text1    = D ? "#f1f5f9" : "#0f172a";
  const text2    = D ? "#94a3b8" : "#64748b";
  const text3    = D ? "#cbd5e1" : "#1e293b";
  const border1  = D ? "#1e293b" : "#e2e8f0";
  const border2  = D ? "#334155" : "#f1f5f9";
  const navBg    = D ? "rgba(15,23,42,0.85)" : "rgba(255,255,255,0.85)";

  /* Heartbeat animation for contact section */
  const heartbeatStyle = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'Inter', sans-serif; }

    @keyframes pulse-green {
      0%   { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34,197,94,0.7); }
      70%  { transform: scale(1);    box-shadow: 0 0 0 6px rgba(34,197,94,0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34,197,94,0); }
    }
    @keyframes heartbeatLine {
      0%   { stroke-dashoffset: 600; }
      100% { stroke-dashoffset: 0; }
    }
    @keyframes dripDrop {
      0%   { transform: translateY(0);   opacity: 0; }
      20%  {                             opacity: 1; }
      100% { transform: translateY(40px); opacity: 0; }
    }
    @keyframes leanOver {
      0%,100% { transform: rotate(0deg); }
      50%      { transform: rotate(-8deg) translateX(-10px); }
    }
    @keyframes headScan {
      0%,100% { transform: rotate(0deg); }
      25%      { transform: rotate(15deg); }
      75%      { transform: rotate(-10deg); }
    }
    @keyframes writeMotion {
      0%,100% { transform: translate(0,0); }
      50%      { transform: translate(2px,-3px); }
    }
    @keyframes pulseArm {
      0%,100% { transform: translateY(0); }
      50%      { transform: translateY(-2px); }
    }
    @keyframes meterLevel {
      0%,100% { height: 4px; }
      50%      { height: 18px; }
    }
    @keyframes flicker {
      0%,100% { opacity: 1; }
      50%      { opacity: 0.3; }
    }
    .pulse-green-dot { animation: pulse-green 2s infinite; }
    .heartbeat-path  { stroke-dasharray: 600; animation: heartbeatLine 2s linear infinite; }
    .iv-drop         { animation: dripDrop 2s linear infinite; }
    .meter-bar       { transform-origin: bottom; animation: meterLevel 2.5s ease-in-out infinite; }
    .indicator-light { animation: flicker 1s ease-in-out infinite; }
    .nurse-torso-anim { transform-origin: 160px 160px; animation: leanOver 8s ease-in-out infinite; }
    .nurse-head-anim  { transform-origin: 145px 55px; animation: headScan 8s ease-in-out infinite; }
    .nurse-writing-hand { animation: writeMotion 0.5s ease-in-out infinite; }
    .nurse-pulse-hand   { animation: pulseArm 2s ease-in-out infinite; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body, #root { width: 100% !important; max-width: 100% !important; overflow-x: hidden; }
    .card-hover { transition: all 0.3s ease; }
    .card-hover:hover { transform: translateY(-5px); }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: ${bg}; }
    ::-webkit-scrollbar-thumb { background: #3b82f6; border-radius: 3px; }
    @media(max-width:768px){ .md-hidden { display:none!important; } }
    @media(min-width:769px){ .sm-only  { display:none!important; } }
  `;

  return (
    <div style={{ background: bg, color: text1, fontFamily: "'Inter',sans-serif", minHeight: "100vh", width: "100%", maxWidth: "100%", overflowX: "hidden", transition: "background .3s,color .3s" }}>
      <style>{heartbeatStyle}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: navBg, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", boxShadow: scrolled ? "0 1px 4px rgba(0,0,0,.1)" : "none", borderBottom: `1px solid ${border1}`, transition: "all .3s" }}>
        <div style={{ width:"85%", margin:"0 auto", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "1.25rem", fontWeight: 800, letterSpacing: "-0.025em", background: "linear-gradient(90deg,#3b82f6,#a855f7,#ec4899,#f97316,#3b82f6)", backgroundSize: "300% 100%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", animation: "logoGradient 4s linear infinite" }}>DEBORAH.
            <style>{`@keyframes logoGradient { 0%{background-position:0% 50%} 100%{background-position:300% 50%} }`}</style>
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Desktop nav */}
            <div className="md-hidden" style={{ display: "flex", gap: 32, fontSize: "0.875rem", fontWeight: 500 }}>
              {["about","experience","clinical-mastery","education"].map((id, i) => (
                <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }}
                  style={{ color: text2, textDecoration: "none", transition: "color .2s" }}
                  onMouseEnter={e => e.target.style.color = D ? "#60a5fa" : "#2563eb"}
                  onMouseLeave={e => e.target.style.color = text2}>
                  {["About","Experience","Expertise","Education"][i]}
                </a>
              ))}
            </div>

            {/* Theme toggle */}
            <button onClick={() => setDark(d => !d)}
              style={{ padding: 8, borderRadius: 8, border: "none", background: D ? "#1e293b" : "#f1f5f9", color: D ? "#94a3b8" : "#475569", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s" }}
              onMouseEnter={e => { e.currentTarget.style.outline = "2px solid #60a5fa"; e.currentTarget.style.outlineOffset = "1px"; }}
              onMouseLeave={e => { e.currentTarget.style.outline = "none"; }}>
              {D ? <Icon.Sun /> : <Icon.Moon />}
            </button>

            {/* Contact button */}
            <a href="#contact" onClick={e => { e.preventDefault(); go("contact"); }}
              className="md-hidden"
              style={{ background: "#2563eb", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: "0.875rem", fontWeight: 500, textDecoration: "none", transition: "background .2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "#1d4ed8"}
              onMouseLeave={e => e.currentTarget.style.background = "#2563eb"}>Contact</a>

            {/* Hamburger */}
            <button className="sm-only" onClick={() => setMenuOpen(m => !m)}
              style={{ background: "none", border: "none", cursor: "pointer", color: text2 }}>
              <Icon.Menu />
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: D ? "#0f172a" : "#fff", borderTop: `1px solid ${border1}`, padding: "8px 0" }}>
            {[["about","About"],["experience","Experience"],["clinical-mastery","Expertise"],["education","Education"],["contact","Contact"]].map(([id, label]) => (
              <button key={id} onClick={() => go(id)} style={{ display: "block", width: "100%", textAlign: "left", padding: "12px 24px", background: "none", border: "none", color: text2, fontSize: "0.95rem", cursor: "pointer" }}>{label}</button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="about" style={{ minHeight:"100vh", width:"100%", paddingTop:80, paddingBottom:80, position:"relative", overflow:"hidden", display:"flex", alignItems:"center", background: D ? "linear-gradient(135deg,#060d1f 0%,#0f172a 50%,#1a1040 100%)" : "linear-gradient(135deg,#e8f4ff 0%,#f0f9ff 50%,#fdf4ff 100%)" }}>




        {/* ── FLOATING MEDICAL PARTICLES ── */}
        <style>{`
          @keyframes floatP1 { 0%,100%{transform:translateY(0) rotate(0deg);opacity:.7} 50%{transform:translateY(-22px) rotate(8deg);opacity:1} }
          @keyframes floatP2 { 0%,100%{transform:translateY(0) rotate(0deg);opacity:.5} 50%{transform:translateY(-16px) rotate(-6deg);opacity:.85} }
          @keyframes floatP3 { 0%,100%{transform:translateY(0) scale(1);opacity:.6} 50%{transform:translateY(-18px) scale(1.1);opacity:1} }
          @keyframes floatP4 { 0%,100%{transform:translateY(0) rotate(0deg);opacity:.4} 50%{transform:translateY(-12px) rotate(12deg);opacity:.8} }
          @keyframes floatP5 { 0%,100%{transform:translateY(0) rotate(-5deg);opacity:.55} 50%{transform:translateY(-20px) rotate(5deg);opacity:.9} }
          @keyframes floatP6 { 0%,100%{transform:translateY(0) scale(0.95);opacity:.45} 50%{transform:translateY(-14px) scale(1.05);opacity:.75} }
          @keyframes shimmerBtn { 0%{background-position:200% center} 100%{background-position:-200% center} }
          @keyframes fadeSlideUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
          @keyframes scrollBounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)} }
          .hero-stat:hover { transform:translateY(-2px); transition:transform .2s; }
        `}</style>

        {/* ══ SCATTERED ACROSS FULL BACKGROUND ══ */}
        {/* 💉 Syringe — top center-left */}
        <div style={{ position:"absolute", top:"7%", left:"22%", zIndex:1, animation:"floatP1 5.2s ease-in-out infinite", fontSize:22 }}>💉</div>
        {/* 🩹 Bandage — mid right */}
        <div style={{ position:"absolute", top:"44%", right:"18%", zIndex:1, animation:"floatP3 6.8s ease-in-out 0.4s infinite", fontSize:20 }}>🩹</div>
        {/* 💊 Pill — bottom center */}
        <div style={{ position:"absolute", bottom:"14%", left:"42%", zIndex:1, animation:"floatP2 7s ease-in-out infinite", fontSize:22 }}>💊</div>
        {/* 🔬 Microscope — top far right */}
        <div style={{ position:"absolute", top:"11%", right:"3%", zIndex:1, animation:"floatP4 5.8s ease-in-out 1s infinite", fontSize:20 }}>🔬</div>
        {/* 🩻 X-Ray — mid center */}
        <div style={{ position:"absolute", top:"52%", left:"38%", zIndex:1, animation:"floatP5 6.2s ease-in-out 0.7s infinite", fontSize:21 }}>🩻</div>
        {/* 🩺 Stethoscope — bottom far left */}
        <div style={{ position:"absolute", bottom:"8%", left:"4%", zIndex:1, animation:"floatP2 6s ease-in-out 1.5s infinite", fontSize:24 }}>🩺</div>

        {/* ECG line — top left */}
        <div style={{ position:"absolute", top:"18%", left:"3%", zIndex:1, animation:"floatP2 6.5s ease-in-out infinite" }}>
          <svg width="70" height="28" viewBox="0 0 70 28"><polyline points="0,14 12,14 18,4 24,24 30,14 42,14 48,8 54,20 60,14 70,14" stroke={D?"rgba(96,165,250,0.55)":"rgba(59,130,246,0.45)"} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        {/* ECG line — mid bottom center-right */}
        <div style={{ position:"absolute", bottom:"28%", left:"55%", zIndex:1, animation:"floatP3 5.5s ease-in-out 0.8s infinite" }}>
          <svg width="60" height="24" viewBox="0 0 60 24"><polyline points="0,12 10,12 15,3 20,21 26,12 36,12 41,6 46,18 52,12 60,12" stroke={D?"rgba(244,114,182,0.55)":"rgba(219,39,119,0.4)"} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        {/* ❤️ Heart — far right middle */}
        <div style={{ position:"absolute", top:"33%", right:"2%", zIndex:1, animation:"floatP1 4.8s ease-in-out 0.3s infinite", fontSize:22 }}>❤️</div>
        {/* 💓 Beating heart — center top */}
        <div style={{ position:"absolute", top:"9%", left:"55%", zIndex:1, animation:"floatP3 5s ease-in-out 1.2s infinite", fontSize:18 }}>💓</div>
        {/* 🫀 Anatomical heart — bottom right */}
        <div style={{ position:"absolute", bottom:"20%", right:"22%", zIndex:1, animation:"floatP4 6.4s ease-in-out 0.5s infinite", fontSize:20 }}>🫀</div>
        {/* 🫁 Lungs — left middle-bottom */}
        <div style={{ position:"absolute", bottom:"38%", left:"2%", zIndex:1, animation:"floatP5 7.2s ease-in-out 1.8s infinite", fontSize:20 }}>🫁</div>
        {/* Pulse ring — center right */}
        <div style={{ position:"absolute", top:"65%", right:"12%", zIndex:1, animation:"floatP3 4.8s ease-in-out 0.8s infinite" }}>
          <svg width="36" height="36"><circle cx="18" cy="18" r="7" fill="none" stroke={D?"rgba(52,211,153,0.55)":"rgba(16,185,129,0.45)"} strokeWidth="2"/><circle cx="18" cy="18" r="2.5" fill={D?"rgba(52,211,153,0.7)":"rgba(16,185,129,0.6)"}/></svg>
        </div>

        {/* ✚ Large cross — top left */}
        <div style={{ position:"absolute", top:"6%", left:"8%", zIndex:1, animation:"floatP1 5s ease-in-out infinite", color:D?"rgba(244,114,182,0.6)":"rgba(219,39,119,0.35)", fontSize:30, fontWeight:900 }}>✚</div>
        {/* ✚ cross — center */}
        <div style={{ position:"absolute", top:"48%", left:"50%", zIndex:1, animation:"floatP4 5.5s ease-in-out 0.5s infinite", color:D?"rgba(244,114,182,0.4)":"rgba(219,39,119,0.25)", fontSize:18, fontWeight:900 }}>✚</div>
        {/* ✚ tiny cross — bottom left center */}
        <div style={{ position:"absolute", bottom:"22%", left:"30%", zIndex:1, animation:"floatP2 4.5s ease-in-out 1.3s infinite", color:D?"rgba(248,113,113,0.4)":"rgba(220,38,38,0.25)", fontSize:14, fontWeight:900 }}>✚</div>
        {/* 🏥 Hospital — top right center */}
        <div style={{ position:"absolute", top:"5%", left:"72%", zIndex:1, animation:"floatP5 6s ease-in-out 0.6s infinite", fontSize:22 }}>🏥</div>
        {/* ⚕️ Caduceus — right side mid */}
        <div style={{ position:"absolute", top:"75%", right:"5%", zIndex:1, animation:"floatP1 5.6s ease-in-out 1.1s infinite", fontSize:20 }}>⚕️</div>
        {/* ✦ Sparkle — far top center */}
        <div style={{ position:"absolute", top:"3%", left:"45%", zIndex:1, animation:"floatP3 4.2s ease-in-out 0.9s infinite", color:D?"rgba(167,139,250,0.6)":"rgba(139,92,246,0.4)", fontSize:18 }}>✦</div>
        {/* ✦ small sparkle — bottom right corner */}
        <div style={{ position:"absolute", bottom:"10%", right:"32%", zIndex:1, animation:"floatP6 5.3s ease-in-out 1.6s infinite", color:D?"rgba(96,165,250,0.5)":"rgba(59,130,246,0.35)", fontSize:14 }}>✦</div>

        {/* 📋 Clipboard — left side upper */}
        <div style={{ position:"absolute", top:"30%", left:"6%", zIndex:1, animation:"floatP2 6.6s ease-in-out 0.2s infinite", fontSize:20 }}>📋</div>
        {/* 🧪 Test tube — bottom center-left */}
        <div style={{ position:"absolute", bottom:"32%", left:"22%", zIndex:1, animation:"floatP5 5.9s ease-in-out 1.4s infinite", fontSize:18 }}>🧪</div>
        {/* 🧬 DNA — top right far */}
        <div style={{ position:"absolute", top:"16%", right:"8%", zIndex:1, animation:"floatP1 7.1s ease-in-out 0.3s infinite", fontSize:20 }}>🧬</div>
        {/* ⚗️ Flask — bottom right far */}
        <div style={{ position:"absolute", bottom:"6%", right:"14%", zIndex:1, animation:"floatP4 5.7s ease-in-out 1.7s infinite", fontSize:18 }}>⚗️</div>
        {/* 🌡️ Thermometer — top center-right */}
        <div style={{ position:"absolute", top:"22%", left:"62%", zIndex:1, animation:"floatP3 6.3s ease-in-out 0.9s infinite", fontSize:18 }}>🌡️</div>
        {/* 🩸 Blood drop — left mid-top */}
        <div style={{ position:"absolute", top:"58%", left:"14%", zIndex:1, animation:"floatP6 5.4s ease-in-out 1s infinite", fontSize:18 }}>🩸</div>

        {/* ── LARGE BACKGROUND GLOW ORBS ── */}
        <div style={{ position:"absolute", top:"-10%", right:"-5%", width:500, height:500, borderRadius:"50%", background: D?"radial-gradient(circle,rgba(139,92,246,0.12) 0%,transparent 65%)":"radial-gradient(circle,rgba(168,85,247,0.08) 0%,transparent 65%)", zIndex:0 }}/>
        <div style={{ position:"absolute", bottom:"-15%", left:"-8%", width:450, height:450, borderRadius:"50%", background: D?"radial-gradient(circle,rgba(59,130,246,0.1) 0%,transparent 65%)":"radial-gradient(circle,rgba(59,130,246,0.07) 0%,transparent 65%)", zIndex:0 }}/>
        <div style={{ position:"absolute", top:"40%", left:"40%", width:300, height:300, borderRadius:"50%", background: D?"radial-gradient(circle,rgba(244,114,182,0.07) 0%,transparent 65%)":"radial-gradient(circle,rgba(244,114,182,0.05) 0%,transparent 65%)", zIndex:0 }}/>

        <div style={{ width:"85%", margin:"0 auto", display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:40, position:"relative", zIndex:2, padding:"20px 0" }}>

          {/* ── LEFT CONTENT ── */}
          <div style={{ flex:"1 1 480px", maxWidth:580, textAlign:"left", paddingLeft:20, animation:"fadeSlideUp 0.7s ease both" }}>

            {/* Top badge */}
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 14px", background: D?"rgba(30,58,138,0.4)":"rgba(219,234,254,0.9)", backdropFilter:"blur(8px)", border:`1px solid ${D?"rgba(96,165,250,0.3)":"rgba(59,130,246,0.25)"}`, color: D?"#93c5fd":"#1d4ed8", borderRadius:9999, fontSize:"0.72rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:20 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background: D?"#4ade80":"#16a34a" }} className="pulse-green-dot"/>
              National Hospital of Sri Lanka
            </div>

            {/* Name */}
            <p style={{ fontSize:"clamp(0.9rem,2vw,1.1rem)", fontWeight:600, color: D?"#94a3b8":"#64748b", letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:8, animation:"fadeSlideUp 0.7s ease 0.1s both" }}>
              Deborah Jebasuhirtha
            </p>

            {/* Big heading */}
            <h1 style={{ fontSize:"clamp(2.8rem,7vw,4.5rem)", fontWeight:900, lineHeight:1.08, marginBottom:24, letterSpacing:"-0.02em", animation:"fadeSlideUp 0.7s ease 0.2s both" }}>
              <span style={{ color: D?"#ffffff":"#0f172a", display:"block" }}>NURSING</span>
              <span style={{ background:"linear-gradient(90deg,#3b82f6,#a855f7,#ec4899,#f97316,#3b82f6)", backgroundSize:"300% 100%", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", animation:"logoGradient 4s linear infinite", display:"block" }}>OFFICER</span>
            </h1>

            {/* Bio */}
            <p style={{ fontSize:"1rem", color: D?"#94a3b8":"#475569", lineHeight:1.8, marginBottom:28, maxWidth:520, animation:"fadeSlideUp 0.7s ease 0.3s both" }}>
              A highly skilled <strong style={{ color: D?"#f472b6":"#db2777" }}>Cardiothoracic ICU Nursing Officer</strong> at the National Hospital of Sri Lanka, with a proven record in <strong style={{ color: D?"#60a5fa":"#2563eb" }}>critical care, cardiac monitoring</strong>, and post-operative patient management — committed to delivering excellence at every stage of care.
            </p>

            {/* ── LOCATION & LANGUAGES ROW ── */}
            <div style={{ display:"flex", gap:12, marginBottom:16, marginTop:20, flexWrap:"wrap", animation:"fadeSlideUp 0.7s ease 0.35s both" }}>
              {/* Location */}
              <div style={{ display:"flex", alignItems:"center", gap:10, background:D?"rgba(6,13,31,0.55)":"rgba(255,255,255,0.5)", backdropFilter:"blur(16px)", border:"1px solid rgba(96,165,250,0.2)", borderRadius:12, padding:"10px 16px", flex:1, transition:"all .25s" }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor="#60a5fa"; e.currentTarget.style.boxShadow="0 4px 16px rgba(59,130,246,0.2)"; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor="rgba(96,165,250,0.2)"; e.currentTarget.style.boxShadow="none"; }}>
                <div style={{ width:28, height:28, borderRadius:8, background:"rgba(59,130,246,0.15)", border:"1px solid rgba(96,165,250,0.25)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <span style={{ color:"#60a5fa" }}><Icon.MapPin size={14}/></span>
                </div>
                <div>
                  <p style={{ fontSize:"0.58rem", fontWeight:700, color:D?"rgba(148,163,184,0.6)":"#94a3b8", textTransform:"uppercase", letterSpacing:"0.1em", margin:0 }}>Location</p>
                  <p style={{ fontSize:"0.8rem", fontWeight:700, color:D?"#e2e8f0":"#0f172a", margin:0 }}>Colombo, Sri Lanka</p>
                </div>
              </div>
              {/* Languages */}
              <div style={{ display:"flex", alignItems:"center", gap:10, background:D?"rgba(6,13,31,0.55)":"rgba(255,255,255,0.5)", backdropFilter:"blur(16px)", border:"1px solid rgba(167,139,250,0.2)", borderRadius:12, padding:"10px 16px", flex:1, transition:"all .25s" }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor="#a78bfa"; e.currentTarget.style.boxShadow="0 4px 16px rgba(167,139,250,0.2)"; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor="rgba(167,139,250,0.2)"; e.currentTarget.style.boxShadow="none"; }}>
                <div style={{ width:28, height:28, borderRadius:8, background:"rgba(167,139,250,0.12)", border:"1px solid rgba(167,139,250,0.25)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <span style={{ color:"#a78bfa" }}><Icon.Languages size={14}/></span>
                </div>
                <div>
                  <p style={{ fontSize:"0.58rem", fontWeight:700, color:D?"rgba(148,163,184,0.6)":"#94a3b8", textTransform:"uppercase", letterSpacing:"0.1em", margin:0 }}>Languages</p>
                  <p style={{ fontSize:"0.8rem", fontWeight:700, color:D?"#e2e8f0":"#0f172a", margin:0 }}>English · Tamil · Sinhala</p>
                </div>
              </div>
            </div>

            {/* ── STATS ROW ── */}
            <div style={{ display:"flex", flexWrap:"wrap", gap:20, marginBottom:52, animation:"fadeSlideUp 0.7s ease 0.4s both" }}>
              {[
                { value:"5+",  label:"Years Exp.",     color: D?"#60a5fa":"#2563eb" },
                { value:"ICU", label:"Specialist",     color: D?"#f472b6":"#db2777" },
                { value:"12",  label:"Machine Ops.",   color: D?"#4ade80":"#16a34a" },
                { value:"9",   label:"Competencies",   color: D?"#a78bfa":"#7c3aed" },
              ].map(({ value, label, color }) => (
                <div key={label} className="hero-stat" style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"10px 16px", background: D?"rgba(255,255,255,0.04)":"rgba(255,255,255,0.7)", backdropFilter:"blur(8px)", border:`1px solid ${D?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)"}`, borderRadius:14, minWidth:64 }}>
                  <span style={{ fontSize:"1.25rem", fontWeight:900, color, lineHeight:1 }}>{value}</span>
                  <span style={{ fontSize:"0.65rem", fontWeight:600, color: D?"#64748b":"#94a3b8", textTransform:"uppercase", letterSpacing:"0.08em", marginTop:3 }}>{label}</span>
                </div>
              ))}
            </div>

            {/* ── BOTTOM ACTION ROW ── */}
            <div style={{ display:"flex", alignItems:"center", gap:12, marginTop:72, flexWrap:"wrap", animation:"fadeSlideUp 0.7s ease 0.5s both" }}>

              {/* Get in Touch – shimmer gradient */}
              <a href="#contact" onClick={e => { e.preventDefault(); go("contact"); }}
                style={{ display:"flex", alignItems:"center", gap:8, background:"linear-gradient(90deg,#2563eb,#7c3aed,#db2777,#2563eb)", backgroundSize:"250% 100%", animation:"shimmerBtn 3s linear infinite", color:"#fff", padding:"13px 26px", borderRadius:9999, fontWeight:700, fontSize:"0.95rem", textDecoration:"none", boxShadow:"0 4px 20px rgba(99,102,241,0.4)", transition:"transform .2s, box-shadow .2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform="scale(1.04)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(99,102,241,0.55)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform="scale(1)"; e.currentTarget.style.boxShadow="0 4px 20px rgba(99,102,241,0.4)"; }}>
                <Icon.Mail size={17}/> Get in Touch
              </a>

              {/* LinkedIn – glass pill */}
              <a href="https://www.linkedin.com/in/deborah-peter-19496a32b/" target="_blank" rel="noreferrer"
                style={{ display:"flex", alignItems:"center", gap:8, background: D?"rgba(255,255,255,0.06)":"rgba(255,255,255,0.8)", backdropFilter:"blur(10px)", border:`1.5px solid ${D?"rgba(255,255,255,0.14)":"rgba(37,99,235,0.25)"}`, color:text1, padding:"13px 22px", borderRadius:9999, fontWeight:700, fontSize:"0.95rem", textDecoration:"none", transition:"all .2s" }}
                onMouseEnter={e => { e.currentTarget.style.background=D?"rgba(255,255,255,0.12)":"rgba(255,255,255,1)"; e.currentTarget.style.transform="scale(1.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.background=D?"rgba(255,255,255,0.06)":"rgba(255,255,255,0.8)"; e.currentTarget.style.transform="scale(1)"; }}>
                <span style={{ color: D?"#60a5fa":"#2563eb" }}><Icon.LinkedIn size={17}/></span> LinkedIn
              </a>

              {/* WhatsApp – green glass pill */}
              <a href="https://wa.me/94711106478" target="_blank" rel="noreferrer"
                style={{ display:"flex", alignItems:"center", gap:8, background: D?"rgba(37,211,102,0.08)":"rgba(37,211,102,0.1)", backdropFilter:"blur(10px)", border:"1.5px solid rgba(37,211,102,0.3)", color:D?"#fff":"#0f172a", padding:"13px 26px", borderRadius:9999, fontWeight:700, fontSize:"0.95rem", textDecoration:"none", transition:"all .2s" }}
                onMouseEnter={e => { e.currentTarget.style.background="rgba(37,211,102,0.22)"; e.currentTarget.style.transform="scale(1.04)"; e.currentTarget.style.borderColor="rgba(37,211,102,0.6)"; e.currentTarget.style.boxShadow="0 4px 20px rgba(37,211,102,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.background=D?"rgba(37,211,102,0.08)":"rgba(37,211,102,0.1)"; e.currentTarget.style.transform="scale(1)"; e.currentTarget.style.borderColor="rgba(37,211,102,0.3)"; e.currentTarget.style.boxShadow="none"; }}>
                <span style={{ color:"#25D366" }}><Icon.WhatsApp size={17}/></span> WhatsApp
              </a>

            </div>
          </div>

          {/* ── RIGHT: NURSE + HALO + MINI CARDS ── */}
          <div style={{ flex:"1 1 420px", maxWidth:520, position:"relative", display:"flex", alignItems:"center", justifyContent:"center", animation:"fadeSlideUp 0.7s ease 0.3s both" }} className="hero-nurse-wrap">
            <style>{`
              @keyframes nurseFloat {
                0%,100% { transform: translateY(0px) rotate(-1deg); }
                50%      { transform: translateY(-14px) rotate(1deg); }
              }
              @keyframes nurseShadowPulse {
                0%,100% { transform: scaleX(1); opacity: .35; }
                50%      { transform: scaleX(.75); opacity: .18; }
              }
              @keyframes bubblePop {
                0%   { transform: scale(0) translateY(8px); opacity: 0; }
                60%  { transform: scale(1.08) translateY(-2px); opacity: 1; }
                100% { transform: scale(1) translateY(0); opacity: 1; }
              }
              @keyframes haloSpin {
                from { transform: rotate(0deg); }
                to   { transform: rotate(360deg); }
              }
              @keyframes haloSpinR {
                from { transform: rotate(0deg); }
                to   { transform: rotate(-360deg); }
              }
              @keyframes armWave {
                0%,100% { transform-origin: 168px 160px; transform: rotate(0deg); }
                20%      { transform-origin: 168px 160px; transform: rotate(-22deg); }
                40%      { transform-origin: 168px 160px; transform: rotate(10deg); }
                60%      { transform-origin: 168px 160px; transform: rotate(-18deg); }
                80%      { transform-origin: 168px 160px; transform: rotate(6deg); }
              }
              @keyframes eyeBlink {
                0%,90%,100% { transform: scaleY(1); }
                95%          { transform: scaleY(0.1); }
              }
              @keyframes stethPulse {
                0%,100% { opacity: .7; }
                50%      { opacity: 1; }
              }
              @keyframes miniCardFloat1 { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-8px) rotate(2deg)} }
              @keyframes miniCardFloat2 { 0%,100%{transform:translateY(0) rotate(2deg)} 50%{transform:translateY(-10px) rotate(-1deg)} }
              @keyframes miniCardFloat3 { 0%,100%{transform:translateY(0) rotate(-1deg)} 50%{transform:translateY(-6px) rotate(3deg)} }
              .nurse-float  { animation: nurseFloat 4s ease-in-out infinite; }
              .nurse-shadow { animation: nurseShadowPulse 4s ease-in-out infinite; }
              .speech-bubble{ animation: bubblePop .6s cubic-bezier(.34,1.56,.64,1) .5s both; }
              .arm-wave     { animation: armWave 2.4s ease-in-out 1.2s 3; }
              .eye-blink    { animation: eyeBlink 3.5s ease-in-out infinite; transform-origin: center; }
              .steth-pulse  { animation: stethPulse 1.8s ease-in-out infinite; }
              @media(max-width:680px){ .hero-nurse-wrap{ transform:scale(0.62); transform-origin:center top; margin-bottom:-60px; order:-1; width:100%; display:flex; justify-content:center; } .mini-card{ display:none!important; } }
            `}</style>

            {/* ── HALO RINGS ── */}
            <div style={{ position:"absolute", width:360, height:360, borderRadius:"50%", border:`1.5px dashed ${D?"rgba(96,165,250,0.2)":"rgba(37,99,235,0.15)"}`, animation:"haloSpin 18s linear infinite", zIndex:0 }}/>
            <div style={{ position:"absolute", width:300, height:300, borderRadius:"50%", border:`1.5px dashed ${D?"rgba(167,139,250,0.18)":"rgba(139,92,246,0.12)"}`, animation:"haloSpinR 12s linear infinite", zIndex:0 }}/>
            <div style={{ position:"absolute", width:240, height:240, borderRadius:"50%", background: D?"radial-gradient(circle,rgba(99,102,241,0.12) 0%,transparent 70%)":"radial-gradient(circle,rgba(99,102,241,0.08) 0%,transparent 70%)", zIndex:0 }}/>
            {/* Glow pulse */}
            <div style={{ position:"absolute", width:200, height:200, borderRadius:"50%", background: D?"radial-gradient(circle,rgba(244,114,182,0.1) 0%,transparent 70%)":"radial-gradient(circle,rgba(244,114,182,0.07) 0%,transparent 70%)", animation:"nurseFloat 4s ease-in-out infinite", zIndex:0 }}/>

            {/* ── MINI FLOATING CARDS ── */}
            {/* ECG card – top left */}
            <div className="mini-card" style={{ position:"absolute", top:110, left:-10, zIndex:20, animation:"miniCardFloat1 4s ease-in-out infinite", background: D?"rgba(10,18,40,0.82)":"rgba(255,255,255,0.92)", backdropFilter:"blur(12px)", border:`1px solid ${D?"rgba(96,165,250,0.3)":"rgba(59,130,246,0.2)"}`, borderRadius:14, padding:"8px 12px", boxShadow: D?"0 4px 20px rgba(0,0,0,0.4)":"0 4px 16px rgba(59,130,246,0.15)", whiteSpace:"nowrap" }}>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                <svg width="36" height="18" viewBox="0 0 36 18"><polyline points="0,9 6,9 9,2 12,16 15,9 21,9 24,4 27,14 30,9 36,9" stroke={D?"#60a5fa":"#2563eb"} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <div>
                  <p style={{ fontSize:"0.62rem", fontWeight:700, color: D?"#60a5fa":"#2563eb", margin:0, textTransform:"uppercase", letterSpacing:"0.06em" }}>ECG</p>
                  <p style={{ fontSize:"0.58rem", color: D?"#94a3b8":"#64748b", margin:0 }}>Normal Sinus</p>
                </div>
              </div>
            </div>

            {/* Experience card – right */}
            <div className="mini-card" style={{ position:"absolute", top:"38%", right:-18, zIndex:20, animation:"miniCardFloat2 5s ease-in-out 0.5s infinite", background: D?"rgba(10,18,40,0.82)":"rgba(255,255,255,0.92)", backdropFilter:"blur(12px)", border:`1px solid ${D?"rgba(167,139,250,0.3)":"rgba(139,92,246,0.2)"}`, borderRadius:14, padding:"8px 12px", boxShadow: D?"0 4px 20px rgba(0,0,0,0.4)":"0 4px 16px rgba(139,92,246,0.15)", whiteSpace:"nowrap" }}>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                <div style={{ width:28, height:28, borderRadius:8, background: D?"rgba(167,139,250,0.2)":"#ede9fe", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>⭐</div>
                <div>
                  <p style={{ fontSize:"0.68rem", fontWeight:800, color: D?"#a78bfa":"#7c3aed", margin:0 }}>5+ Years</p>
                  <p style={{ fontSize:"0.58rem", color: D?"#94a3b8":"#64748b", margin:0 }}>Experience</p>
                </div>
              </div>
            </div>

            {/* Hospital card – bottom left */}
            <div className="mini-card" style={{ position:"absolute", bottom:"28%", left:-16, zIndex:20, animation:"miniCardFloat3 4.5s ease-in-out 1s infinite", background: D?"rgba(10,18,40,0.82)":"rgba(255,255,255,0.92)", backdropFilter:"blur(12px)", border:`1px solid ${D?"rgba(52,211,153,0.3)":"rgba(16,185,129,0.2)"}`, borderRadius:14, padding:"8px 12px", boxShadow: D?"0 4px 20px rgba(0,0,0,0.4)":"0 4px 16px rgba(16,185,129,0.15)", whiteSpace:"nowrap" }}>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                <div style={{ width:28, height:28, borderRadius:8, background: D?"rgba(52,211,153,0.2)":"#dcfce7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🏥</div>
                <div>
                  <p style={{ fontSize:"0.62rem", fontWeight:700, color: D?"#34d399":"#16a34a", margin:0, textTransform:"uppercase", letterSpacing:"0.05em" }}>NHSL</p>
                  <p style={{ fontSize:"0.58rem", color: D?"#94a3b8":"#64748b", margin:0 }}>Nat'l Hospital</p>
                </div>
              </div>
            </div>

            <div style={{ position:"relative", zIndex:1, display:"flex", flexDirection:"column", alignItems:"center" }}>
              {/* Typewriter Speech Bubble */}
              <TypewriterBubble dark={D} />

              {/* Realistic Nurse SVG – pink scrubs, brown bob, cap, clipboard, pen */}
              <div className="nurse-float">
                <svg width="240" height="340" viewBox="0 0 240 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    {/* Skin */}
                    <radialGradient id="nSkin" cx="50%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#FFD9B3"/>
                      <stop offset="60%" stopColor="#F5B880"/>
                      <stop offset="100%" stopColor="#E8A060"/>
                    </radialGradient>
                    <radialGradient id="nSkinD" cx="50%" cy="40%" r="60%">
                      <stop offset="0%" stopColor="#FFCFA0"/>
                      <stop offset="100%" stopColor="#D9905A"/>
                    </radialGradient>
                    {/* Pink scrubs */}
                    <linearGradient id="nPink" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F472B6"/>
                      <stop offset="100%" stopColor="#EC4899"/>
                    </linearGradient>
                    <linearGradient id="nPinkDark" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#DB2777"/>
                      <stop offset="100%" stopColor="#BE185D"/>
                    </linearGradient>
                    <linearGradient id="nPinkLight" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FBCFE8"/>
                      <stop offset="100%" stopColor="#F9A8D4"/>
                    </linearGradient>
                    {/* Brown hair */}
                    <radialGradient id="nHair" cx="50%" cy="20%" r="70%">
                      <stop offset="0%" stopColor="#8B5E3C"/>
                      <stop offset="50%" stopColor="#6B4226"/>
                      <stop offset="100%" stopColor="#4A2C14"/>
                    </radialGradient>
                    {/* Cap */}
                    <linearGradient id="nCap" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF"/>
                      <stop offset="100%" stopColor="#F0F4FF"/>
                    </linearGradient>
                    {/* Clipboard */}
                    <linearGradient id="nClip" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#F8FAFC"/>
                      <stop offset="100%" stopColor="#E2E8F0"/>
                    </linearGradient>
                    <filter id="nShadow" x="-15%" y="-10%" width="130%" height="130%">
                      <feDropShadow dx="1" dy="3" stdDeviation="3.5" floodColor="rgba(0,0,0,0.22)"/>
                    </filter>
                    <filter id="nGlow">
                      <feGaussianBlur stdDeviation="2.5" result="blur"/>
                      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                  </defs>

                  {/* ══ LEGS / SCRUB PANTS ══ */}
                  {/* Left leg */}
                  <path d="M95 238 Q90 270 88 310 L108 310 Q110 272 112 238Z" fill="url(#nPink)"/>
                  <path d="M95 238 Q90 270 88 310 L96 310 Q98 272 100 238Z" fill="url(#nPinkDark)" opacity="0.35"/>
                  {/* Right leg */}
                  <path d="M128 238 Q130 270 132 310 L152 310 Q150 272 145 238Z" fill="url(#nPink)"/>
                  <path d="M145 238 Q148 270 150 310 L152 310 Q150 272 147 238Z" fill="url(#nPinkDark)" opacity="0.35"/>

                  {/* ══ SHOES ══ */}
                  <ellipse cx="98" cy="312" rx="18" ry="7" fill="#1E293B"/>
                  <ellipse cx="142" cy="312" rx="18" ry="7" fill="#1E293B"/>
                  <ellipse cx="97" cy="310" rx="16" ry="5.5" fill="#374151"/>
                  <ellipse cx="141" cy="310" rx="16" ry="5.5" fill="#374151"/>
                  {/* shoe highlights */}
                  <ellipse cx="94" cy="308" rx="6" ry="2" fill="#4B5563" opacity="0.6"/>
                  <ellipse cx="138" cy="308" rx="6" ry="2" fill="#4B5563" opacity="0.6"/>

                  {/* ══ SCRUB TOP – TORSO ══ */}
                  <path d="M72 155 Q66 195 64 238 L176 238 Q174 195 168 155 Q148 142 120 140 Q92 142 72 155Z" fill="url(#nPink)" filter="url(#nShadow)"/>
                  {/* Side shading */}
                  <path d="M72 155 Q66 195 64 238 L82 238 Q80 196 80 157Z" fill="url(#nPinkDark)" opacity="0.28"/>
                  <path d="M168 155 Q174 195 176 238 L158 238 Q160 196 160 157Z" fill="url(#nPinkDark)" opacity="0.28"/>
                  {/* Center seam */}
                  <line x1="120" y1="148" x2="120" y2="238" stroke="url(#nPinkDark)" strokeWidth="1.5" opacity="0.3"/>

                  {/* V-neck collar */}
                  <path d="M100 152 Q120 172 140 152" stroke="#DB2777" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  <path d="M100 152 Q120 170 140 152 Q130 145 120 144 Q110 145 100 152Z" fill="url(#nPinkLight)" opacity="0.6"/>

                  {/* Breast pocket (left side of viewer = right chest) */}
                  <rect x="128" y="170" width="24" height="18" rx="4" fill="url(#nPinkLight)" stroke="#DB2777" strokeWidth="1.2"/>
                  <line x1="136" y1="170" x2="136" y2="173" stroke="#DB2777" strokeWidth="1"/>
                  <line x1="140" y1="170" x2="140" y2="173" stroke="#DB2777" strokeWidth="1"/>
                  {/* Pocket pen clip */}
                  <rect x="133" y="164" width="3" height="8" rx="1.5" fill="#60A5FA"/>

                  {/* White Red-Cross badge on chest */}
                  <rect x="88" y="168" width="22" height="22" rx="5" fill="white" opacity="0.95" stroke="#F9A8D4" strokeWidth="1"/>
                  <rect x="97" y="170" width="4" height="18" rx="2" fill="#EF4444" opacity="0.9"/>
                  <rect x="89" y="177" width="20" height="4" rx="2" fill="#EF4444" opacity="0.9"/>

                  {/* ══ STETHOSCOPE ══ */}
                  {/* Earpieces hanging */}
                  <path className="steth-pulse" d="M104 153 Q94 165 88 182 Q84 196 90 205 Q96 213 105 208 Q112 203 110 190" stroke="#475569" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  <path className="steth-pulse" d="M136 153 Q140 160 138 168" stroke="#475569" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  {/* Chest piece */}
                  <circle cx="90" cy="206" r="7" fill="#64748B" stroke="#334155" strokeWidth="1.5"/>
                  <circle cx="90" cy="206" r="4" fill="#94A3B8"/>
                  <circle cx="90" cy="206" r="2" fill="#CBD5E1" filter="url(#nGlow)"/>
                  {/* Tubing across neck */}
                  <path d="M104 153 Q120 148 136 153" stroke="#475569" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  {/* Earpiece tips */}
                  <circle cx="102" cy="151" r="3" fill="#334155"/>
                  <circle cx="138" cy="151" r="3" fill="#334155"/>

                  {/* ══ LEFT ARM – CLIPBOARD ══ */}
                  <path d="M72 160 Q56 168 48 180 Q42 192 46 202 Q50 210 60 206 Q70 200 76 188 Q80 176 78 162Z" fill="url(#nPink)"/>
                  {/* Forearm */}
                  <path d="M48 195 Q40 200 36 212 L52 220 Q56 208 60 202Z" fill="url(#nSkinD)"/>
                  {/* Hand holding clipboard */}
                  <ellipse cx="42" cy="218" rx="10" ry="12" fill="url(#nSkin)" transform="rotate(-15,42,218)"/>
                  {/* Clipboard */}
                  <rect x="10" y="200" width="38" height="50" rx="5" fill="url(#nClip)" stroke="#94A3B8" strokeWidth="1.8" filter="url(#nShadow)"/>
                  {/* Clip at top */}
                  <rect x="22" y="196" width="14" height="9" rx="3" fill="#94A3B8"/>
                  <rect x="25" y="194" width="8" height="5" rx="2" fill="#64748B"/>
                  {/* Lines on clipboard */}
                  <line x1="15" y1="216" x2="44" y2="216" stroke="#CBD5E1" strokeWidth="1.5"/>
                  <line x1="15" y1="223" x2="42" y2="223" stroke="#CBD5E1" strokeWidth="1.5"/>
                  <line x1="15" y1="230" x2="44" y2="230" stroke="#CBD5E1" strokeWidth="1.5"/>
                  <line x1="15" y1="237" x2="40" y2="237" stroke="#CBD5E1" strokeWidth="1.5"/>
                  <line x1="15" y1="244" x2="43" y2="244" stroke="#CBD5E1" strokeWidth="1.5"/>
                  {/* Small checkmarks */}
                  <path d="M15 213 L17 215 L21 210" stroke="#22C55E" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M15 220 L17 222 L21 217" stroke="#22C55E" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>

                  {/* ══ RIGHT ARM – HOLDING PEN ══ */}
                  <g className="arm-wave">
                    <path d="M168 160 Q182 166 192 175 Q200 184 198 196 Q195 206 185 204 Q175 200 170 188 Q164 175 166 162Z" fill="url(#nPink)"/>
                    {/* Forearm */}
                    <path d="M192 188 Q200 192 206 202 L192 212 Q186 202 184 196Z" fill="url(#nSkinD)"/>
                    {/* Hand */}
                    <ellipse cx="202" cy="210" rx="10" ry="12" fill="url(#nSkin)" transform="rotate(20,202,210)"/>
                    {/* Pen in hand */}
                    <rect x="207" y="194" width="5" height="28" rx="2.5" fill="#2563EB" transform="rotate(25,207,194)"/>
                    <rect x="208" y="220" width="5" height="6" rx="1" fill="#1D4ED8" transform="rotate(25,207,194)"/>
                    <circle cx="219" cy="226" r="2" fill="#DBEAFE" transform="rotate(25,207,194)"/>
                    {/* clip */}
                    <rect x="209" y="196" width="2" height="16" rx="1" fill="#93C5FD" transform="rotate(25,207,194)"/>
                  </g>

                  {/* ══ NECK ══ */}
                  <path d="M108 128 Q108 148 108 152 L132 152 Q132 148 132 128Z" fill="url(#nSkin)"/>
                  <path d="M110 128 Q108 140 108 152 L114 152 Q112 140 112 128Z" fill="url(#nSkinD)" opacity="0.3"/>

                  {/* ══ HAIR (back layer) ══ */}
                  {/* Bob sides hanging down */}
                  <path d="M84 100 Q80 118 78 135 Q80 148 88 150 Q92 145 92 130 Q90 115 90 100Z" fill="url(#nHair)"/>
                  <path d="M156 100 Q160 118 162 135 Q160 148 152 150 Q148 145 148 130 Q150 115 150 100Z" fill="url(#nHair)"/>
                  {/* Hair top behind cap */}
                  <ellipse cx="120" cy="80" rx="38" ry="12" fill="url(#nHair)"/>

                  {/* ══ NURSE CAP ══ */}
                  {/* Cap brim */}
                  <ellipse cx="120" cy="74" rx="42" ry="11" fill="url(#nCap)" stroke="#E2E8F0" strokeWidth="1.5"/>
                  {/* Cap body */}
                  <path d="M78 74 Q82 56 120 52 Q158 56 162 74Z" fill="url(#nCap)" stroke="#E2E8F0" strokeWidth="1.5"/>
                  {/* Cap top fold */}
                  <path d="M88 66 Q120 58 152 66" stroke="#E2E8F0" strokeWidth="1" fill="none"/>
                  {/* Red cross on cap */}
                  <rect x="116" y="58" width="8" height="20" rx="2.5" fill="#EF4444"/>
                  <rect x="109" y="65" width="22" height="7" rx="2.5" fill="#EF4444"/>
                  {/* Cap shadow under brim */}
                  <path d="M82 74 Q120 80 158 74" stroke="#CBD5E1" strokeWidth="1.5" fill="none"/>

                  {/* ══ HEAD ══ */}
                  <ellipse cx="120" cy="103" rx="34" ry="32" fill="url(#nSkin)" filter="url(#nShadow)"/>
                  {/* Jaw shading */}
                  <path d="M90 118 Q120 136 150 118 Q148 128 120 130 Q92 128 90 118Z" fill="url(#nSkinD)" opacity="0.2"/>

                  {/* ══ HAIR (front layer over face sides) ══ */}
                  <path d="M86 88 Q84 100 84 110 Q86 118 90 120 Q92 112 92 100 Q92 90 90 84Z" fill="url(#nHair)"/>
                  <path d="M154 88 Q156 100 156 110 Q154 118 150 120 Q148 112 148 100 Q148 90 150 84Z" fill="url(#nHair)"/>
                  {/* Fringe / bangs hint */}
                  <path d="M88 84 Q104 79 120 80 Q136 79 152 84 Q148 76 120 74 Q92 76 88 84Z" fill="url(#nHair)"/>

                  {/* ══ FACE ══ */}
                  {/* Eyebrows */}
                  <path d="M103 91 Q110 87 117 91" stroke="#5C3D1E" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
                  <path d="M123 91 Q130 87 137 91" stroke="#5C3D1E" strokeWidth="2.2" fill="none" strokeLinecap="round"/>

                  {/* Eyes */}
                  <g className="eye-blink">
                    {/* White sclera */}
                    <ellipse cx="110" cy="99" rx="7" ry="6.5" fill="white"/>
                    <ellipse cx="130" cy="99" rx="7" ry="6.5" fill="white"/>
                    {/* Iris */}
                    <circle cx="110" cy="99" r="4.5" fill="#5C3D1E"/>
                    <circle cx="130" cy="99" r="4.5" fill="#5C3D1E"/>
                    {/* Pupil */}
                    <circle cx="110" cy="99" r="2.5" fill="#1A0A00"/>
                    <circle cx="130" cy="99" r="2.5" fill="#1A0A00"/>
                    {/* Highlight */}
                    <circle cx="112" cy="97" r="1.5" fill="white" opacity="0.85"/>
                    <circle cx="132" cy="97" r="1.5" fill="white" opacity="0.85"/>
                    {/* Lower lash line */}
                    <path d="M103 102 Q110 105 117 102" stroke="#5C3D1E" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                    <path d="M123 102 Q130 105 137 102" stroke="#5C3D1E" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                    {/* Upper lash */}
                    <path d="M103 96 Q110 93 117 96" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round"/>
                    <path d="M123 96 Q130 93 137 96" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  </g>

                  {/* Nose */}
                  <path d="M117 106 Q120 112 123 106" stroke="#C8845A" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
                  <circle cx="116" cy="108" r="1.5" fill="#C8845A" opacity="0.5"/>
                  <circle cx="124" cy="108" r="1.5" fill="#C8845A" opacity="0.5"/>

                  {/* SMILE – big open happy smile */}
                  <path d="M106 118 Q120 132 134 118" stroke="#A0522D" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
                  {/* Teeth */}
                  <path d="M108 120 Q120 130 132 120 Q128 126 120 127 Q112 126 108 120Z" fill="white"/>
                  {/* Lip bottom */}
                  <path d="M110 127 Q120 131 130 127" stroke="#C07050" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

                  {/* Cheeks blush */}
                  <ellipse cx="97" cy="112" rx="9" ry="6" fill="#FCA5A5" opacity="0.4"/>
                  <ellipse cx="143" cy="112" rx="9" ry="6" fill="#FCA5A5" opacity="0.4"/>

                  {/* Ear */}
                  <ellipse cx="86" cy="105" rx="5" ry="7" fill="url(#nSkin)"/>
                  <ellipse cx="154" cy="105" rx="5" ry="7" fill="url(#nSkin)"/>
                  <path d="M87 101 Q85 105 87 109" stroke="url(#nSkinD)" strokeWidth="1.2" fill="none"/>
                  <path d="M153 101 Q155 105 153 109" stroke="url(#nSkinD)" strokeWidth="1.2" fill="none"/>

                  {/* ══ FLOATING SPARKLES ══ */}
                  <circle cx="28" cy="165" r="3.5" fill="#F472B6" opacity="0.9" filter="url(#nGlow)">
                    <animate attributeName="opacity" values="0.9;0.2;0.9" dur="2.2s" repeatCount="indefinite"/>
                    <animate attributeName="cy" values="165;158;165" dur="2.2s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="216" cy="155" r="3" fill="#60A5FA" opacity="0.8" filter="url(#nGlow)">
                    <animate attributeName="opacity" values="0.8;0.15;0.8" dur="2.8s" repeatCount="indefinite"/>
                    <animate attributeName="cy" values="155;148;155" dur="2.8s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="22" cy="240" r="2.5" fill="#34D399" opacity="0.7" filter="url(#nGlow)">
                    <animate attributeName="opacity" values="0.7;0.1;0.7" dur="3.4s" repeatCount="indefinite"/>
                    <animate attributeName="cx" values="22;28;22" dur="3.4s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="218" cy="250" r="2" fill="#FBBF24" opacity="0.7" filter="url(#nGlow)">
                    <animate attributeName="opacity" values="0.7;0.1;0.7" dur="2.6s" repeatCount="indefinite"/>
                    <animate attributeName="cy" values="250;243;250" dur="2.6s" repeatCount="indefinite"/>
                  </circle>
                  {/* Plus sparkle */}
                  <g opacity="0.6" filter="url(#nGlow)">
                    <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite"/>
                    <line x1="195" y1="88" x2="195" y2="96" stroke="#F472B6" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="191" y1="92" x2="199" y2="92" stroke="#F472B6" strokeWidth="2" strokeLinecap="round"/>
                  </g>
                </svg>
              </div>

              {/* Ground shadow */}
              <div className="nurse-shadow" style={{ width:110, height:16, background:"rgba(0,0,0,0.2)", borderRadius:"50%", marginTop:-10, filter:"blur(6px)" }}/>

              {/* ── Critical Care badge – floats IN FRONT of nurse ── */}
              <div style={{
                position:"absolute",
                bottom: 42,
                left:"50%", transform:"translateX(-50%)",
                zIndex: 10,
                background: D ? "rgba(10,18,40,0.82)" : "rgba(255,255,255,0.92)",
                backdropFilter:"blur(14px)", WebkitBackdropFilter:"blur(14px)",
                border: `1.5px solid ${D ? "rgba(74,222,128,0.35)" : "rgba(22,163,74,0.25)"}`,
                borderRadius: 18,
                padding: "10px 16px",
                boxShadow: D
                  ? "0 8px 28px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)"
                  : "0 8px 24px rgba(22,163,74,0.18), inset 0 1px 0 rgba(255,255,255,1)",
                display:"flex", alignItems:"center", gap:10,
                animation:"nurseFloat 4s ease-in-out 0.6s infinite",
                whiteSpace:"nowrap",
              }}>
                {/* top glass sheen */}
                <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background: D ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.95)", borderRadius:"18px 18px 0 0" }}/>
                {/* green pulse dot */}
                <div style={{ position:"relative", width:32, height:32, borderRadius:"50%", background: D ? "rgba(20,83,45,0.5)" : "#dcfce7", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <span style={{ color: D ? "#4ade80" : "#16a34a" }}><Icon.HeartPulse size={18} /></span>
                  <div className="pulse-green-dot" style={{ position:"absolute", inset:0, borderRadius:"50%", border:`2px solid ${D ? "#4ade80" : "#16a34a"}`, opacity:0.5 }}/>
                </div>
                <div>
                  <p style={{ fontSize:"0.78rem", fontWeight:800, color: D ? "#f0fdf4" : "#14532d", margin:0, letterSpacing:"0.01em" }}>Critical Care</p>
                  <p style={{ fontSize:"0.68rem", fontWeight:500, color: D ? "#86efac" : "#16a34a", margin:0 }}>Cardiothoracic Expert</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── SCROLL INDICATOR ── */}
        <div style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)", zIndex:5, display:"flex", flexDirection:"column", alignItems:"center", gap:6, cursor:"pointer" }} onClick={() => go("experience")}>
          <span style={{ fontSize:"0.65rem", fontWeight:600, color: D?"rgba(148,163,184,0.6)":"rgba(100,116,139,0.6)", textTransform:"uppercase", letterSpacing:"0.15em" }}>Scroll</span>
          <div style={{ width:28, height:28, borderRadius:"50%", border:`1.5px solid ${D?"rgba(148,163,184,0.3)":"rgba(100,116,139,0.25)"}`, display:"flex", alignItems:"center", justifyContent:"center", animation:"scrollBounce 1.6s ease-in-out infinite" }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2v8M3 7l3 3 3-3" stroke={D?"rgba(148,163,184,0.6)":"rgba(100,116,139,0.6)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{ padding: "96px 16px", background: bg2, overflow: "hidden" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <Reveal>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 16, marginBottom: 64 }}>
              <div>
                <h2 style={{ fontSize: "clamp(1.75rem,4vw,2.25rem)", fontWeight: 900, color: text1, textTransform: "uppercase", letterSpacing: "-0.025em" }}>
                  Professional <span style={{ color: D ? "#60a5fa" : "#2563eb" }}>Journey</span>
                </h2>
                <p style={{ color: text2, fontWeight: 500, marginTop: 8 }}>Clinical expertise and educational contributions.</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: text2, fontSize: "0.875rem", fontWeight: 700 }}>
                <Icon.History /> SINCE 2019
              </div>
            </div>
          </Reveal>

          <div style={{ display: "flex", flexDirection: "column", gap: 32, position: "relative" }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: border1, transform: "translateX(-50%)" }} className="md-hidden" />

            {/* Card 1 – Cardiology */}
            <Reveal>
              <div style={{ background: bgCard, borderRadius: 40, border: `1px solid ${border1}`, padding: "32px 40px", boxShadow: "0 1px 3px rgba(0,0,0,.1)", transition: "all .5s" }} className="card-hover"
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 20px 25px -5px rgba(0,0,0,.15)"; e.currentTarget.style.borderColor = D ? "rgba(30,58,138,.5)" : "#bfdbfe"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,.1)"; e.currentTarget.style.borderColor = border1; }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", marginBottom: 32, gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div style={{ width: 64, height: 64, background: "#2563eb", borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", boxShadow: D ? "none" : "0 10px 15px -3px rgba(37,99,235,.3)", flexShrink: 0 }}>
                      <Icon.Activity size={32} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: "1.5rem", fontWeight: 900, color: text1 }}>Staff Nurse - Cardiology</h3>
                      <p style={{ color: text2, fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>National Hospital of Sri Lanka</p>
                    </div>
                  </div>
                  <div style={{ padding: "8px 20px", background: D ? "rgba(20,83,45,.3)" : "#f0fdf4", borderRadius: 9999, border: `1px solid ${D ? "#166534" : "#bbf7d0"}`, display: "flex", alignItems: "center", gap: 8 }}>
                    <div className="pulse-green-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: D ? "#4ade80" : "#16a34a" }} />
                    <span style={{ color: D ? "#86efac" : "#15803d", fontSize: "0.75rem", fontWeight: 900, textTransform: "uppercase" }}>Present</span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 32 }} className="resp-1col">
                  {[
                    ["Care for acute & chronic cardiac patients.", "Monitor ECG, enzymes, and vital signs."],
                    ["Assist in echocardiography & treadmill testing.", "Administer anticoagulants & antiarrhythmics."]
                  ].map((col, ci) => (
                    <ul key={ci} style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16 }}>
                      {col.map(item => (
                        <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12, color: text2, fontSize: "0.875rem" }}>
                          <span style={{ color: "#3b82f6", flexShrink: 0, marginTop: 2 }}><Icon.ChevronRight size={20} /></span>{item}
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
                <div style={{ paddingTop: 24, borderTop: `1px solid ${border2}`, display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["ECG Mastery","Cardiac Rehab"].map(b => (
                    <span key={b} style={{ fontSize: "0.625rem", fontWeight: 900, padding: "4px 12px", background: D ? "#1e293b" : "#f1f5f9", color: D ? "#94a3b8" : "#64748b", borderRadius: 6, textTransform: "uppercase" }}>{b}</span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Card 2 – ICU */}
            <Reveal delay={0.1}>
              <div style={{ background: bgCard, borderRadius: 40, border: `1px solid ${border1}`, padding: "32px 40px", boxShadow: "0 1px 3px rgba(0,0,0,.1)", transition: "all .5s" }} className="card-hover">
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", marginBottom: 32, gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div style={{ width: 64, height: 64, background: "#4f46e5", borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0 }}>
                      <Icon.Heart size={32} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: "1.5rem", fontWeight: 900, color: text1 }}>ICU Nurse - Cardiothoracic</h3>
                      <p style={{ color: text2, fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>National Hospital of Sri Lanka</p>
                    </div>
                  </div>
                  <span style={{ padding: "8px 20px", background: D ? "#1e293b" : "#f1f5f9", color: D ? "#94a3b8" : "#475569", borderRadius: 9999, fontSize: "0.75rem", fontWeight: 900, textTransform: "uppercase" }}>2023 — 2025</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 32 }} className="resp-1col">
                  <p style={{ color: text2, fontSize: "0.875rem", lineHeight: 1.75 }}>Provided intensive nursing care for post-cardiac surgery patients, managing ventilators, arterial lines, and chest tubes in high-pressure environments.</p>
                  <p style={{ color: text2, fontSize: "0.875rem", lineHeight: 1.75 }}>Specialized in emergency resuscitation and infection control protocols while maintaining accurate surgical documentation.</p>
                </div>
                <div style={{ paddingTop: 24, borderTop: `1px solid ${border2}`, display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Critical Care","Ventilator Management"].map(b => (
                    <span key={b} style={{ fontSize: "0.625rem", fontWeight: 900, padding: "4px 12px", background: D ? "rgba(49,46,129,.3)" : "#eef2ff", color: D ? "#a5b4fc" : "#4338ca", borderRadius: 6, textTransform: "uppercase" }}>{b}</span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Card 3 – Teacher */}
            <Reveal delay={0.2}>
              <div style={{ background: bgCard, borderRadius: 40, border: `1px solid ${border1}`, padding: "32px 40px", boxShadow: "0 1px 3px rgba(0,0,0,.1)", transition: "all .5s" }} className="card-hover">
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", marginBottom: 32, gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div style={{ width: 64, height: 64, background: "#d97706", borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0 }}>
                      <Icon.BookOpen size={32} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: "1.5rem", fontWeight: 900, color: text1 }}>English Teacher (Secondary)</h3>
                      <p style={{ color: text2, fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>V/Nelukkulam Tamil Maha Vidiyalayam</p>
                    </div>
                  </div>
                  <span style={{ padding: "8px 20px", background: D ? "rgba(120,53,15,.3)" : "#fffbeb", color: D ? "#fcd34d" : "#b45309", borderRadius: 9999, fontSize: "0.75rem", fontWeight: 900, textTransform: "uppercase" }}>2019</span>
                </div>
                <p style={{ color: text2, fontSize: "0.875rem", lineHeight: 1.75, maxWidth: 640 }}>
                  Focused on improving students' speaking, reading, writing, and listening skills through communicative teaching methods and personalized mentorship.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
        <style>{`@media(max-width:640px){.resp-1col{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── CLINICAL MASTERY – CATEGORY CARDS ── */}
      <section id="clinical-mastery" style={{ padding: "96px 16px", background: D ? "#0f172a" : "#f1f5f9" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <h2 style={{ fontSize: "clamp(1.5rem,3vw,1.875rem)", fontWeight: 800, color: text1, textTransform: "uppercase", letterSpacing: "-0.025em" }}>
                Clinical Mastery & Technical Inventory
              </h2>
              <div style={{ width: 64, height: 4, background: "#2563eb", margin: "16px auto 0", borderRadius: 2 }} />
            </div>
          </Reveal>

          {/* ── MACHINE OPERATION CATEGORY CARDS ── */}
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
              <div style={{ width: 44, height: 44, background: D ? "rgba(30,58,138,.4)" : "#dbeafe", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: D ? "#60a5fa" : "#2563eb" }}><Icon.Cpu /></span>
              </div>
              <div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: text1 }}>Machine Operation</h3>
                <p style={{ fontSize: "0.78rem", color: text2, marginTop: 2 }}>Medical devices & equipment proficiency</p>
              </div>
              <div style={{ marginLeft: "auto", background: D ? "rgba(30,58,138,.25)" : "#dbeafe", color: D ? "#60a5fa" : "#1d4ed8", fontSize: "0.72rem", fontWeight: 700, padding: "4px 12px", borderRadius: 9999, border: `1px solid ${D ? "rgba(96,165,250,.3)" : "#bfdbfe"}` }}>
                12 Devices
              </div>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 14, marginBottom: 52 }}>
            {[
              { ic: <Icon.Monitor />,       name: "Cardiac Monitor",         color: "#3b82f6", bg: D ? "rgba(59,130,246,.12)" : "#eff6ff",  border: D ? "rgba(59,130,246,.25)" : "#bfdbfe" },
              { ic: <Icon.LayoutGrid />,    name: "Multi Parameter Monitor", color: "#8b5cf6", bg: D ? "rgba(139,92,246,.12)" : "#f5f3ff",  border: D ? "rgba(139,92,246,.25)" : "#ddd6fe" },
              { ic: <Icon.Zap />,           name: "Defibrillator Monitor",   color: "#f59e0b", bg: D ? "rgba(245,158,11,.12)" : "#fffbeb",  border: D ? "rgba(245,158,11,.25)" : "#fde68a" },
              { ic: <Icon.Wind />,          name: "Ventilator",              color: "#06b6d4", bg: D ? "rgba(6,182,212,.12)"  : "#ecfeff",  border: D ? "rgba(6,182,212,.25)"  : "#a5f3fc" },
              { ic: <Icon.Droplet />,       name: "Suction Machine",         color: "#3b82f6", bg: D ? "rgba(59,130,246,.12)" : "#eff6ff",  border: D ? "rgba(59,130,246,.25)" : "#bfdbfe" },
              { ic: <Icon.Heart size={16}/>,name: "IABP Machine",            color: "#ef4444", bg: D ? "rgba(239,68,68,.12)"  : "#fef2f2",  border: D ? "rgba(239,68,68,.25)"  : "#fecaca" },
              { ic: <Icon.Flame />,         name: "Autoclave Machine",       color: "#f97316", bg: D ? "rgba(249,115,22,.12)" : "#fff7ed",  border: D ? "rgba(249,115,22,.25)" : "#fed7aa" },
              { ic: <Icon.Gauge />,         name: "Sphygmomanometer",        color: "#10b981", bg: D ? "rgba(16,185,129,.12)" : "#f0fdf4",  border: D ? "rgba(16,185,129,.25)" : "#a7f3d0" },
              { ic: <Icon.Syringe />,       name: "Infusion Pump",           color: "#6366f1", bg: D ? "rgba(99,102,241,.12)" : "#eef2ff",  border: D ? "rgba(99,102,241,.25)" : "#c7d2fe" },
              { ic: <Icon.TestTube />,      name: "Syringe Pump",            color: "#8b5cf6", bg: D ? "rgba(139,92,246,.12)" : "#f5f3ff",  border: D ? "rgba(139,92,246,.25)" : "#ddd6fe" },
              { ic: <Icon.CloudFog />,      name: "Nebulizer Machine",       color: "#06b6d4", bg: D ? "rgba(6,182,212,.12)"  : "#ecfeff",  border: D ? "rgba(6,182,212,.25)"  : "#a5f3fc" },
              { ic: <Icon.ActivitySmall />, name: "Glucometer",              color: "#22c55e", bg: D ? "rgba(34,197,94,.12)"  : "#f0fdf4",  border: D ? "rgba(34,197,94,.25)"  : "#bbf7d0" },
            ].map(({ ic, name, color, bg, border }, i) => (
              <Reveal key={name} delay={i * 0.04}>
                <div
                  style={{ background: bg, border: `1.5px solid ${border}`, borderRadius: 20, padding: "20px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center", cursor: "default", transition: "all .25s", height: "100%" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${color}30`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: D ? "rgba(255,255,255,.06)" : "rgba(255,255,255,.8)", display: "flex", alignItems: "center", justifyContent: "center", color }}>
                    {ic}
                  </div>
                  <span style={{ fontSize: "0.8rem", fontWeight: 600, color: text1, lineHeight: 1.4 }}>{name}</span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* ── CLINICAL COMPETENCIES CATEGORY CARDS ── */}
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
              <div style={{ width: 44, height: 44, background: D ? "rgba(20,83,45,.4)" : "#dcfce7", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: D ? "#4ade80" : "#16a34a" }}><Icon.ClipboardCheck /></span>
              </div>
              <div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: text1 }}>Clinical Competencies</h3>
                <p style={{ fontSize: "0.78rem", color: text2, marginTop: 2 }}>Core nursing skills & certifications</p>
              </div>
              <div style={{ marginLeft: "auto", background: D ? "rgba(20,83,45,.25)" : "#dcfce7", color: D ? "#4ade80" : "#15803d", fontSize: "0.72rem", fontWeight: 700, padding: "4px 12px", borderRadius: 9999, border: `1px solid ${D ? "rgba(74,222,128,.3)" : "#bbf7d0"}` }}>
                9 Skills
              </div>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
            {[
              { label: "Cardiothoracic ICU Experience",             color: "#ef4444", bg: D ? "rgba(239,68,68,.1)"   : "#fef2f2",  border: D ? "rgba(239,68,68,.25)"   : "#fecaca", icon: "🫀" },
              { label: "Critical Thinking & Decision Making",       color: "#8b5cf6", bg: D ? "rgba(139,92,246,.1)" : "#f5f3ff",  border: D ? "rgba(139,92,246,.25)" : "#ddd6fe", icon: "🧠" },
              { label: "Wound Dressing & Post-op Care",             color: "#f97316", bg: D ? "rgba(249,115,22,.1)" : "#fff7ed",  border: D ? "rgba(249,115,22,.25)" : "#fed7aa", icon: "🩹" },
              { label: "Health Promotion & Patient Education",      color: "#06b6d4", bg: D ? "rgba(6,182,212,.1)"  : "#ecfeff",  border: D ? "rgba(6,182,212,.25)"  : "#a5f3fc", icon: "💡" },
              { label: "Vital Signs Monitoring & Clinical Assessment", color: "#3b82f6", bg: D ? "rgba(59,130,246,.1)" : "#eff6ff", border: D ? "rgba(59,130,246,.25)" : "#bfdbfe", icon: "📊" },
              { label: "Cardiac Life Support Certification",        color: "#22c55e", bg: D ? "rgba(34,197,94,.1)"  : "#f0fdf4",  border: D ? "rgba(34,197,94,.25)"  : "#bbf7d0", icon: "❤️" },
              { label: "Intravenous Therapy Administration",        color: "#6366f1", bg: D ? "rgba(99,102,241,.1)" : "#eef2ff",  border: D ? "rgba(99,102,241,.25)" : "#c7d2fe", icon: "💉" },
              { label: "Medical Documentation & Quality Improvement",color: "#f59e0b",bg: D ? "rgba(245,158,11,.1)" : "#fffbeb",  border: D ? "rgba(245,158,11,.25)" : "#fde68a", icon: "📋" },
              { label: "Surgical Assistance & Discharge Planning",  color: "#10b981", bg: D ? "rgba(16,185,129,.1)" : "#f0fdf4",  border: D ? "rgba(16,185,129,.25)" : "#a7f3d0", icon: "🏥" },
            ].map(({ label, color, bg, border, icon }, i) => (
              <Reveal key={label} delay={i * 0.05}>
                <div
                  style={{ background: bg, border: `1.5px solid ${border}`, borderRadius: 20, padding: "20px 18px", display: "flex", alignItems: "center", gap: 14, cursor: "default", transition: "all .25s", height: "100%" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 8px 20px ${color}25`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: D ? "rgba(255,255,255,.06)" : "rgba(255,255,255,.85)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", flexShrink: 0 }}>
                    {icon}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontSize: "0.85rem", fontWeight: 600, color: text1, lineHeight: 1.4 }}>{label}</span>
                    <div style={{ width: 28, height: 2.5, background: color, borderRadius: 2 }} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERTISE OVERVIEW (BENTO) ── */}
      <section id="skills" style={{ padding: "96px 16px", background: bg2 }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <h2 style={{ fontSize: "clamp(1.5rem,3vw,1.875rem)", fontWeight: 800, color: text1 }}>Expertise Overview</h2>
              <div style={{ width: 64, height: 4, background: "#2563eb", margin: "16px auto 0", borderRadius: 2 }} />
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gridTemplateRows: "auto auto", gap: 16 }} className="bento-grid">
            {/* Core Clinical Excellence – col-span-2 */}
            <Reveal>
              <div style={{ background: D ? "#1e293b" : "#f8fafc", padding: 32, borderRadius: 32, border: `1px solid ${D ? "#334155" : "#e2e8f0"}`, transition: "all .3s" }} className="card-hover">
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                  <div style={{ padding: 12, background: D ? "rgba(30,58,138,.4)" : "#dbeafe", borderRadius: 16 }}>
                    <span style={{ color: D ? "#60a5fa" : "#2563eb" }}><Icon.Stethoscope /></span>
                  </div>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: text1 }}>Core Clinical Excellence</h3>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 32px" }} className="resp-1col">
                  <SkillBar label="Cardiothoracic Care" levelLabel="Expert"   pct={95} dark={D} />
                  <SkillBar label="Wound & Surgical Care" levelLabel="Advanced" pct={85} dark={D} />
                  <SkillBar label="IV Therapy"           levelLabel="Expert"   pct={90} dark={D} />
                  <SkillBar label="ECG Interpretation"   levelLabel="Expert"   pct={92} dark={D} />
                </div>
              </div>
            </Reveal>

            {/* Patient Centered */}
            <Reveal delay={0.1}>
              <div style={{ background: D ? "#1d4ed8" : "#2563eb", padding: 32, borderRadius: 32, color: "#fff", boxShadow: "0 20px 25px -5px rgba(37,99,235,.4)", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 200 }} className="card-hover">
                <span style={{ opacity: 0.5 }}><Icon.Heart size={32} /></span>
                <div>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: 8 }}>Patient Centered</h3>
                  <p style={{ color: "#bfdbfe", fontSize: "0.875rem", lineHeight: 1.75 }}>Combining clinical precision with emotional support for holistic recovery.</p>
                </div>
              </div>
            </Reveal>

            {/* Communication */}
            <Reveal delay={0.05}>
              <div style={{ background: D ? "#0f172a" : "#1e293b", padding: 32, borderRadius: 32, color: "#fff" }} className="card-hover">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <span style={{ color: "#60a5fa" }}><Icon.Mic /></span>
                  <h3 style={{ fontWeight: 700 }}>Communication</h3>
                </div>
                <p style={{ color: "#94a3b8", fontSize: "0.875rem", lineHeight: 1.75 }}>Fluent in English, Tamil, and Sinhala.</p>
              </div>
            </Reveal>

            {/* Analytical Mindset */}
            <Reveal delay={0.1}>
              <div style={{ background: D ? "rgba(20,83,45,.1)" : "#f0fdf4", padding: 32, borderRadius: 32, border: `1px solid ${D ? "rgba(20,83,45,.3)" : "#dcfce7"}` }} className="card-hover">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, color: D ? "#4ade80" : "#15803d" }}>
                  <Icon.BarChart />
                  <h3 style={{ fontWeight: 700 }}>Analytical Mindset</h3>
                </div>
                <p style={{ color: text2, fontSize: "0.875rem", lineHeight: 1.75 }}>
                  Precision from <strong style={{ color: text1 }}>Quantity Surveying</strong> background.
                </p>
              </div>
            </Reveal>

            {/* Quick Inventory */}
            <Reveal delay={0.15}>
              <div style={{ background: bgCard, padding: 32, borderRadius: 32, border: `1px solid ${border1}` }} className="card-hover">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                  <span style={{ color: D ? "#60a5fa" : "#2563eb" }}><Icon.ActivitySmall /></span>
                  <h3 style={{ fontWeight: 700, color: text1 }}>Quick Inventory</h3>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["IABP","Ventilator"].map(b => (
                    <span key={b} style={{ padding: "4px 8px", background: D ? "#1e293b" : "#f1f5f9", color: D ? "#94a3b8" : "#475569", fontSize: "0.625rem", borderRadius: 8, fontWeight: 700, textTransform: "uppercase" }}>{b}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <style>{`@media(max-width:700px){.bento-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" style={{ padding: "96px 16px", background: bg2 }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <h2 style={{ fontSize: "clamp(1.5rem,3vw,1.875rem)", fontWeight: 800, color: text1, textTransform: "uppercase" }}>Academic Background</h2>
              <div style={{ width: 64, height: 4, background: "#2563eb", margin: "16px auto 0", borderRadius: 2 }} />
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }} className="resp-1col">
            {[
              { iconBg: D?"rgba(30,58,138,.3)":"#dbeafe", iconColor: D?"#60a5fa":"#2563eb", Icon_: Icon.GraduationCap, year: "2020 - 2023", yearColor: D?"#60a5fa":"#2563eb", title: "Diploma in General Nursing", inst: "College of Nursing Vavuniya" },
              { iconBg: D?"rgba(20,83,45,.3)":"#dcfce7", iconColor: D?"#4ade80":"#16a34a", Icon_: Icon.Calculator, year: "2018", yearColor: D?"#4ade80":"#16a34a", title: "Certificate in Quantity Surveying", inst: "CADD Centre Lanka Pvt Ltd" },
            ].map(({ iconBg, iconColor, Icon_, year, yearColor, title, inst }) => (
              <Reveal key={title}>
                <div style={{ background: D ? "#0f172a" : "#f8fafc", padding: 32, borderRadius: 24, border: `1px solid ${border1}` }} className="card-hover">
                  <div style={{ width: 48, height: 48, background: iconBg, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, color: iconColor }}>
                    <Icon_ />
                  </div>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: yearColor, textTransform: "uppercase" }}>{year}</span>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: 8, marginBottom: 4, color: text1 }}>{title}</h3>
                  <p style={{ color: text2, fontSize: "0.875rem" }}>{inst}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY ── */}
      <section id="community" style={{ padding: "96px 16px", background: D ? "#0f172a" : "#f8fafc" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <h2 style={{ fontSize: "clamp(1.75rem,4vw,2.25rem)", fontWeight: 900, color: text1, textTransform: "uppercase" }}>
                Community <span style={{ color: D ? "#60a5fa" : "#2563eb" }}>Involvement</span>
              </h2>
              <div style={{ width: 64, height: 4, background: "#2563eb", margin: "16px auto 0", borderRadius: 2 }} />
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }} className="resp-1col">
            {[
              { iconBg:"rgba(59,130,246,0.15)", iconBorder:"rgba(96,165,250,0.3)", iconColor:"#60a5fa", glowColor:"rgba(59,130,246,0.15)", borderColor:"rgba(96,165,250,0.2)", Icon_: Icon.Users,         label: "Member of Health Care Society" },
              { iconBg:"rgba(239,68,68,0.12)",  iconBorder:"rgba(248,113,113,0.3)", iconColor:"#f87171", glowColor:"rgba(239,68,68,0.12)",  borderColor:"rgba(248,113,113,0.2)", Icon_: Icon.HeartHandshake, label: "Member of Christian Health Care Fellowship" },
              { iconBg:"rgba(74,222,128,0.12)",  iconBorder:"rgba(74,222,128,0.3)",  iconColor:"#4ade80", glowColor:"rgba(74,222,128,0.12)",  borderColor:"rgba(74,222,128,0.2)",  Icon_: Icon.Award,         label: "Member of Sri Lanka Nurses Association" },
            ].map(({ iconBg, iconBorder, iconColor, glowColor, borderColor, Icon_, label }) => (
              <Reveal key={label}>
                <div style={{
                  background: D?"rgba(255,255,255,0.04)":"rgba(255,255,255,0.55)",
                  backdropFilter:"blur(24px)", WebkitBackdropFilter:"blur(24px)",
                  border:`1px solid ${borderColor}`,
                  borderRadius:28, padding:"36px 28px",
                  boxShadow: D
                    ? `0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 40px ${glowColor}`
                    : `0 8px 32px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.95), 0 0 40px ${glowColor}`,
                  textAlign:"center", transition:"all .3s", position:"relative", overflow:"hidden",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.borderColor=iconColor; e.currentTarget.style.boxShadow=D?`0 20px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 60px ${glowColor}`:`0 20px 40px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,1), 0 0 60px ${glowColor}`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.borderColor=borderColor; e.currentTarget.style.boxShadow=D?`0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 40px ${glowColor}`:`0 8px 32px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.95), 0 0 40px ${glowColor}`; }}>

                  {/* top glass sheen */}
                  <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background: D?"rgba(255,255,255,0.08)":"rgba(255,255,255,1)", borderRadius:"28px 28px 0 0" }}/>
                  {/* subtle inner glow at bottom */}
                  <div style={{ position:"absolute", bottom:0, left:"20%", right:"20%", height:40, background:`radial-gradient(ellipse, ${glowColor} 0%, transparent 70%)`, filter:"blur(8px)", borderRadius:"0 0 28px 28px" }}/>

                  <div style={{ width:60, height:60, background:iconBg, border:`1.5px solid ${iconBorder}`, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", color:iconColor, backdropFilter:"blur(8px)", boxShadow:`0 4px 16px ${glowColor}` }}>
                    <Icon_ />
                  </div>
                  <h3 style={{ fontSize:"1rem", fontWeight:700, color:text1, lineHeight:1.5 }}>{label}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "96px 16px", background: bg2, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 384, height: 384, background: D ? "rgba(30,58,138,.1)" : "rgba(219,234,254,.3)", borderRadius: "50%", transform: "translate(50%,-50%)", filter: "blur(64px)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 384, height: 384, background: D ? "rgba(20,83,45,.1)" : "rgba(220,252,231,.3)", borderRadius: "50%", transform: "translate(-50%,50%)", filter: "blur(64px)" }} />

        {/* Animated nurse SVG */}
        <div style={{ position: "absolute", top: "50%", left: "25%", transform: "translateY(-50%)", opacity: D ? 0.18 : 0.05, pointerEvents: "none", userSelect: "none", zIndex: 0 }} className="md-hidden">
          <svg width="600" height="400" viewBox="0 0 250 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: text1 }}>
            <rect x="0" y="160" width="250" height="40" fill="currentColor" opacity="0.05"/>
            <g><rect x="20" y="130" width="100" height="30" rx="4" stroke="currentColor" strokeWidth="2"/><path d="M20 135H120M30 130V160M110 130V160" stroke="currentColor" strokeWidth="2"/><rect x="25" y="120" width="90" height="10" rx="2" fill="currentColor" opacity="0.1"/><circle cx="105" cy="115" r="10" stroke="currentColor" strokeWidth="1.5"/><path d="M35 125C35 110 55 110 95 120" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></g>
            <g className="monitoring-meter-stand"><rect x="165" y="60" width="15" height="100" rx="2" stroke="currentColor" strokeWidth="1.5"/><rect className="meter-bar" x="168" y="70" width="3" height="15" fill="#3b82f6" opacity="0.8"/><rect className="meter-bar" x="174" y="85" width="3" height="12" fill="#22c55e" opacity="0.8" style={{animationDelay:"-0.5s"}}/><rect className="meter-bar" x="168" y="105" width="9" height="4" fill="#ef4444" opacity="0.8" style={{animationDelay:"-1s"}}/><circle className="indicator-light" cx="172.5" cy="65" r="1.5" fill="#22c55e"/><circle className="indicator-light" cx="172.5" cy="150" r="1.5" fill="#3b82f6" style={{animationDelay:"0.5s"}}/></g>
            <g className="monitor"><rect x="185" y="75" width="55" height="45" rx="4" stroke="currentColor" strokeWidth="2"/><rect x="190" y="80" width="45" height="35" rx="2" fill="#000" opacity="0.1"/><path className="heartbeat-path" d="M190 97H200L205 85L210 110L220 93L230 97H235" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g>
            <g className="iv-stand"><path d="M10 40V160M5 40H15" stroke="currentColor" strokeWidth="2"/><rect x="5" y="60" width="10" height="15" rx="2" stroke="currentColor" strokeWidth="1.5"/><circle className="iv-drop" cx="10" cy="75" r="1.5" fill="#3b82f6"/></g>
            <g className="nurse-torso-anim"><path d="M130 160V140C130 120 150 105 170 105H180V160" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.05"/><g className="nurse-head-anim"><circle cx="155" cy="55" r="18" stroke="currentColor" strokeWidth="2"/><rect x="145" y="32" width="20" height="8" rx="2" fill="currentColor"/><path d="M151 34V38M148 36H154" stroke="white" strokeWidth="1.5"/></g><path className="nurse-pulse-hand" d="M145 85L110 115" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><circle className="nurse-pulse-hand" cx="110" cy="115" r="3" fill="currentColor"/><g className="nurse-writing-hand"><path d="M165 90L190 120" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><rect x="185" y="115" width="20" height="25" rx="2" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="1"/><path d="M188 122H202M188 127H198M188 132H200" stroke="currentColor" strokeWidth="1"/></g></g>
          </svg>
        </div>

        <div style={{ maxWidth: 1152, margin: "0 auto", position: "relative", zIndex: 10 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 64, alignItems: "center" }}>
            {/* Left */}
            <div style={{ flex: 1, minWidth: 280, textAlign: "left" }}>
              <Reveal>
                <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900, color: text1, lineHeight: 1, marginBottom: 24, textTransform: "uppercase" }}>
                  Ready to <br /><span style={{ color: D ? "#60a5fa" : "#2563eb" }}>Collaborate?</span>
                </h2>
                <p style={{ color: text2, fontSize: "1.125rem", lineHeight: 1.75, marginBottom: 32, maxWidth: 448 }}>
                  I am currently available for new clinical opportunities, educational mentorship, and healthcare networking. Let's discuss how my expertise can benefit your team.
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ display: "flex" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", border: `2px solid ${D ? "#1e293b" : "#fff"}`, background: D ? "#1e3a8a" : "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", color: D ? "#60a5fa" : "#1d4ed8", fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase" }}>dj</div>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", border: `2px solid ${D ? "#1e293b" : "#fff"}`, background: D ? "#1e293b" : "#1e293b", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", marginLeft: -8 }}>
                      <Icon.Check />
                    </div>
                  </div>
                  <span style={{ fontSize: "0.875rem", fontWeight: 700, color: text1, textTransform: "uppercase", letterSpacing: "0.1em" }}>Open for opportunities</span>
                </div>
              </Reveal>
            </div>

            {/* Right – full glassmorphism card */}
            <div style={{ flex: 1, maxWidth: 448, minWidth: 280, width: "100%" }}>
              <Reveal delay={0.1}>
                <div style={{
                  background: D ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.25)",
                  backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
                  border: `1px solid ${D ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.6)"}`,
                  padding: 40, borderRadius: 48,
                  boxShadow: D
                    ? "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)"
                    : "0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
                  position: "relative", overflow: "hidden",
                }}>
                  {/* glass sheen top edge */}
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: D ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.95)", borderRadius: "48px 48px 0 0" }} />
                  <div style={{ position: "absolute", top: 0, right: 0, padding: 32, color: "#2563eb", opacity: D ? 0.07 : 0.06 }}>
                    <Icon.Send />
                  </div>
                  <div style={{ position: "relative", zIndex: 1 }}>
                    {/* Direct Contact */}
                    <h4 style={{ fontSize: "0.75rem", fontWeight: 900, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.3em", marginBottom: 16 }}>Direct Contact</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                      {/* Email – glass card */}
                      <a href="mailto:debosugipeter2018@gmail.com"
                        style={{
                          display: "flex", alignItems: "center", gap: 16, textDecoration: "none",
                          background: D ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.45)",
                          backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
                          border: `1px solid ${D ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.7)"}`,
                          borderRadius: 18, padding: "14px 18px",
                          boxShadow: D ? "0 4px 16px rgba(0,0,0,0.2)" : "0 4px 16px rgba(0,0,0,0.06)",
                          transition: "all .25s",
                        }}
                        onMouseEnter={e => { e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.background = D ? "rgba(37,99,235,0.15)" : "rgba(255,255,255,0.75)"; e.currentTarget.style.borderColor = D ? "rgba(96,165,250,0.35)" : "rgba(59,130,246,0.3)"; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.background = D ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.45)"; e.currentTarget.style.borderColor = D ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.7)"; }}>
                        <div style={{ width: 44, height: 44, background: D ? "rgba(37,99,235,0.25)" : "rgba(37,99,235,0.1)", border: `1px solid ${D ? "rgba(96,165,250,0.3)" : "rgba(37,99,235,0.2)"}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: D ? "#60a5fa" : "#2563eb", flexShrink: 0, transition: "all .2s" }}>
                          <Icon.Mail size={20} />
                        </div>
                        <div>
                          <p style={{ fontSize: "0.625rem", fontWeight: 700, color: D ? "#64748b" : "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>Email Address</p>
                          <p style={{ fontSize: "0.875rem", fontWeight: 700, color: text1 }}>debosugipeter2018@gmail.com</p>
                        </div>
                      </a>
                      {/* WhatsApp – glass card */}
                      <a href="https://wa.me/94711106478" target="_blank" rel="noreferrer"
                        style={{
                          display: "flex", alignItems: "center", gap: 16, textDecoration: "none",
                          background: D ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.45)",
                          backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
                          border: `1px solid ${D ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.7)"}`,
                          borderRadius: 18, padding: "14px 18px",
                          boxShadow: D ? "0 4px 16px rgba(0,0,0,0.2)" : "0 4px 16px rgba(0,0,0,0.06)",
                          transition: "all .25s",
                        }}
                        onMouseEnter={e => { e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.background = D ? "rgba(37,211,102,0.12)" : "rgba(255,255,255,0.75)"; e.currentTarget.style.borderColor = D ? "rgba(37,211,102,0.3)" : "rgba(37,211,102,0.3)"; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.background = D ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.45)"; e.currentTarget.style.borderColor = D ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.7)"; }}>
                        <div style={{ width: 44, height: 44, background: D ? "rgba(37,211,102,0.15)" : "rgba(37,211,102,0.1)", border: `1px solid ${D ? "rgba(37,211,102,0.25)" : "rgba(37,211,102,0.2)"}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", padding: 10, flexShrink: 0, transition: "all .2s", color: "#25D366" }}>
                          <Icon.WhatsAppSmall />
                        </div>
                        <div>
                          <p style={{ fontSize: "0.625rem", fontWeight: 700, color: D ? "#64748b" : "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>WhatsApp</p>
                          <p style={{ fontSize: "0.875rem", fontWeight: 700, color: text1 }}>+94 71 110 6478</p>
                        </div>
                      </a>
                    </div>
                    {/* LinkedIn */}
                    <div style={{ paddingTop: 32, borderTop: `1px solid ${D ? "rgba(51,65,85,.5)" : "rgba(226,232,240,.5)"}` }}>
                      <h4 style={{ fontSize: "0.75rem", fontWeight: 900, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.3em", marginBottom: 16 }}>Professional Link</h4>
                      <a href="https://www.linkedin.com/in/deborah-peter-19496a32b/" target="_blank" rel="noreferrer"
                        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#2563eb", color: "#fff", padding: 20, borderRadius: 16, boxShadow: D ? "none" : "0 10px 15px -3px rgba(37,99,235,.2)", textDecoration: "none", transition: "all .2s" }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#1d4ed8"; e.currentTarget.style.transform = "scale(1.02)"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "#2563eb"; e.currentTarget.style.transform = "scale(1)"; }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                          <Icon.LinkedIn size={24} />
                          <span style={{ fontWeight: 700 }}>Deborah Peter</span>
                        </div>
                        <Icon.ArrowUpRight />
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "40px 16px", background: "#0f172a", color: "#64748b", textAlign: "center", fontSize: "0.875rem", borderTop: "1px solid #1e293b" }}>
        <p>© 2025 Deborah Jebasuhirtha. All rights reserved.</p>
      </footer>
    </div>
  );
}
