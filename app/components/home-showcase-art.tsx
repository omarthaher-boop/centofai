// Decorative product illustrations for both homepage languages. All names and figures are examples.
import type { CSSProperties } from "react";

export function SceneCards({ language = "de" }: { language?: "de" | "en" }) {
  const t = (de: string, en: string) => language === "de" ? de : en;
  return <>
<div className="hs-slot hs-s1">
<div className="hs-fl" style={{ animationDelay: "-0s", width: "175px", height: "330px", boxSizing: "border-box", padding: "16px", borderRadius: "22px", border: "1px solid #c084fc", background: "linear-gradient(160deg,rgba(124,58,237,0.96),rgba(16,14,40,0.95) 78%)", boxShadow: "0 30px 60px rgba(0,0,0,0.55),0 0 54px rgba(124,58,237,0.65),inset 0 1px 0 rgba(255,255,255,0.28)", display: "flex", flexDirection: "column", gap: "12px" }}>
<div className="hs-glow" style={{ position: "absolute", inset: "-1px", borderRadius: "22px", border: "2px solid #c084fc", boxShadow: "0 0 38px #c084fc", opacity: "0", pointerEvents: "none", animationDelay: "0s" }} />
<div style={{ font: "600 17px 'Sora Variable',sans-serif" }}>{t("1 · Idee", "1 \u00b7 Idea")}</div>
<div style={{ flexGrow: "1", minHeight: "0", overflow: "hidden", borderRadius: "12px" }}>
<div style={{ padding: "14px", borderRadius: "12px", background: "rgba(255,255,255,0.08)", font: "400 14px/1.7 ui-monospace,SFMono-Regular,Menlo,monospace" }}>
<span className="hs-tl" style={{ display: "block", animationDelay: "0.0s" }}>{t("„Meine", "\u201cSee my")}</span>
<span className="hs-tl" style={{ display: "block", animationDelay: "0.4s" }}>{t("Finanzen", "finances")}</span>
<span className="hs-tl" style={{ display: "block", animationDelay: "0.8s" }}>{t("live sehen,", "in real time,")}</span>
<span className="hs-tl" style={{ display: "block", animationDelay: "1.2s" }}>{t("mit", "with a")}</span>
<span className="hs-tl" style={{ display: "block", animationDelay: "1.6s" }}>{t("Prognose.“", "forecast.\u201d")}</span>
</div>
</div>
<div style={{ fontSize: "12px", fontWeight: "600", color: "#c084fc" }}>{t("Mensch", "Human")}</div>
</div>
</div>
<div className="hs-slot hs-s2">
<div className="hs-fl" style={{ animationDelay: "-1.5s", width: "175px", height: "330px", boxSizing: "border-box", padding: "16px", borderRadius: "22px", border: "1px solid #22d3ee", background: "linear-gradient(160deg,rgba(8,145,178,0.96),rgba(16,14,40,0.95) 78%)", boxShadow: "0 30px 60px rgba(0,0,0,0.55),0 0 54px rgba(8,145,178,0.65),inset 0 1px 0 rgba(255,255,255,0.28)", display: "flex", flexDirection: "column", gap: "12px" }}>
<div className="hs-glow" style={{ position: "absolute", inset: "-1px", borderRadius: "22px", border: "2px solid #22d3ee", boxShadow: "0 0 38px #22d3ee", opacity: "0", pointerEvents: "none", animationDelay: "2s" }} />
<div style={{ font: "600 17px 'Sora Variable',sans-serif" }}>{t("2 · Konzept", "2 \u00b7 Concept")}</div>
<div aria-label={t("Planung entsteht", "Planning in progress")} style={{ flexGrow: "1", minHeight: "0", overflow: "hidden", position: "relative" }}>
<div className="hs-node" style={{ position: "absolute", left: "4px", top: "4px", width: "110px", height: "30px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "6px", padding: "0 8px", borderRadius: "9px", border: "1px solid #67e8f9", background: "rgba(8,20,40,0.85)", font: "600 10px 'Inter Variable',sans-serif", animationDelay: "0.0s" }}>
<span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 8px #22d3ee" }} />{t("Bankkonten", "Bank accounts")}</div>
<div className="hs-node" style={{ position: "absolute", left: "29px", top: "52px", width: "110px", height: "30px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "6px", padding: "0 8px", borderRadius: "9px", border: "1px solid #67e8f9", background: "rgba(8,20,40,0.85)", font: "600 10px 'Inter Variable',sans-serif", animationDelay: "0.7s" }}>
<span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 8px #22d3ee" }} />{t("Kategorien", "Categories")}</div>
<div className="hs-node" style={{ position: "absolute", left: "4px", top: "100px", width: "110px", height: "30px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "6px", padding: "0 8px", borderRadius: "9px", border: "1px solid #67e8f9", background: "rgba(8,20,40,0.85)", font: "600 10px 'Inter Variable',sans-serif", animationDelay: "1.4s" }}>
<span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 8px #22d3ee" }} />{t("Regeln & Budget", "Rules & budget")}</div>
<div className="hs-node" style={{ position: "absolute", left: "29px", top: "148px", width: "110px", height: "30px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "6px", padding: "0 8px", borderRadius: "9px", border: "1px solid #67e8f9", background: "rgba(8,20,40,0.85)", font: "600 10px 'Inter Variable',sans-serif", animationDelay: "2.1s" }}>
<span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 8px #22d3ee" }} />{t("Prognose", "Forecast")}</div>
<div className="hs-node" style={{ position: "absolute", left: "4px", top: "196px", width: "110px", height: "30px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "6px", padding: "0 8px", borderRadius: "9px", border: "1px solid #67e8f9", background: "rgba(8,20,40,0.85)", font: "600 10px 'Inter Variable',sans-serif", animationDelay: "2.8s" }}>
<span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 8px #22d3ee" }} />{"Dashboard"}</div>
<svg width="143" height="250" viewBox="0 0 143 250" style={{ position: "absolute", left: "0", top: "0", pointerEvents: "none" }} fill="none" stroke="#22d3ee" strokeWidth="1.6">
<path className="hs-wire" pathLength="100" d="M59 34 C 59 46, 84 40, 84 52" style={{ animationDelay: "0.35s" }} />
<path className="hs-wire" pathLength="100" d="M84 82 C 84 94, 59 88, 59 100" style={{ animationDelay: "1.05s" }} />
<path className="hs-wire" pathLength="100" d="M59 130 C 59 142, 84 136, 84 148" style={{ animationDelay: "1.75s" }} />
<path className="hs-wire" pathLength="100" d="M84 178 C 84 190, 59 184, 59 196" style={{ animationDelay: "2.45s" }} />
</svg>
<div className="hs-ptr" style={{ position: "absolute", left: "0", top: "0", display: "flex", alignItems: "flex-start", gap: "2px" }}>
<svg width="14" height="16" viewBox="0 0 14 16">
<path d="M1 1l11 8-5 1-2 5z" fill="#fff" />
</svg>
<span style={{ marginTop: "9px", padding: "1px 5px", borderRadius: "6px", background: "#c084fc", font: "600 9px 'Inter Variable',sans-serif" }}>{t("Du", "You")}</span>
</div>
</div>
<div style={{ fontSize: "12px", fontWeight: "600", color: "#22d3ee" }}>{t("Mensch", "Human")}</div>
</div>
</div>
<div className="hs-slot hs-s3">
<div className="hs-fl" style={{ animationDelay: "-3s", width: "175px", height: "330px", boxSizing: "border-box", padding: "16px", borderRadius: "22px", border: "1px solid #fb923c", background: "linear-gradient(160deg,rgba(219,39,119,0.96),rgba(16,14,40,0.95) 78%)", boxShadow: "0 30px 60px rgba(0,0,0,0.55),0 0 54px rgba(219,39,119,0.65),inset 0 1px 0 rgba(255,255,255,0.28)", display: "flex", flexDirection: "column", gap: "12px" }}>
<div className="hs-glow" style={{ position: "absolute", inset: "-1px", borderRadius: "22px", border: "2px solid #fb923c", boxShadow: "0 0 38px #fb923c", opacity: "0", pointerEvents: "none", animationDelay: "4s" }} />
<div style={{ font: "600 17px 'Sora Variable',sans-serif" }}>{t("3 · Code", "3 \u00b7 Code")}</div>
<div aria-label={t("Code wird geschrieben", "Writing code")} style={{ flexGrow: "1", minHeight: "0", overflow: "hidden", borderRadius: "12px", background: "rgba(8,10,26,0.88)", border: "1px solid rgba(255,255,255,0.1)" }}>
<div style={{ padding: "6px 8px", borderBottom: "1px solid rgba(255,255,255,0.1)", font: "600 9px 'Inter Variable',sans-serif", color: "#cbd5e1" }}>{"cashflow.ts"}</div>
<div style={{ padding: "8px 7px", font: "500 9.5px/16px ui-monospace,SFMono-Regular,Menlo,monospace", color: "#e2e8f0" }}>
<div className="hs-ty" style={{ animationDelay: "0.00s", whiteSpace: "pre", height: "16px" }}>
<span style={{ color: "#c084fc" }}>{"const"}</span>{" "}<span style={{ color: "#fbbf24" }}>{t("daten", "data")}</span>
<span style={{ color: "#94a3b8" }}>{" ="}</span>
</div>
<div className="hs-ty" style={{ animationDelay: "0.42s", whiteSpace: "pre", height: "16px" }}>{"  "}<span style={{ color: "#c084fc" }}>{"await"}</span>{" bank."}<span style={{ color: "#60a5fa" }}>{t("laden", "load")}</span>
<span style={{ color: "#94a3b8" }}>{"();"}</span>
</div>
<div className="hs-ty" style={{ animationDelay: "0.84s", whiteSpace: "pre", height: "16px" }} />
<div className="hs-ty" style={{ animationDelay: "1.26s", whiteSpace: "pre", height: "16px" }}>
<span style={{ color: "#c084fc" }}>{"const"}</span>{" "}<span style={{ color: "#fbbf24" }}>{"cashflow"}</span>
<span style={{ color: "#94a3b8" }}>{" ="}</span>
</div>
<div className="hs-ty" style={{ animationDelay: "1.68s", whiteSpace: "pre", height: "16px" }}>{"  "}<span style={{ color: "#60a5fa" }}>{t("summe", "sum")}</span>
<span style={{ color: "#94a3b8" }}>{"("}</span>
<span style={{ color: "#fbbf24" }}>{t("daten", "data")}</span>
<span style={{ color: "#94a3b8" }}>{");"}</span>
</div>
<div className="hs-ty" style={{ animationDelay: "2.10s", whiteSpace: "pre", height: "16px" }} />
<div className="hs-ty" style={{ animationDelay: "2.52s", whiteSpace: "pre", height: "16px" }}>
<span style={{ color: "#c084fc" }}>{"function"}</span>{" "}<span style={{ color: "#60a5fa" }}>{t("prognose", "forecast")}</span>
<span style={{ color: "#94a3b8" }}>{"() {"}</span>
</div>
<div className="hs-ty" style={{ animationDelay: "2.94s", whiteSpace: "pre", height: "16px" }}>{"  "}<span style={{ color: "#c084fc" }}>{"return"}</span>{" "}<span style={{ color: "#60a5fa" }}>{"trend"}</span>
<span style={{ color: "#94a3b8" }}>{"("}</span>
</div>
<div className="hs-ty" style={{ animationDelay: "3.36s", whiteSpace: "pre", height: "16px" }}>{"    "}<span style={{ color: "#fbbf24" }}>{"cashflow"}</span>
<span style={{ color: "#94a3b8" }}>{", "}</span>
<span style={{ color: "#4ade80" }}>{"6"}</span>
</div>
<div className="hs-ty" style={{ animationDelay: "3.78s", whiteSpace: "pre", height: "16px" }}>{"  "}<span style={{ color: "#94a3b8" }}>{");"}</span>
</div>
<div className="hs-ty" style={{ animationDelay: "4.20s", whiteSpace: "pre", height: "16px" }}>
<span style={{ color: "#94a3b8" }}>{"}"}</span>
<span className="hs-cur" />
</div>
</div>
</div>
<div style={{ fontSize: "12px", fontWeight: "600", color: "#fb923c" }}>{t("KI", "AI")}</div>
</div>
</div>
<div className="hs-slot hs-s4">
<div className="hs-fl" style={{ animationDelay: "-4.5s", width: "300px", height: "330px", boxSizing: "border-box", padding: "16px", borderRadius: "22px", border: "1px solid #4ade80", background: "linear-gradient(160deg,rgba(5,150,105,0.96),rgba(16,14,40,0.95) 78%)", boxShadow: "0 30px 60px rgba(0,0,0,0.55),0 0 54px rgba(5,150,105,0.65),inset 0 1px 0 rgba(255,255,255,0.28)", display: "flex", flexDirection: "column", gap: "12px" }}>
<div className="hs-glow" style={{ position: "absolute", inset: "-1px", borderRadius: "22px", border: "2px solid #4ade80", boxShadow: "0 0 38px #4ade80", opacity: "0", pointerEvents: "none", animationDelay: "6s" }} />
<div style={{ font: "600 17px 'Sora Variable',sans-serif" }}>{t("4 · Geprüft", "4 \u00b7 Reviewed")}</div>
<div aria-label={t("Finanz-Dashboard mit Beispieldaten", "Finance dashboard with sample data")} style={{ flexGrow: "1", minHeight: "0", overflow: "hidden", borderRadius: "12px", background: "#eef2ff", color: "#111827", padding: "8px", display: "flex", flexDirection: "column", gap: "6px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
<span style={{ font: "700 12px 'Sora Variable',sans-serif" }}>{t("Finanzen · Dezember", "Finances \u00b7 December")}</span>
<span style={{ display: "flex", alignItems: "center", gap: "4px", font: "600 8px 'Inter Variable',sans-serif", color: "#047857" }}>
<span className="hs-pulse" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} />{t("Live · Beispieldaten", "Live \u00b7 Sample data")}</span>
</div>
<div style={{ display: "flex", gap: "6px" }}>
<div style={{ flex: "1", padding: "5px 7px", borderRadius: "8px", background: "#fff", boxShadow: "0 2px 8px rgba(30,27,75,0.1)" }}>
<div style={{ fontSize: "8px", color: "#4b5563" }}>{t("Einnahmen", "Income")}</div>
<div style={{ font: "700 12px 'Sora Variable',sans-serif", color: "#1d4ed8", whiteSpace: "nowrap" }}>{t("48.200 €", "\u20ac48,200")}</div>
</div>
<div style={{ flex: "1", padding: "5px 7px", borderRadius: "8px", background: "#fff", boxShadow: "0 2px 8px rgba(30,27,75,0.1)" }}>
<div style={{ fontSize: "8px", color: "#4b5563" }}>{t("Ausgaben", "Expenses")}</div>
<div style={{ font: "700 12px 'Sora Variable',sans-serif", color: "#be185d", whiteSpace: "nowrap" }}>{t("31.450 €", "\u20ac31,450")}</div>
</div>
<div style={{ flex: "1", padding: "5px 7px", borderRadius: "8px", background: "#fff", boxShadow: "0 2px 8px rgba(30,27,75,0.1)" }}>
<div style={{ fontSize: "8px", color: "#4b5563" }}>{t("Überschuss", "Surplus")}</div>
<div style={{ font: "700 12px 'Sora Variable',sans-serif", color: "#047857", whiteSpace: "nowrap" }}>{t("+16.750 €", "+\u20ac16,750")}</div>
</div>
</div>
<div style={{ padding: "5px 7px", borderRadius: "8px", background: "#fff" }}>
<div style={{ display: "flex", justifyContent: "space-between", fontSize: "8px", color: "#4b5563" }}>
<span>{t("Cashflow und Prognose", "Cash flow and forecast")}</span>
<span style={{ color: "#7c3aed" }}>{t("– – Prognose", "\u2013 \u2013 Forecast")}</span>
</div>
<svg width="248" height="62" viewBox="0 0 248 62" style={{ display: "block" }} fill="none">
<path d="M0 15H248M0 33H248M0 51H248" stroke="#e5e7eb" />
<path className="hs-area" d="M0 50C20 46 30 36 50 39S85 50 105 34S145 30 165 22V62H0Z" fill="rgba(37,99,235,0.14)" />
<path className="hs-draw" pathLength="100" d="M0 50C20 46 30 36 50 39S85 50 105 34S145 30 165 22" stroke="#2563eb" strokeWidth="2.5" />
<path className="hs-area" d="M165 22C190 14 200 20 215 12S238 8 246 5" stroke="#7c3aed" strokeWidth="2" strokeDasharray="4 4" />
<circle className="hs-pulse" cx="165" cy="22" r="3.5" fill="#2563eb" />
</svg>
</div>
<div style={{ display: "flex", gap: "6px", flex: "1", minHeight: "0" }}>
<div style={{ flex: "1", padding: "5px", borderRadius: "8px", background: "#fff", display: "flex", gap: "1px", alignItems: "flex-end" }}>
<div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: "2px", height: "100%" }}>
<div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "48px" }}>
<div className="hs-bar" style={{ width: "6px", height: "28px", borderRadius: "2px", background: "#2563eb", animationDelay: "0.00s" }} />
<div className="hs-bar" style={{ width: "6px", height: "22px", borderRadius: "2px", background: "#f472b6", animationDelay: "0.07s" }} />
</div>
<span style={{ fontSize: "7px", color: "#4b5563" }}>{"Jul"}</span>
</div>
<div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: "2px", height: "100%" }}>
<div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "48px" }}>
<div className="hs-bar" style={{ width: "6px", height: "32px", borderRadius: "2px", background: "#2563eb", animationDelay: "0.15s" }} />
<div className="hs-bar" style={{ width: "6px", height: "27px", borderRadius: "2px", background: "#f472b6", animationDelay: "0.22s" }} />
</div>
<span style={{ fontSize: "7px", color: "#4b5563" }}>{"Aug"}</span>
</div>
<div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: "2px", height: "100%" }}>
<div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "48px" }}>
<div className="hs-bar" style={{ width: "6px", height: "30px", borderRadius: "2px", background: "#2563eb", animationDelay: "0.30s" }} />
<div className="hs-bar" style={{ width: "6px", height: "21px", borderRadius: "2px", background: "#f472b6", animationDelay: "0.37s" }} />
</div>
<span style={{ fontSize: "7px", color: "#4b5563" }}>{"Sep"}</span>
</div>
<div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: "2px", height: "100%" }}>
<div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "48px" }}>
<div className="hs-bar" style={{ width: "6px", height: "39px", borderRadius: "2px", background: "#2563eb", animationDelay: "0.45s" }} />
<div className="hs-bar" style={{ width: "6px", height: "30px", borderRadius: "2px", background: "#f472b6", animationDelay: "0.52s" }} />
</div>
<span style={{ fontSize: "7px", color: "#4b5563" }}>{t("Okt", "Oct")}</span>
</div>
<div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: "2px", height: "100%" }}>
<div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "48px" }}>
<div className="hs-bar" style={{ width: "6px", height: "43px", borderRadius: "2px", background: "#2563eb", animationDelay: "0.60s" }} />
<div className="hs-bar" style={{ width: "6px", height: "29px", borderRadius: "2px", background: "#f472b6", animationDelay: "0.67s" }} />
</div>
<span style={{ fontSize: "7px", color: "#4b5563" }}>{"Nov"}</span>
</div>
<div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: "2px", height: "100%" }}>
<div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "48px" }}>
<div className="hs-bar" style={{ width: "6px", height: "48px", borderRadius: "2px", background: "#2563eb", animationDelay: "0.75s" }} />
<div className="hs-bar" style={{ width: "6px", height: "31px", borderRadius: "2px", background: "#f472b6", animationDelay: "0.82s" }} />
</div>
<span style={{ fontSize: "7px", color: "#4b5563" }}>{t("Dez", "Dec")}</span>
</div>
</div>
<div style={{ width: "96px", padding: "5px", boxSizing: "border-box", borderRadius: "8px", background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
<svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ transform: "rotate(-90deg)" }}>
<circle className="hs-ring" cx="24" cy="24" r="17" pathLength="100" stroke="#7c3aed" strokeWidth="8" style={{ "--l": "52", strokeDasharray: "52 100", strokeDashoffset: "-0" } as CSSProperties} />
<circle className="hs-ring" cx="24" cy="24" r="17" pathLength="100" stroke="#0891b2" strokeWidth="8" style={{ "--l": "28", strokeDasharray: "28 100", strokeDashoffset: "-52" } as CSSProperties} />
<circle className="hs-ring" cx="24" cy="24" r="17" pathLength="100" stroke="#f59e0b" strokeWidth="8" style={{ "--l": "20", strokeDasharray: "20 100", strokeDashoffset: "-80" } as CSSProperties} />
</svg>
<div style={{ fontSize: "7px", lineHeight: "1.35", color: "#4b5563" }}>
<span style={{ color: "#7c3aed" }}>{"●"}</span>{t(" Personal 52 %", " Staff 52%")}<br />
<span style={{ color: "#0891b2" }}>{"●"}</span>{t(" Miete 28 %", " Rent 28%")}<br />
<span style={{ color: "#d97706" }}>{"●"}</span>{t(" Software 20 %", " Software 20%")}</div>
</div>
</div>
</div>
<div style={{ fontSize: "12px", fontWeight: "600", color: "#4ade80" }}>{t("Mensch ✓", "Human \u2713")}</div>
</div>
</div>
</>;
}

export function StatusSteps({ language = "de" }: { language?: "de" | "en" }) {
  const t = (de: string, en: string) => language === "de" ? de : en;
  return <>
<span className="hs-step" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", color: "#c084fc", opacity: "1", animationDelay: "0s" }}>
<span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#c084fc", boxShadow: "0 0 12px #c084fc" }} />{t("Idee erfasst", "Idea captured")}</span>
<span className="hs-step" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", color: "#22d3ee", opacity: "0", animationDelay: "2s" }}>
<span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 12px #22d3ee" }} />{t("Konzept wird geplant …", "Planning the concept \u2026")}</span>
<span className="hs-step" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", color: "#fb923c", opacity: "0", animationDelay: "4s" }}>
<span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#fb923c", boxShadow: "0 0 12px #fb923c" }} />{t("KI schreibt den Code …", "AI is writing the code \u2026")}</span>
<span className="hs-step" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", color: "#4ade80", opacity: "0", animationDelay: "6s" }}>
<span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 12px #4ade80" }} />{t("Von Menschen geprüft ✓", "Reviewed by people \u2713")}</span>
</>;
}

export function AppsArt({ language = "de" }: { language?: "de" | "en" }) {
  const t = (de: string, en: string) => language === "de" ? de : en;
  return <>
<div className="hs-fl" style={{ position: "absolute", left: "52px", top: "22px", width: "146px", height: "272px", boxSizing: "border-box", borderRadius: "28px", border: "5px solid #1f2547", background: "#eef2ff", rotate: "-7deg", overflow: "hidden", boxShadow: "0 24px 44px rgba(0,0,0,.55)", animationDelay: "0s" }}>
<div style={{ position: "absolute", left: "45px", top: "6px", width: "46px", height: "13px", boxSizing: "border-box", borderRadius: "99px", background: "#1f2547" }} />
<div style={{ position: "absolute", left: "12px", top: "30px", width: "200px", font: "600 15px 'Inter Variable',sans-serif", color: "#111827", whiteSpace: "nowrap" }}>{t("Termine", "Appointments")}</div>
<div style={{ position: "absolute", left: "12px", top: "52px", width: "200px", font: "500 10px 'Inter Variable',sans-serif", color: "#4b5563", whiteSpace: "nowrap" }}>{t("Heute", "Today")}</div>
<div style={{ position: "absolute", left: "10px", top: "74px", width: "116px", height: "38px", boxSizing: "border-box", borderRadius: "10px", background: "#fff" }} />
<div style={{ position: "absolute", left: "16px", top: "81px", width: "4px", height: "24px", boxSizing: "border-box", borderRadius: "99px", background: "#7c3aed" }} />
<div style={{ position: "absolute", left: "27px", top: "80px", width: "80px", font: "600 10px 'Inter Variable',sans-serif", color: "#111827", whiteSpace: "nowrap" }}>{"09:00"}</div>
<div style={{ position: "absolute", left: "27px", top: "94px", width: "90px", font: "500 9px 'Inter Variable',sans-serif", color: "#4b5563", whiteSpace: "nowrap" }}>{t("Beratung", "Consultation")}</div>
<div style={{ position: "absolute", left: "10px", top: "120px", width: "116px", height: "38px", boxSizing: "border-box", borderRadius: "10px", background: "#fff" }} />
<div style={{ position: "absolute", left: "16px", top: "127px", width: "4px", height: "24px", boxSizing: "border-box", borderRadius: "99px", background: "#0891b2" }} />
<div style={{ position: "absolute", left: "27px", top: "126px", width: "80px", font: "600 10px 'Inter Variable',sans-serif", color: "#111827", whiteSpace: "nowrap" }}>{"11:30"}</div>
<div style={{ position: "absolute", left: "27px", top: "140px", width: "90px", font: "500 9px 'Inter Variable',sans-serif", color: "#4b5563", whiteSpace: "nowrap" }}>{t("Neukunde", "New client")}</div>
<div style={{ position: "absolute", left: "10px", top: "166px", width: "116px", height: "38px", boxSizing: "border-box", borderRadius: "10px", background: "#fff" }} />
<div style={{ position: "absolute", left: "16px", top: "173px", width: "4px", height: "24px", boxSizing: "border-box", borderRadius: "99px", background: "#db2777" }} />
<div style={{ position: "absolute", left: "27px", top: "172px", width: "80px", font: "600 10px 'Inter Variable',sans-serif", color: "#111827", whiteSpace: "nowrap" }}>{"15:00"}</div>
<div style={{ position: "absolute", left: "27px", top: "186px", width: "90px", font: "500 9px 'Inter Variable',sans-serif", color: "#4b5563", whiteSpace: "nowrap" }}>{t("Nachtermin", "Follow-up")}</div>
<div style={{ position: "absolute", left: "10px", top: "226px", width: "116px", height: "26px", boxSizing: "border-box", borderRadius: "99px", background: "linear-gradient(90deg,#7c3aed,#2563eb)", color: "#fff", font: "600 10px/26px 'Inter Variable',sans-serif", textAlign: "center" }}>{t("Buchen", "Book")}</div>
</div>
<div className="hs-fl" style={{ position: "absolute", left: "198px", top: "40px", width: "146px", height: "272px", boxSizing: "border-box", borderRadius: "28px", border: "5px solid #1f2547", background: "#eef2ff", rotate: "8deg", overflow: "hidden", boxShadow: "0 24px 44px rgba(0,0,0,.55)", animationDelay: "-3s" }}>
<div style={{ position: "absolute", left: "45px", top: "6px", width: "46px", height: "13px", boxSizing: "border-box", borderRadius: "99px", background: "#1f2547" }} />
<div style={{ position: "absolute", left: "12px", top: "30px", width: "200px", font: "600 15px 'Inter Variable',sans-serif", color: "#111827", whiteSpace: "nowrap" }}>{"Fitness"}</div>
<div style={{ position: "absolute", left: "12px", top: "52px", width: "200px", font: "500 10px 'Inter Variable',sans-serif", color: "#4b5563", whiteSpace: "nowrap" }}>{t("Diese Woche", "This week")}</div>
<svg style={{ position: "absolute", left: "23px", top: "74px" }} width="90" height="90" viewBox="0 0 90 90" fill="none">
<circle cx="45" cy="45" r="36" stroke="#dbe1f5" strokeWidth="10" />
<circle cx="45" cy="45" r="36" stroke="#db2777" strokeWidth="10" strokeLinecap="round" strokeDasharray="170 227" transform="rotate(-90 45 45)" />
</svg>
<div style={{ position: "absolute", left: "23px", top: "111px", width: "90px", font: "600 15px 'Inter Variable',sans-serif", color: "#111827", whiteSpace: "nowrap", textAlign: "center" }}>{"75 %"}</div>
<div style={{ position: "absolute", left: "16px", top: "214px", width: "13px", height: "30px", boxSizing: "border-box", borderRadius: "5px", background: "#7c3aed" }} />
<div style={{ position: "absolute", left: "38px", top: "196px", width: "13px", height: "48px", boxSizing: "border-box", borderRadius: "5px", background: "#2563eb" }} />
<div style={{ position: "absolute", left: "60px", top: "222px", width: "13px", height: "22px", boxSizing: "border-box", borderRadius: "5px", background: "#0891b2" }} />
<div style={{ position: "absolute", left: "82px", top: "188px", width: "13px", height: "56px", boxSizing: "border-box", borderRadius: "5px", background: "#7c3aed" }} />
<div style={{ position: "absolute", left: "104px", top: "204px", width: "13px", height: "40px", boxSizing: "border-box", borderRadius: "5px", background: "#db2777" }} />
</div>
</>;
}

export function AiArt({ language = "de" }: { language?: "de" | "en" }) {
  const t = (de: string, en: string) => language === "de" ? de : en;
  return <>
<div style={{ position: "absolute", left: "30px", top: "30px", width: "340px", height: "264px", boxSizing: "border-box", borderRadius: "18px", background: "rgba(12,16,40,.94)", border: "1px solid rgba(34,211,238,.5)", boxShadow: "0 24px 44px rgba(0,0,0,.55)" }} />
<div style={{ position: "absolute", left: "48px", top: "46px", width: "200px", font: "600 13px 'Inter Variable',sans-serif", color: "#67e8f9", whiteSpace: "nowrap" }}>{t("✦ KI-Assistent", "\u2726 AI assistant")}</div>
<div style={{ position: "absolute", left: "30px", top: "74px", width: "340px", height: "1px", boxSizing: "border-box", background: "rgba(255,255,255,.12)" }} />
<div className="hs-msg" style={{ position: "absolute", left: "150px", top: "90px", padding: "9px 13px", borderRadius: "14px 14px 4px 14px", background: "linear-gradient(90deg,#7c3aed,#2563eb)", font: "500 12px 'Inter Variable',sans-serif" }}>{t("Fasse den Vertrag zusammen.", "Summarize the contract.")}</div>
<div className="hs-msg" style={{ position: "absolute", left: "48px", top: "138px", width: "250px", height: "100px", borderRadius: "14px 14px 14px 4px", background: "rgba(255,255,255,.09)", animationDelay: "1s" }}>
<div style={{ position: "absolute", left: "14px", top: "10px", width: "200px", font: "600 12px 'Inter Variable',sans-serif", color: "#fff", whiteSpace: "nowrap" }}>{t("3 wichtige Punkte:", "3 key points:")}</div>
<div style={{ position: "absolute", left: "14px", top: "38px", width: "7px", height: "7px", boxSizing: "border-box", borderRadius: "50%", background: "#22d3ee" }} />
<div style={{ position: "absolute", left: "29px", top: "38px", width: "190px", height: "7px", boxSizing: "border-box", borderRadius: "99px", background: "rgba(255,255,255,.35)" }} />
<div style={{ position: "absolute", left: "14px", top: "58px", width: "7px", height: "7px", boxSizing: "border-box", borderRadius: "50%", background: "#c084fc" }} />
<div style={{ position: "absolute", left: "29px", top: "58px", width: "150px", height: "7px", boxSizing: "border-box", borderRadius: "99px", background: "rgba(255,255,255,.35)" }} />
<div style={{ position: "absolute", left: "14px", top: "78px", width: "7px", height: "7px", boxSizing: "border-box", borderRadius: "50%", background: "#4ade80" }} />
<div style={{ position: "absolute", left: "29px", top: "78px", width: "172px", height: "7px", boxSizing: "border-box", borderRadius: "99px", background: "rgba(255,255,255,.35)" }} />
</div>
<div style={{ position: "absolute", left: "48px", top: "250px", width: "304px", height: "30px", boxSizing: "border-box", borderRadius: "99px", border: "1px solid rgba(255,255,255,.2)", font: "500 11px/28px 'Inter Variable',sans-serif", color: "#94a3b8", paddingLeft: "14px" }}>{t("Frag etwas …", "Ask a question \u2026")}<span className="hs-cur" />
</div>
</>;
}

export function WebArt({ language = "de" }: { language?: "de" | "en" }) {
  const t = (de: string, en: string) => language === "de" ? de : en;
  return <>
<div style={{ position: "absolute", left: "26px", top: "36px", width: "348px", height: "252px", boxSizing: "border-box", borderRadius: "14px", background: "#fff", boxShadow: "0 24px 44px rgba(0,0,0,.55)", overflow: "hidden" }} />
<div style={{ position: "absolute", left: "26px", top: "36px", width: "348px", height: "28px", boxSizing: "border-box", borderRadius: "14px 14px 0 0", background: "#1f2547" }} />
<div style={{ position: "absolute", left: "40px", top: "46px", width: "8px", height: "8px", boxSizing: "border-box", borderRadius: "50%", background: "#f87171" }} />
<div style={{ position: "absolute", left: "53px", top: "46px", width: "8px", height: "8px", boxSizing: "border-box", borderRadius: "50%", background: "#fbbf24" }} />
<div style={{ position: "absolute", left: "66px", top: "46px", width: "8px", height: "8px", boxSizing: "border-box", borderRadius: "50%", background: "#4ade80" }} />
<div style={{ position: "absolute", left: "120px", top: "43px", width: "160px", height: "14px", boxSizing: "border-box", borderRadius: "99px", background: "rgba(255,255,255,.14)" }} />
<div style={{ position: "absolute", left: "38px", top: "76px", width: "324px", height: "108px", boxSizing: "border-box", borderRadius: "10px", background: "linear-gradient(115deg,#1e1b4b,#7c3aed 60%,#db2777)" }} />
<div style={{ position: "absolute", left: "54px", top: "94px", width: "200px", font: "700 19px 'Inter Variable',sans-serif", color: "#fff", whiteSpace: "nowrap" }}>{"Café Morgenrot"}</div>
<div style={{ position: "absolute", left: "54px", top: "122px", width: "200px", font: "500 11px 'Inter Variable',sans-serif", color: "#ede9fe", whiteSpace: "nowrap" }}>{t("Frisch geröstet. Jeden Tag.", "Freshly roasted. Every day.")}</div>
<div style={{ position: "absolute", left: "54px", top: "148px", width: "92px", height: "22px", boxSizing: "border-box", borderRadius: "99px", background: "#fff", color: "#4c1d95", font: "600 10px/22px 'Inter Variable',sans-serif", textAlign: "center" }}>{t("Tisch buchen", "Book a table")}</div>
<svg style={{ position: "absolute", left: "272px", top: "92px" }} width="74" height="74" viewBox="0 0 74 74" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">
<path d="M16 32h36v14a16 16 0 0 1-16 16h-4a16 16 0 0 1-16-16z" />
<path d="M52 36h4a8 8 0 0 1 0 16h-6" />
<path className="hs-steam" d="M26 22c-5-5 5-8 0-14M40 22c-5-5 5-8 0-14" />
</svg>
<div style={{ position: "absolute", left: "38px", top: "194px", width: "102px", height: "52px", boxSizing: "border-box", borderRadius: "8px", background: "#fde68a" }} />
<div style={{ position: "absolute", left: "38px", top: "254px", width: "80px", height: "8px", boxSizing: "border-box", borderRadius: "99px", background: "#cbd5e1" }} />
<div style={{ position: "absolute", left: "38px", top: "268px", width: "56px", height: "8px", boxSizing: "border-box", borderRadius: "99px", background: "#e2e8f0" }} />
<div style={{ position: "absolute", left: "149px", top: "194px", width: "102px", height: "52px", boxSizing: "border-box", borderRadius: "8px", background: "#a7f3d0" }} />
<div style={{ position: "absolute", left: "149px", top: "254px", width: "80px", height: "8px", boxSizing: "border-box", borderRadius: "99px", background: "#cbd5e1" }} />
<div style={{ position: "absolute", left: "149px", top: "268px", width: "56px", height: "8px", boxSizing: "border-box", borderRadius: "99px", background: "#e2e8f0" }} />
<div style={{ position: "absolute", left: "260px", top: "194px", width: "102px", height: "52px", boxSizing: "border-box", borderRadius: "8px", background: "#bfdbfe" }} />
<div style={{ position: "absolute", left: "260px", top: "254px", width: "80px", height: "8px", boxSizing: "border-box", borderRadius: "99px", background: "#cbd5e1" }} />
<div style={{ position: "absolute", left: "260px", top: "268px", width: "56px", height: "8px", boxSizing: "border-box", borderRadius: "99px", background: "#e2e8f0" }} />
</>;
}
