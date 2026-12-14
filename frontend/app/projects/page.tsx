import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import Badge from "@/components/ui/Badge";
import AnimateIn from "@/components/ui/AnimateIn";
import { GitHubIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects by Jose Paulo Timbang: AI-powered web apps, e-commerce stores and full-stack systems built with React, Next.js, Python, PHP and LLM APIs.",
  path: "/projects",
});

const projects = [
  {
    slug: "job-finder",
    title: "Job Finder",
    excerpt:
      "Agentic AI job search that runs every morning on GitHub Actions — pulls Canadian and remote developer jobs from 8 sources, scores each against my resume with Gemini, and drafts cover letters and interview prep for the top matches.",
    tech: ["Python", "Gemini API", "OpenRouter", "Groq API", "AI Agents", "GitHub Actions"],
    github: null,
    live: null,
    status: "Live" as const,
  },
  {
    slug: "syrion",
    title: "Syrion",
    excerpt:
      "Local-first personal AI assistant — runs LLMs on my own PC with Ollama, asks before using cloud models, and needs my approval for every action an agent takes.",
    tech: ["Python", "FastAPI", "Next.js", "TypeScript", "Ollama", "WebAuthn", "Whisper"],
    github: "https://github.com/JPTWeb01/syrion-personal-assistant",
    live: null,
    status: "Completed" as const,
  },
  {
    slug: "pamangan",
    title: "pamangan.com",
    excerpt:
      "AI-powered recipe platform with recipe discovery, AI generation, grocery lists, nutrition analysis, and an admin dashboard — integrated into the ordering site for a small family-owned Kapampangan food business.",
    tech: ["React 18", "Flask", "Python", "MongoDB Atlas", "Gemini", "Groq", "Hugging Face Spaces"],
    github: "https://github.com/JPTWeb01/pamangan.com",
    live: "https://pamangan.com",
    status: "Live" as const,
  },
  {
    slug: "mycuddlycub",
    title: "MyCuddlyCub.ca",
    excerpt:
      "Canadian online store for baby and kids' products — headless WordPress + WooCommerce with a static Next.js storefront, Stripe Checkout, and order tracking.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Headless WordPress", "WooCommerce", "Stripe", "GitHub Actions"],
    github: null,
    live: "https://mycuddlycub.ca",
    status: "Live" as const,
  },
  {
    slug: "the-playmix-pantry",
    title: "The Playmix Pantry",
    excerpt:
      "Headless WooCommerce + static Next.js store for a Canadian sensory toy shop, with Stripe checkout, province-based shipping, and Chit Chats shipment integration.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Headless WordPress", "WooCommerce", "Stripe", "Docker"],
    github: null,
    live: null,
    status: "Completed" as const,
  },
  {
    slug: "josepaulotimbang-com",
    title: "josepaulotimbang.com",
    excerpt:
      "This portfolio — a Next.js 16 static site with a CodeIgniter 4 API, an AI resume chatbot, and a private admin dashboard for analytics, chat logs, and job matches.",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "CodeIgniter 4", "MySQL", "GitHub Actions"],
    github: "https://github.com/JPTWeb01/josepaulotimbang.com",
    live: "https://josepaulotimbang.com",
    status: "Live" as const,
  },
  {
    slug: "fluentpilot",
    title: "FluentPilot",
    excerpt:
      "Voice-first AI English speaking coach for web and mobile — push-to-talk practice, grammar and pronunciation feedback, and mock interviews, with fallbacks across Groq, Gemini, and Ollama.",
    tech: ["Python", "FastAPI", "PostgreSQL", "React", "React Native", "Expo", "Groq", "Gemini", "Ollama"],
    github: "https://github.com/JPTWeb01/fluentpilot",
    live: null,
    status: "Completed" as const,
  },
  {
    slug: "devquiz",
    title: "DevQuiz",
    excerpt:
      "Developer quiz platform with AI-generated questions, an AI tutor after every answer, daily auto-scheduling, progress tracking, and an admin panel.",
    tech: ["React", "TypeScript", "FastAPI", "Python", "MySQL", "Groq", "Gemini"],
    github: "https://github.com/JPTWeb01/devquiz",
    live: "https://devquiz.josepaulotimbang.com",
    status: "Live" as const,
  },
  {
    slug: "paulo-ai-chatbot",
    title: "Paulo AI Resume Chatbot",
    excerpt:
      "AI-powered resume chatbot built with Python and Flask — answers recruiter questions about my background. First embedded in WordPress as a plugin, now the chat widget on this site.",
    tech: ["Python", "Flask", "Gemini API", "WordPress", "JavaScript", "Render.com"],
    github: "https://github.com/JPTWeb01/paulo-ai-chatbot",
    live: null,
    status: "Live" as const,
  },
  {
    slug: "ai-blog-generator",
    title: "AI Blog Generator",
    excerpt:
      "WordPress plugin that generates and publishes AI-powered blog posts using the Groq API, with daily auto-posting on a WP-Cron schedule.",
    tech: ["PHP 8", "React 18", "Webpack", "Groq API", "WP REST API", "WP-Cron", "GitHub Actions"],
    github: "https://github.com/JPTWeb01/ai-blog-generator",
    live: null,
    status: "Live" as const,
  },
  {
    slug: "pawfurrytail",
    title: "Pawfurrytail.com",
    excerpt:
      "Full-stack WooCommerce e-commerce store for pet products with custom theming, product management, and SEO optimisation.",
    tech: ["WordPress", "WooCommerce", "PHP", "JavaScript", "SEO"],
    github: null,
    live: "https://pawfurrytail.com",
    status: "Live" as const,
  },
];

const statusStyles: Record<string, string> = {
  Live: "bg-success/10 text-success border border-success/20",
  "In Progress": "bg-primary/10 text-primary border border-primary/20",
  Completed: "bg-card text-muted border border-border",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-24">
      <AnimateIn>
        <div className="mb-16">
          <p className="text-primary text-xs font-mono uppercase tracking-widest mb-2">
            Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Projects
          </h1>
          <p className="text-muted max-w-xl leading-relaxed text-[15px]">
            Things I&apos;ve built — from AI-powered platforms to full-stack web
            applications. Each one taught me something worth keeping.
          </p>
        </div>
      </AnimateIn>

      <div className="space-y-5">
        {projects.map((project, i) => (
          <AnimateIn key={project.slug} delay={i * 0.07}>
            <article className="group bg-card border border-border rounded-xl p-7 hover:border-primary/40 transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-base font-semibold text-foreground group-hover:text-primary transition-colors"
                    >
                      {project.title}
                    </Link>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-md font-medium shrink-0 ${statusStyles[project.status]}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="text-sm text-muted leading-relaxed mb-5 max-w-2xl">
                    {project.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end gap-4 shrink-0">
                  <div className="flex items-center gap-3">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground transition-colors"
                      >
                        <ExternalLink size={13} />
                        Live
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground transition-colors"
                      >
                        <GitHubIcon size={13} />
                        Code
                      </a>
                    )}
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xs text-primary hover:text-primary/80 transition-colors font-medium"
                  >
                    View details →
                  </Link>
                </div>
              </div>
            </article>
          </AnimateIn>
        ))}
      </div>
    </div>
  );
}
