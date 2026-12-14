import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { Download, ExternalLink, MapPin, Mail, Phone } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description:
    "Resume of Jose Paulo Timbang, Full-Stack & AI Developer with 8 years of experience building web apps and AI-powered platforms. Download the PDF.",
  path: "/resume",
});

// scripts/resume/build-docx.mjs reads the arrays and summary below to build the
// downloadable PDF, so keep them plain data (no JSX or function calls inside).
type Project = {
  name: string;
  url?: string;
  period: string;
  points: string[];
  tech: string[];
};
type Job = {
  company: string;
  role: string;
  type: string;
  period: string;
  current: boolean;
  points: string[];
  projects?: Project[];
  tech: string[];
};

const experience = [
  {
    company: "Independent Projects",
    role: "Freelance Full-Stack & AI Developer",
    type: "Freelance",
    period: "2024 - Present",
    current: true,
    points: [
      "Build and deploy full-stack web and AI apps end to end: architecture, APIs, databases, CI/CD, and hosting",
    ],
    projects: [
      {
        name: "Job Finder - Agentic AI Job Search",
        period: "Nov 2026 - Present",
        points: [
          "Built an agentic AI pipeline running daily on GitHub Actions that pulls developer jobs from 8 job boards and APIs",
          "Scores each posting 0-100 against the resume with Gemini (OpenRouter, Groq fallbacks), capped at 45 AI calls a run",
          "Tool-using AI agents research top companies and draft cover letters and interview prep for the admin dashboard",
        ],
        tech: ["Python", "Gemini API", "OpenRouter", "Groq API", "AI Agents", "LLM Tool Use", "Prompt Engineering", "REST APIs", "GitHub Actions"],
      },
      {
        name: "Syrion - Local-First Personal AI Assistant",
        url: "https://github.com/JPTWeb01/syrion-personal-assistant",
        period: "Nov 2026 - Dec 2026",
        points: [
          "Built a privacy-first AI assistant running LLMs on-device with Ollama; cloud models (Groq, Gemini) only with permission",
          "Security-first: passkey (WebAuthn) login, approval for every agent action, hash-chained audit log, threat model",
          "Next.js dashboard with RAG chat over personal notes, specialized agents, and Whisper speech-to-text voice input",
        ],
        tech: ["Python", "FastAPI", "SQLite", "Next.js", "TypeScript", "Tailwind CSS", "Ollama", "Groq API", "Gemini API", "Whisper", "WebAuthn"],
      },
      {
        name: "pamangan.com - AI Recipe Platform",
        url: "https://pamangan.com",
        period: "May 2026 - Present",
        points: [
          "Built an AI recipe platform for a family-owned Kapampangan food business; caches every AI recipe in MongoDB",
          "Gemini with automatic Groq fallback; meal planner with PDF grocery lists, JWT admin dashboard, CSP/HSTS, and CI/CD",
        ],
        tech: ["React", "Python", "Flask", "MongoDB Atlas", "Gemini API", "Groq API", "JWT", "Docker", "Hugging Face Spaces", "GitHub Actions"],
      },
      {
        name: "MyCuddlyCub.ca - E-Commerce Store",
        url: "https://mycuddlycub.ca",
        period: "Nov 2026 - Present",
        points: [
          "Launched a Canadian dropshipping store: headless WooCommerce, static Next.js storefront, Stripe Checkout + webhooks",
          "Custom WordPress plugin for suppliers, order tracking, and auto-rebuilds on catalogue changes via GitHub Actions",
        ],
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "WordPress", "WooCommerce", "PHP", "Stripe API", "Docker", "GitHub Actions"],
      },
      {
        name: "The Playmix Pantry - E-Commerce Store",
        period: "Nov 2026 - Dec 2026",
        points: [
          "Built a headless WooCommerce + Next.js store for a Canadian sensory toy shop, with a custom plugin for Stripe checkout, province-based shipping, and Chit Chats shipments with tracking sync",
        ],
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "WordPress", "WooCommerce", "PHP", "Stripe API", "Docker", "GitHub Actions"],
      },
      {
        name: "josepaulotimbang.com - Portfolio & Admin Dashboard",
        url: "https://josepaulotimbang.com",
        period: "Jun 2026 - Present",
        points: [
          "Rebuilt the portfolio in Next.js 16 with a CodeIgniter 4 REST API and an AI resume chatbot (Flask + Gemini)",
          "JWT-protected admin dashboard with GA4 and Search Console reports, AI chat logs, and Job Finder matches",
        ],
        tech: ["Next.js", "React", "TypeScript", "PHP", "CodeIgniter 4", "MySQL", "Flask", "Gemini API", "JWT", "GA4 Data API", "GitHub Actions"],
      },
      {
        name: "DevQuiz - AI Quiz Platform",
        url: "https://github.com/JPTWeb01/devquiz",
        period: "Jun 2026 - Jul 2026",
        points: [
          "Quiz platform with AI-generated questions and an AI tutor (Groq, Gemini), JWT role-based access, daily scheduling",
        ],
        tech: ["React", "TypeScript", "Vite", "Python", "FastAPI", "SQLAlchemy", "MySQL", "JWT", "Groq API", "Gemini API", "GitHub Actions"],
      },
      {
        name: "FluentPilot - Voice AI English Coach",
        url: "https://github.com/JPTWeb01/fluentpilot",
        period: "Jul 2026",
        points: [
          "Web and mobile voice coach; AI orchestrator falls back across Groq, Gemini, Ollama for chat, speech-to-text, TTS",
        ],
        tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "React", "React Native", "Expo", "Groq API", "Gemini API", "Ollama", "pytest", "Jest"],
      },
      {
        name: "AI Blog Generator - WordPress Plugin",
        url: "https://github.com/JPTWeb01/ai-blog-generator",
        period: "Apr 2026 - Jun 2026",
        points: [
          "WordPress plugin that writes posts with Groq (Llama 3.3 70B) in a React admin and auto-posts daily via WP-Cron",
        ],
        tech: ["PHP", "WordPress", "React", "Webpack", "Groq API", "WP-Cron", "GitHub Actions"],
      },
    ],
    tech: [],
  },
  {
    company: "Savvytech Computer Services",
    role: "Owner / Computer Technician",
    type: "Self-Employed",
    period: "Apr 2020 - Oct 2022",
    current: false,
    points: [
      "Built and repaired custom PCs, performed data recovery, and set up cybersecurity measures for clients",
    ],
    tech: [],
  },
  {
    company: "Carolinas Dream Team",
    role: "Marketing Assistant / Web Designer",
    type: "Remote (USA)",
    period: "Dec 2020 - Apr 2022",
    current: false,
    points: [
      "Updated and customised WordPress websites, ran Mailchimp campaigns, and reported on Google Analytics",
    ],
    tech: [],
  },
  {
    company: "Cyberbacker",
    role: "Web Developer",
    type: "Remote (USA)",
    period: "Jun 2018 - Nov 2020",
    current: false,
    points: [
      "Developed and maintained responsive websites and custom internal management tools",
      "Integrated live chat, social media channels, and SEO strategies to increase engagement",
    ],
    tech: ["PHP", "JavaScript", "HTML", "CSS"],
  },
  {
    company: "Various US Clients",
    role: "Freelance Web Developer",
    type: "Freelance",
    period: "2013 - 2017",
    current: false,
    points: [
      "Built WordPress sites and CodeIgniter apps for US real estate, design, and small business clients, with SEO",
    ],
    tech: [],
  },
] as Job[];

const skills = [
  { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "PHP", "SQL"] },
  { category: "Frontend", items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "shadcn/ui", "Bootstrap", "Vite"] },
  { category: "Mobile", items: ["React Native", "Expo"] },
  { category: "Backend & APIs", items: ["FastAPI", "Flask", "CodeIgniter 4", "REST APIs", "SQLAlchemy", "Pydantic", "WordPress Plugin Development"] },
  { category: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB Atlas", "SQLite", "Redis"] },
  { category: "AI & LLMs", items: ["Google Gemini API", "Groq API", "OpenRouter", "Ollama (local LLMs)", "AI Agents & Tool Use", "LLM Integration", "Multi-Provider Fallback", "Prompt Engineering", "Retrieval-Augmented Generation (RAG)", "Speech-to-Text (Whisper)", "Text-to-Speech"] },
  { category: "E-Commerce & CMS", items: ["WooCommerce", "Stripe Checkout & Webhooks", "Shopify", "WordPress (incl. headless)"] },
  { category: "DevOps & Cloud", items: ["Git", "GitHub Actions", "CI/CD", "Docker", "Docker Compose", "Linux/SSH", "Hostinger", "Render", "Hugging Face Spaces"] },
  { category: "Security", items: ["JWT Authentication", "Passkeys (WebAuthn)", "Security Headers (CSP, HSTS)", "Rate Limiting", "Secret Scanning"] },
  { category: "Testing", items: ["pytest", "Jest"] },
  { category: "SEO & Analytics", items: ["Google Analytics 4", "Google Search Console", "Yoast SEO", "SEMrush"] },
  { category: "Design", items: ["Figma", "Photoshop"] },
];

const certifications = [
  { name: "React Basics", issuer: "Meta / Coursera", year: "2026" },
  { name: "HTML and CSS in Depth", issuer: "Meta / Coursera", year: "2026" },
  { name: "Programming with JavaScript", issuer: "Meta / Coursera", year: "2026" },
  { name: "Version Control", issuer: "Meta / Coursera", year: "2026" },
];

function TechTags({ tech }: { tech: string[] }) {
  if (tech.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-card border border-border text-muted">{t}</span>
      ))}
    </div>
  );
}

function Bullets({ points }: { points: string[] }) {
  return (
    <ul className="space-y-1.5 mb-4">
      {points.map((pt, j) => (
        <li key={j} className="text-sm text-foreground/80 flex gap-2">
          <span className="text-primary mt-1 shrink-0">›</span>{pt}
        </li>
      ))}
    </ul>
  );
}

// The PDF keeps one file name, so browsers reuse an old cached copy after it
// changes. A content hash in the link (computed at build time) forces a fresh download.
const pdfVersion = createHash("sha256")
  .update(readFileSync(path.join(process.cwd(), "public", "jose-paulo-timbang-resume.pdf")))
  .digest("hex")
  .slice(0, 10);
const pdfHref = `/jose-paulo-timbang-resume.pdf?v=${pdfVersion}`;

export default function ResumePage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-24">
      <AnimateIn>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-16">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Jose Paulo Timbang</h1>
            <p className="text-lg text-primary font-medium mb-4">Full-Stack Developer | AI &amp; LLM Applications</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-1.5"><MapPin size={14} />Stittsville (Ottawa), ON, Canada</span>
              <span className="flex items-center gap-1.5"><Phone size={14} />(613) 890-9037</span>
              <span className="flex items-center gap-1.5"><Mail size={14} />contactme@josepaulotimbang.com</span>
              <Link href="https://linkedin.com/in/josepaulotimbang" target="_blank" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <ExternalLink size={14} />linkedin.com/in/josepaulotimbang
              </Link>
              <Link href="https://github.com/JPTWeb01" target="_blank" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <ExternalLink size={14} />github.com/JPTWeb01
              </Link>
            </div>
          </div>
          <a href={pdfHref} target="_blank" rel="noopener"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors glow-primary-sm shrink-0">
            <Download size={15} />Download PDF
          </a>
        </div>
      </AnimateIn>

      <AnimateIn delay={0.05}>
        <section className="mb-14">
          <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-4">Professional Summary</h2>
          <p className="text-foreground/80 leading-relaxed">
            Full-Stack Developer with 8 years of experience building and deploying web applications, now focused on AI-powered
            products. Builds end to end with React, Next.js, TypeScript, Python (FastAPI, Flask), and PHP (WordPress, WooCommerce,
            CodeIgniter), on MySQL, PostgreSQL, and MongoDB with REST APIs. Hands-on LLM integration with Google Gemini, Groq,
            OpenRouter, and local models through Ollama, including agentic AI workflows with tool use, multi-provider fallback, and
            speech-to-text and text-to-speech. Ships with Docker, GitHub Actions CI/CD, JWT and passkey authentication, and a
            security-first approach.
          </p>
        </section>
      </AnimateIn>

      <AnimateIn delay={0.1}>
        <section className="mb-14">
          <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-8">Technical Skills</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((group) => (
              <div key={group.category}>
                <p className="text-xs text-muted uppercase tracking-wider mb-2">{group.category}</p>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="text-sm px-2.5 py-1 rounded-lg bg-card border border-border text-foreground/80">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimateIn>

      <AnimateIn delay={0.15}>
        <section className="mb-14">
          <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-8">Experience</h2>
          <div className="space-y-10">
            {experience.map((job, i) => (
              <div key={i} className="relative pl-6 border-l border-border">
                <div className={`absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full ${job.current ? "bg-primary" : "bg-border"}`} />
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <h3 className="font-semibold text-foreground">{job.role}</h3>
                  {job.current && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-success/10 text-success border border-success/20">Current</span>
                  )}
                </div>
                <p className="text-sm text-primary mb-1">{job.company} <span className="text-muted">· {job.type}</span></p>
                <p className="text-xs text-muted mb-4">{job.period}</p>
                <Bullets points={job.points} />
                {job.projects && (
                  <div className="space-y-6 mb-4">
                    {job.projects.map((p) => (
                      <div key={p.name} className="rounded-xl bg-card/50 border border-border p-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-2">
                          <h4 className="text-sm font-semibold text-foreground">
                            {p.url ? (
                              <Link href={p.url} target="_blank" className="hover:text-primary transition-colors">{p.name}</Link>
                            ) : p.name}
                          </h4>
                          <span className="text-xs text-muted">{p.period}</span>
                        </div>
                        <Bullets points={p.points} />
                        <TechTags tech={p.tech} />
                      </div>
                    ))}
                  </div>
                )}
                <TechTags tech={job.tech} />
              </div>
            ))}
          </div>
        </section>
      </AnimateIn>

      <AnimateIn delay={0.2}>
        <section className="mb-14">
          <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-8">Certifications</h2>
          <div className="space-y-3">
            {certifications.map((cert, i) => (
              <div key={i} className="flex justify-between items-start gap-4 p-4 rounded-xl bg-card border border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">{cert.name}</p>
                  <p className="text-xs text-muted mt-0.5">{cert.issuer}</p>
                </div>
                <span className="text-xs text-muted shrink-0 mt-0.5">{cert.year}</span>
              </div>
            ))}
          </div>
        </section>
      </AnimateIn>

      <AnimateIn delay={0.25}>
        <section>
          <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-8">Education</h2>
          <div className="pl-6 border-l border-border relative">
            <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent" />
            <p className="font-semibold text-foreground">Bachelor of Science in Information Technology</p>
            <p className="text-sm text-primary mt-0.5">AMA Computer College, Philippines</p>
            <p className="text-xs text-muted mt-1">2011</p>
          </div>
        </section>
      </AnimateIn>
    </main>
  );
}
