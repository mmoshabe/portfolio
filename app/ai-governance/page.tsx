import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, BookOpen, EyeOff, FileCheck2, KeyRound, Mail, ScrollText, ShieldBan, Workflow } from "lucide-react";
import Reveal from "@/components/Reveal";
import { GithubIcon } from "@/components/Icons";
import { site } from "@/lib/data";

const REPO = "https://github.com/mmoshabe/ai-governance-kit";
const doc = (path: string) => `${REPO}/blob/main/${path}`;

export const metadata: Metadata = {
  title: "AI governance you can enforce · Nephtally Moshabeshe",
  description:
    "A data-protection gateway for AI tools, controls as code mapped to POPIA, GDPR, HIPAA, PCI DSS, ISO 27001 and SOC 2, and a verified team training pack.",
};

const metrics = [
  { value: "8/8", label: "automated controls passing, with dated evidence" },
  { value: "6", label: "frameworks mapped to one control set" },
  { value: "20+", label: "AI-generated legal errors caught before training" },
  { value: "100%", label: "recall on 415 test messages, every data class" },
];

const gateway = [
  { icon: ShieldBan, title: "Blocks", text: "Card numbers, API keys and health information never reach the AI, unless an approved, unexpired use case allows health data." },
  { icon: EyeOff, title: "Masks and restores", text: "SA ID, US SSN, UK NI, Australian TFN, Canadian SIN and Aadhaar numbers, IBANs, emails and phones become tokens like [EMAIL_1] before the prompt leaves, and are put back in the reply." },
  { icon: FileCheck2, title: "Checks the reply", text: "Card numbers or keys the model writes itself are redacted before anyone sees them." },
  { icon: ScrollText, title: "Tamper-evident audit", text: "A hash-chained log of every decision, with counts and classes only, never the values. Editing a line is detected." },
  { icon: Workflow, title: "Works with no-code", text: "n8n, Make and Zapier call /v1/scan before sending text anywhere; coding agents just change their base URL." },
  { icon: KeyRound, title: "Keys stay central", text: "Staff and automations get gateway tokens. The provider key lives in one place, so leaving staff take nothing with them." },
];

const corrections = [
  ["Detect card numbers as any 13-19 digit Luhn-valid number", "Every valid South African ID number passes Luhn: that detector blocks ordinary ID numbers as card data. The gateway tells them apart, and a test proves it."],
  ["Cite PCI DSS 6.4 for card data in AI tools", "6.4 covers public-facing web apps. The requirement is 12.10.7: what to do when a card number turns up where it shouldn't."],
  ["Removing name, DOB, phone and SSN de-identifies health data (HIPAA)", "Safe Harbor needs all 18 identifiers removed, and no actual knowledge that the rest could identify the person."],
  ["Report POPIA breaches to the Regulator by email", "Mandatory through the Information Regulator's eServices portal since 1 April 2025."],
  ["South Africa's AI policy is on its way", "The Draft National AI Policy was withdrawn on 26 April 2026, over fictitious, apparently AI-generated citations."],
];

const modules = [
  ["00", "Start here", "Learning paths by role and the five rules", "docs/00-start-here.md"],
  ["01", "AI governance foundations", "Five pillars, how the frameworks fit, South Africa's position", "docs/01-ai-governance-foundations.md"],
  ["02", "Which laws and standards apply", "POPIA, GDPR, HIPAA, PCI DSS, ISO 27001, SOC 2, AI frameworks, myths corrected", "docs/02-which-laws-and-standards-apply.md"],
  ["03", "Data classification and safe AI use", "Four classes, what may go into which AI tool, a decision tree", "docs/03-data-classification-and-safe-ai-use.md"],
  ["04", "Rules for coding agents and no-code builders", "A ready-to-use AGENTS.md and an n8n/Make/Zapier procedure", "docs/04-rules-for-ai-coding-agents-and-no-code-builders.md"],
  ["05", "POPIA and AI readiness checklist", "Information Officer, providers, transfers, automated decisions", "docs/05-popia-ai-readiness-checklist.md"],
  ["06", "Impact assessment for AI", "Template plus a completed PIIA for a clinical-coding assistant", "docs/06-piia-template-for-ai-systems.md"],
  ["07", "Incident response playbook", "First hour, containment, and the deadline under each law", "docs/07-incident-response-playbook.md"],
  ["08", "Post-incident report", "Template plus a completed, blameless example", "docs/08-post-incident-report-template.md"],
  ["09", "Scenarios and exercises", "12 scenarios, a quiz, a tabletop script, every answer key", "docs/09-scenarios-exercises-and-answers.md"],
  ["10", "Certification and compliance programmes", "SOC 2, ISO 27001, PCI DSS, HIPAA, GDPR: who decides, the route, the systems needed", "docs/10-certification-and-compliance-programmes.md"],
  ["11", "Global compliance atlas", "EU, UK, US, Australia, Canada and more: breach deadlines, government supplier schemes, NGO work, AI rules", "docs/11-global-compliance-atlas.md"],
];

export default function AiGovernance() {
  return (
    <main>
      <Reveal />
      <nav className="nav shell">
        <a className="brand" href="/">
          <span className="brand-mark">NM</span>
          <span>NEPHTALLY<span className="muted">.DEV</span></span>
        </a>
        <div className="nav-links">
          <a href="#gateway">Gateway</a>
          <a href="#controls">Controls</a>
          <a href="#training">Training pack</a>
          <a href="#verified">Verified</a>
        </div>
        <a className="nav-cta" href={REPO} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
      </nav>

      <section className="section shell" style={{ paddingBottom: 40 }}>
        <a className="text-link" href="/#work"><ArrowLeft size={14} /> Back to all work</a>
        <div className="section-heading" data-reveal style={{ marginTop: 28 }}>
          <div>
            <span className="section-kicker">CASE STUDY · AI GOVERNANCE</span>
            <h2>AI governance you can <span className="gradient-text">enforce, not just write down.</span></h2>
          </div>
          <p>
            Most AI policies live in a PDF. This kit puts the rules where the data flows: a gateway between a team&apos;s AI tools and the
            provider, controls proven by tests, and a POPIA-first training pack people can actually use. Built around a fictional South
            African health-billing company, so POPIA, GDPR, HIPAA, PCI DSS, ISO 27001 and SOC 2 all genuinely apply.
          </p>
        </div>
        <div className="hero-actions" data-reveal>
          <a className="button button-primary" href={REPO} target="_blank" rel="noreferrer"><GithubIcon size={16} /> View the code</a>
          <a className="button button-quiet" href={doc("docs/00-start-here.md")} target="_blank" rel="noreferrer"><BookOpen size={16} /> Read the training pack</a>
        </div>
      </section>

      <section className="metrics shell">
        {metrics.map((m) => <div className="metric" key={m.label}><strong>{m.value}</strong><small>{m.label}</small></div>)}
      </section>

      <section className="section shell" id="gateway">
        <div className="section-heading" data-reveal>
          <div><span className="section-kicker">01 / THE GATEWAY</span><h2>One checkpoint for <span className="gradient-text">every AI call.</span></h2></div>
          <p>Drop-in compatible with the Anthropic API: coding agents, apps and no-code tools change one setting. Deterministic checks (checksums and patterns), so every decision can be explained.</p>
        </div>
        <div className="capability-grid" data-reveal>
          {gateway.map(({ icon: Icon, title, text }, i) => (
            <div className="capability" key={title}>
              <div className="cap-icon"><Icon size={18} /></div>
              <span className="cap-index mono">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="metric-note" style={{ position: "static", marginTop: 16 }}>
          Detector evaluation: 415 generated messages, more than half of them hard negatives (order numbers that look like cards, part numbers shaped like diagnosis codes).
          100% recall for every data class; one false alarm, on the safe side. Names and street addresses aren&apos;t detected: stated as a limit, not hidden.
        </p>
      </section>

      <section className="section section-alt" id="controls">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div><span className="section-kicker">02 / CONTROLS AS CODE</span><h2>One control set, <span className="gradient-text">six frameworks.</span></h2></div>
            <p>14 controls, each mapped to the exact provisions. The 8 technical ones are proven by tests that run on every change and write dated evidence an auditor can read.</p>
          </div>
          <div className="skills-list" data-reveal>
            <div className="skill-row"><h3>Card numbers never reach AI</h3><p>PCI DSS 3.x and 12.10.7 · POPIA s 19 · ISO/IEC 27001 A.8.12 · SOC 2 CC6.7 · automated (4 tests)</p></div>
            <div className="skill-row"><h3>Identifiers masked</h3><p>POPIA s 10, s 19 · GDPR Art 25, 32 · ISO/IEC 27001 A.8.11 · automated (4 tests)</p></div>
            <div className="skill-row"><h3>Health data only for approved use</h3><p>POPIA s 26, 27, 32 · GDPR Art 9 · HIPAA 164.312 · ISO/IEC 27001 A.5.34 · automated (4 tests)</p></div>
            <div className="skill-row"><h3>Tamper-evident audit log</h3><p>ISO/IEC 27001 A.8.15 · SOC 2 CC7.2 · PCI DSS Req 10 · HIPAA 164.312 · automated</p></div>
            <div className="skill-row"><h3>Protection can&apos;t be loosened quietly</h3><p>CI fails if card, credential or health blocking is weakened, or an exception lacks an owner, an impact assessment and an expiry</p></div>
            <div className="skill-row"><h3>Incident response</h3><p>POPIA s 22 via the eServices portal · GDPR Art 33-34 · HIPAA 164.404-410 · PCI DSS 12.10 · procedural, with a playbook and a tabletop exercise</p></div>
          </div>
          <div className="github-strip">
            <div><GithubIcon size={16} /> Full matrix, with every source</div>
            <a href={doc("docs/annex-c-control-matrix.md")} target="_blank" rel="noreferrer">Annexure C <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </section>

      <section className="section shell" id="training">
        <div className="section-heading" data-reveal>
          <div><span className="section-kicker">03 / TRAINING PACK</span><h2>Practical, scenario-based, <span className="gradient-text">and referenced.</span></h2></div>
          <p>Twelve modules and five annexures, as Markdown and as Word files for a shared drive. A South African case company, built for teams serving clients anywhere: a global atlas covers the EU, UK, US, Australia, Canada and more. Every module ends with the exact sources it cites; a test fails if a citation doesn&apos;t resolve.</p>
        </div>
        <div className="skills-list" data-reveal>
          {modules.map(([n, title, text, path]) => (
            <div className="skill-row" key={n}>
              <h3><span className="mono" style={{ color: "var(--cyan)", marginRight: 10 }}>{n}</span><a href={doc(path)} target="_blank" rel="noreferrer">{title}</a></h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt" id="verified">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div><span className="section-kicker">04 / VERIFIED, NOT GENERATED</span><h2>The AI draft was <span className="gradient-text">confidently wrong.</span></h2></div>
            <p>The kit started from an AI chatbot conversation. Before anything reached the training pack, every legal and standards claim was checked against the primary texts. These are five of the 20+ corrections.</p>
          </div>
          <div className="skills-list" data-reveal>
            {corrections.map(([said, truth]) => (
              <div className="skill-row" key={said}><h3>&ldquo;{said}&rdquo;</h3><p>{truth}</p></div>
            ))}
          </div>
          <div className="github-strip">
            <div><GithubIcon size={16} /> All corrections and sources</div>
            <a href={doc("research/verified-facts.md")} target="_blank" rel="noreferrer">verified-facts.md <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </section>

      <section className="section shell" id="applied">
        <div className="section-heading" data-reveal>
          <div><span className="section-kicker">05 / APPLIED TO MY OWN SYSTEMS</span><h2>The same controls, <span className="gradient-text">in the projects themselves.</span></h2></div>
          <p>Each project has a security, privacy and compliance section that describes what the code actually does, and what it doesn&apos;t yet.</p>
        </div>
        <div className="skills-list" data-reveal>
          <div className="skill-row"><h3><a href="https://github.com/mmoshabe/invoice-extractor#security-privacy-and-compliance" target="_blank" rel="noreferrer">Document AI behind the gateway</a></h3><p>Invoices reach the model only under an approved use case with an owner, an impact assessment and an expiry; tested end to end (refused without it, passed with it, both in the audit log). The AI copies fields; code decides; nothing is booked automatically.</p></div>
          <div className="skill-row"><h3><a href="https://github.com/mmoshabe/popia-assistant#security-privacy-and-compliance" target="_blank" rel="noreferrer">RAG that can be audited</a></h3><p>Every statement cites its provision; no source, no answer. The design for client documents: a tenant filter inside retrieval, and deletion by document and by person for erasure requests (POPIA s 24, GDPR Art 17).</p></div>
          <div className="skill-row"><h3><a href={doc("src/govkit/estate.py")} target="_blank" rel="noreferrer">Continuous checks on a real estate</a></h3><p>A read-only scan of a GitHub account or organisation (branch protection, secret scanning, dependency and secret alerts, least-privilege CI tokens, two-factor authentication), mapped to ISO/IEC 27001, SOC 2 and POPIA and written as dated evidence: the job GRC platforms such as Vanta automate.</p></div>
        </div>
        <p className="metric-note" style={{ position: "static", marginTop: 16 }}>
          Running a real tool through the gateway found a real bug: the current Anthropic Python SDK sends its key as a bearer token, which the gateway refused. Fixed, with a test.
        </p>
      </section>

      <section className="contact-section shell" id="contact">
        <div className="contact-card" data-reveal>
          <span className="section-kicker">NEED THIS FOR YOUR TEAM?</span>
          <h2>Governance that holds up <span className="gradient-text">on a Monday morning.</span></h2>
          <p>I can adapt the gateway and the training pack to your stack, your data and your regulators.</p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <a className="button button-primary" href={`mailto:${site.email}`}><Mail size={16} /> Get in touch</a>
            <a className="button button-quiet" href="/#work">See all work <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
