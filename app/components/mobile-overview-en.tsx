"use client";

// Phone-only view (max. 760px) of the English overview pages: hero image and a wallet-style card stack.
// The desktop markup stays untouched; mobile-overview.css switches between the two.
import Link from "next/link";
import type { ReactNode } from "react";

export type MobilePage = "produkte" | "leistungen" | "arbeitsweise" | "ueber-uns" | "kontakt";

const heroes: Partial<Record<MobilePage, { src: string; width: string; left: string }>> = {
  "leistungen": { src: "/centofai-services-blue-violet.webp", width: "213%", left: "-104%" },
  "arbeitsweise": { src: "/centofai-workflow-blue-violet.webp", width: "159%", left: "-57%" },
  "ueber-uns": { src: "/centofai-about-blue-violet.webp", width: "217%", left: "-117%" },
};

const heads: Record<MobilePage, [string, string]> = {
  produkte: ["Products by CentofAi", "Digital products that simplify work and everyday life."],
  leistungen: ["Services", "Digital products that solve real problems."],
  arbeitsweise: ["How we work", "From a problem to a working digital solution."],
  "ueber-uns": ["About CentofAi", "Digital solutions. Accelerated by AI. Guided by people."],
  kontakt: ["Project enquiry", "A clear first step for your digital idea."],
};

function Card({ title, tag, icon, open, children }: { title: string; tag?: string; icon?: string; open?: boolean; children: ReactNode }) {
  return <details name="mo-stack" open={open}>
    <summary><span>{icon && <img src={icon} alt="" width="32" height="32" loading="lazy" />}{title}</span>{tag && <small>{tag}</small>}</summary>
    <div className="mo-body">{children}</div>
  </details>;
}

const List = ({ items }: { items: string[] }) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
const Go = ({ href, children }: { href: string; children: ReactNode }) => <Link className="mo-go" href={href}>{children}</Link>;
const Step = ({ no, title, text }: { no: string; title: string; text: string }) => <p><b className="mo-no">{no}</b> <b>{title}</b><br />{text}</p>;

// Decorative placeholders, not screenshots of the apps.
const Art = ({ children }: { children: ReactNode }) => <svg className="mo-art" viewBox="0 0 320 104" aria-hidden="true">{children}</svg>;
const routeArt = <Art><path d="M30 80C80 80 70 30 130 34S190 82 240 60S280 24 292 22" fill="none" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" /><circle cx="30" cy="80" r="7" fill="#2563eb" /><circle cx="292" cy="22" r="7" fill="#db2777" /></Art>;
const barArt = <Art>{[40, 56, 34, 70, 48, 78].map((h, i) => <rect key={h} x={34 + i * 44} y={92 - h} width="18" height={h} rx="4" fill={i % 2 ? "#db2777" : "#0891b2"} />)}</Art>;
const cardArt = <Art><rect x="34" y="16" width="130" height="72" rx="12" fill="#1e1b4b" /><circle cx="62" cy="42" r="12" fill="#fb923c" /><rect x="82" y="36" width="62" height="6" rx="3" fill="#fff" /><rect x="82" y="48" width="42" height="5" rx="2" fill="#a5b4fc" /><rect x="52" y="68" width="92" height="5" rx="2" fill="#a5b4fc" />{Array.from({ length: 49 }, (_, n) => [n % 7, Math.floor(n / 7)]).filter(([x, y]) => (x * 3 + y * 5 + x * y) % 3 !== 1).map(([x, y]) => <rect key={`${x}-${y}`} x={214 + x * 10} y={17 + y * 10} width="9" height="9" fill="#111827" />)}</Art>;
const planArt = <Art>{["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, d) => <text key={day} x={52 + d * 52} y="18" fontSize="11" textAnchor="middle" fill="#475569">{day}</text>)}{Array.from({ length: 15 }, (_, n) => [n % 5, Math.floor(n / 5)]).map(([d, r]) => <rect key={`${d}-${r}`} x={30 + d * 52} y={26 + r * 24} width="46" height="19" rx="6" fill={["#4ade80", "#93c5fd", "#f9a8d4", "#cbd5e1"][(d + r * 2) % 4]} />)}</Art>;

function Cards({ page }: { page: MobilePage }) {
  if (page === "produkte") return <>
    <Card open title="FahrtDoc" tag="In development · iOS & Android" icon="/products/fahrtdoc-icon.png">
      {routeArt}
      <p>Record, categorize and clearly document your trips.</p>
      <List items={["Trip recording", "Private & business categories", "PDF, CSV and email export"]} />
      <Go href="/en/products/fahrtdoc">View FahrtDoc</Go>
    </Card>
    <Card title="DABTLIST" tag="Finance & budget tool" icon="/dabtlist-app-icon.webp">
      {barArt}
      <p>Manage income, expenses, budgets and contracts in one place.</p>
      <List items={["Finances & budgets at a glance", "Receipts, contracts & recurring payments", "PDF and CSV reports"]} />
      <Go href="https://dabtlist.com">View DABTLIST</Go>
    </Card>
    <Card title="Centoly" tag="Digital business card" icon="/centoly-logo.png">
      {cardArt}
      <p>Choose which contact details to share via QR code.</p>
      <List items={["Separate business and personal cards", "Choose details before sharing", "Save contacts via QR code"]} />
      <Go href="/en/discover#centoly-product">View Centoly</Go>
    </Card>
    <Card title="Plalendo" tag="Concept preview" icon="/products/plalendo-icon.png">
      {planArt}
      <p>Organize teams and shift schedules together.</p>
      <List items={["Team overview", "Weekly shift schedule", "Clear staff scheduling"]} />
      <Go href="/en/contact?project=plalendo#contact">Enquire about a project</Go>
    </Card>
  </>;
  if (page === "leistungen") return <>
    <Card open title="Digital tools" tag="Automation">
      <p>Custom tools for better workflows, clear data and recurring tasks.</p>
      <List items={["Internal web tools", "Workflow automation", "AI integration"]} />
      <Go href="/en/start-project/ai-tool">Start an AI tool</Go>
      <Link className="mo-more" href="/en/services/digital-tools">Learn more</Link>
    </Card>
    <Card title="Websites" tag="Web experiences">
      <p>Modern websites that connect brand, content and function.</p>
      <List items={["Business websites", "Landing pages", "Product websites"]} />
      <Go href="/en/start-project/website">Start a website</Go>
      <Link className="mo-more" href="/en/services/websites">Learn more</Link>
    </Card>
    <Card title="Mobile Apps" tag="iOS & Android">
      <p>Intuitive apps from product concept to working application.</p>
      <List items={["Business apps", "Productivity apps", "Service apps"]} />
      <Go href="/en/start-project/mobile-app">Start an app</Go>
      <Link className="mo-more" href="/en/services/mobile-apps">Learn more</Link>
    </Card>
  </>;
  if (page === "arbeitsweise") return <>
    <Card open title="Understand" tag="Steps 1–2">
      <Step no="01" title="Initial consultation & analysis" text="We explore your idea, the problem and its context." />
      <Step no="02" title="Audience & requirements" text="We define users, core features and scope." />
    </Card>
    <Card title="Plan" tag="Steps 3–4">
      <Step no="03" title="Product concept" text="A clear structure with user journeys, features and technical direction." />
      <Step no="04" title="UX- & UI-Design" text="A clear, responsive interface." />
    </Card>
    <Card title="Develop" tag="Steps 5–6">
      <Step no="05" title="AI-assisted development" text="AI accelerates research, implementation and documentation." />
      <Step no="06" title="Human quality review" text="Functionality, content and technology are carefully checked." />
    </Card>
    <Card title="Launch" tag="Steps 7–8">
      <Step no="07" title="Testing & launch" text="We test devices, workflows and content." />
      <Step no="08" title="Support & further development" text="Learn from experience and improve features." />
    </Card>
  </>;
  if (page === "ueber-uns") return <>
    <Card open title="Our approach" tag="Purpose before technology">
      <p>Technology is valuable when it solves a real problem better.</p>
      <List items={["Purpose before technology", "Clarity in design", "Quality in every detail"]} />
    </Card>
    <Card title="AI + Human" tag="Working together">
      <p><b>What AI accelerates</b></p>
      <List items={["Research and analysis", "Ideas and alternatives", "Development and optimization"]} />
      <p><b>What people ensure</b></p>
      <List items={["Strategic decisions", "Quality and clarity", "Responsibility and trust"]} />
    </Card>
    <Card title="What we stand for" tag="4 principles">
      <List items={["Clarity", "Responsibility", "Reliability", "Continuous improvement"]} />
    </Card>
    <Card title="Your project" tag="Moving forward together">
      <p>Tell us briefly about it. We usually reply within 1–2 working days.</p>
      <Go href="/en/start-project">Start a project</Go>
    </Card>
  </>;
  return <>
    <Card title="1 · Choose a service">
      <div className="mo-chips"><Link href="/en/start-project/website">Website</Link><Link href="/en/start-project/mobile-app">App</Link><Link href="/en/start-project/ai-tool">AI tool</Link><Link href="/en/start-project">Existing product</Link></div>
    </Card>
    <Card open title="2 · Describe your project">
      <p>Briefly describe your goal, the problem and your desired outcome.</p>
      <a className="mo-go" href="#contact">Go to the contact form</a>
    </Card>
    <Card title="3 · Receive a response">
      <List items={["Free initial consultation", "Usually a reply within 1–2 working days", "Confidential handling"]} />
    </Card>
  </>;
}

export default function MobileOverviewEnglish({ page }: { page: MobilePage }) {
  const hero = heroes[page];
  const [eyebrow, title] = heads[page];
  return <div className="mo">
    {hero && <div className="mo-hero" aria-hidden="true"><img src={hero.src} alt="" style={{ width: hero.width, left: hero.left }} /></div>}
    <div className="mo-head"><span>{eyebrow}</span><div role="heading" aria-level={1}>{title}</div></div>
    <div className="mo-stack"><Cards page={page} /></div>
    {page === "arbeitsweise" && <Link className="mo-go mo-outline" href="/en/start-project">Start a project</Link>}
  </div>;
}
