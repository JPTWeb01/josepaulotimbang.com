import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft, ExternalLink, CheckCircle } from "lucide-react";
import { notFound } from "next/navigation";
import Badge from "@/components/ui/Badge";
import AnimateIn from "@/components/ui/AnimateIn";
import { GitHubIcon } from "@/components/ui/BrandIcons";

const projects: Record<string, {
  title: string;
  excerpt: string;
  description: string;
  tech: string[];
  features: string[];
  challenges: string;
  solutions: string;
  lessons: string;
  github: string | null;
  live: string | null;
  status: string;
}> = {
  "job-finder": {
    title: "Job Finder",
    excerpt: "Agentic AI job search that runs every morning and drafts applications for my review",
    status: "Live",
    description:
      "Job Finder is a personal, agentic job search that runs every morning on GitHub Actions. It pulls fresh developer postings from public job APIs and company career boards, keeps roles in the Ottawa area or remote and open to people in Canada, and has an LLM score each new posting from 0 to 100 against my live resume, with reasons and gaps. For the best matches, AI agents research the company and draft a cover letter and interview prep. Results go to a daily report, an email digest, and the admin dashboard of this site. It never applies on my behalf: I review each match and apply myself.",
    tech: ["Python", "Gemini API", "OpenRouter", "Groq API", "AI Agents", "LLM Tool Use", "Prompt Engineering", "REST APIs", "GitHub Actions", "SMTP"],
    features: [
      "Pulls postings from 8 sources: Adzuna (Canada), Greenhouse, Lever, Ashby, Remotive, Remote OK, Jobicy, and Himalayas, with attribution on every match",
      "Filters to Ottawa-area roles and remote roles open to people living in Canada, including contract work",
      "Scores each posting 0–100 against the live resume at josepaulotimbang.com/resume, with reasons and gaps",
      "Search agent plans extra searches from a short resume profile, sees how many relevant jobs each returned, and rewords or stops",
      "Research agent reads company pages and runs web searches for the top 3 jobs, then writes a cover letter and interview prep citing its sources",
      "Project study agent explores one of my GitHub repos per run and writes a study guide with likely interview questions",
      "Daily lesson and skill-gap list built from what today's postings ask for",
      "Daily Markdown report, email digest, and an authenticated push of matches to the portfolio admin dashboard",
    ],
    challenges:
      "Running AI agents every day on free-tier limits. Gemini limits requests per minute, Groq's free limits are shared with my other projects, and an agent that loops can burn a whole day's allowance in one run.",
    solutions:
      "Every run has a hard budget (45 AI calls by default) and the agents have step limits; when the budget runs out they stop and the run finishes normally. Gemini calls are spaced 5 seconds apart, providers are tried in order (Gemini, then OpenRouter, then Groq), and a provider that hits its limit is skipped for the rest of the run. The agents never use Groq, so my other projects keep their allowance.",
    lessons:
      "Agents need hard limits before they need clever prompts. Budgets, step limits, and a clear report of every call make an agent's cost and behaviour predictable enough to run unattended every day.",
    github: null,
    live: null,
  },
  syrion: {
    title: "Syrion",
    excerpt: "Local-first personal AI assistant where every agent action needs my approval",
    status: "Completed",
    description:
      "Syrion is a local-first, cloud-assisted, human-controlled AI assistant. Its intelligence runs on my own Windows PC through Ollama, it asks before sending anything to cloud models (Groq, Gemini), and every action an agent takes on my behalf needs my explicit, one-time approval. A Next.js dashboard covers chat, notes, agents, and voice, and I can reach it remotely through an end-to-end encrypted relay. It was built in versioned phases through pull requests, with 53 architecture decision records documenting the design.",
    tech: ["Python", "FastAPI", "SQLite", "Alembic", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Ollama", "LangGraph", "Agent Orchestration", "Groq API", "Gemini API", "Whisper", "WebAuthn", "PHP", "OpenAPI", "GitHub Actions"],
    features: [
      "Local LLM chat through Ollama, with live hardware readings and a resource guard",
      "Cloud models (Groq, Gemini) only after a transmission card shows what will be sent, with usage limits tracked",
      "Permission Gateway: each operation is canonicalized, shown on an approval card, and approved once with a passkey",
      "Passkey (WebAuthn) login, hash-chained audit log with verification, and an emergency stop from the UI, tray, or hotkey",
      "Chat that searches my Obsidian notes and imported ChatGPT and Claude chats (retrieval-augmented generation)",
      "Specialized agents: morning brief, research, insights, learning, application tracker, and interview prep",
      "Agent orchestration: a registry gives each agent its own tool allowlist, enforced by the Permission Gateway, and a LangGraph workflow runs the morning brief's nine sources in parallel before composing it",
      "Reads Job Finder's results and can start a Job Finder run",
      "Hands-free voice with the wake word \"Syrion\" and Whisper speech-to-text",
      "Remote dashboard through a PHP relay on shared hosting, with end-to-end encryption so the relay never sees content",
      "Backup and restore, and CI with linting, type checks, tests, dependency audit, and secret scanning",
    ],
    challenges:
      "Letting AI agents act on my behalf without trusting them. A model mistake or a prompt injection hidden in a web page or note must not be able to delete files, send data to the cloud, or approve its own actions.",
    solutions:
      "All actions go through a Permission Gateway: the exact operation is canonicalized (RFC 8785), shown to me on an approval card, signed with my passkey, and consumed once so it can't be replayed. Routing is local-first with no silent fallback to the cloud, every step lands in a hash-chained audit log, and an emergency stop halts everything. A written threat model drove which tests each phase had to pass.",
    lessons:
      "Security is far cheaper designed in from the start than bolted on later. Writing each decision down as a short ADR kept a large, many-phase project coherent and made it easy to revisit why something was built the way it was.",
    github: "https://github.com/JPTWeb01/syrion-personal-assistant",
    live: null,
  },
  pamangan: {
    title: "pamangan.com",
    excerpt: "AI-powered recipe platform for a family-owned food business",
    status: "Live",
    description:
      "pamangan.com is a full-stack AI-powered recipe platform celebrating Filipino cuisine and global flavors. Users can search the recipe library or generate any recipe with AI, build grocery lists, get per-serving nutrition estimates, learn the history behind each dish, and plan meals for the week. A database-first search strategy keeps AI API calls to a minimum. The platform now lives on as the Recipe Kitchen inside the website for Pamangan, a small family-owned Kapampangan food business in Stittsville and Kanata (Ottawa), which adds a menu, a pre-order flow, and dish requests.",
    tech: ["React 18", "Flask", "Python", "MongoDB", "Gemini", "Groq", "PyMongo", "Bootstrap 5", "Google Analytics 4", "Hugging Face Spaces", "Hostinger"],
    features: [
      "AI recipe generation in the Recipe Kitchen using Google Gemini (primary) and Groq gpt-oss-20b (fallback), with configurable models",
      "Database-first search — MongoDB text index checked before any AI API call",
      "AI grocery list generation from multiple selected recipes",
      "AI nutritional breakdown per serving with macro estimates",
      "Cultural and historical background for any dish",
      "Weekly meal planner saved to localStorage",
      "Admin dashboard with JWT authentication and recipe CRUD",
      "Pexels image integration and ImgBB upload for recipe photos",
      "Business site: menu with best sellers, half orders, and seasonal specials",
      "Pre-order form that builds a ready-to-send text or Messenger message",
      "\"Request a dish\" form on the menu page, managed from the admin dashboard",
      "Rate limits and spam protection on the AI endpoints and admin login",
      "SEO layer with per-page meta, recipe/menu/FAQ/local-business schema, and a sitemap",
      "Google Analytics 4 with a consent banner and an admin analytics dashboard",
    ],
    challenges:
      "Coordinating two AI providers with silent fallback so users never see an error. Also ensuring the database-first search was fast enough to avoid unnecessary API calls on every keystroke.",
    solutions:
      "Built a service layer that tries Gemini, catches any failure silently, and immediately retries with Groq. MongoDB text indexes on recipe name, cuisine, and tags made DB lookups fast enough to always run first.",
    lessons:
      "AI reliability is not guaranteed — always design for graceful fallback. MongoDB text indexes are powerful but require careful field selection. Separating AI logic into a service class makes it trivially swappable.",
    github: "https://github.com/JPTWeb01/pamangan.com",
    live: "https://pamangan.com",
  },
  mycuddlycub: {
    title: "MyCuddlyCub.ca",
    excerpt: "Headless WordPress + WooCommerce store with a static Next.js storefront",
    status: "Live",
    description:
      "MyCuddlyCub.ca is a Canadian online store for plush toys, baby blankets, and nursery essentials, with products dropshipped from multiple suppliers. WordPress and WooCommerce run headless on a CMS subdomain, while the storefront is a statically exported Next.js site on shared hosting. Prices, stock, cart, and checkout are fetched live in the browser, and the static site rebuilds automatically whenever the catalogue changes.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Headless WordPress", "WooCommerce", "PHP", "Stripe", "Docker", "GitHub Actions", "Hostinger"],
    features: [
      "Static Next.js storefront fed by the public WooCommerce Store API — no API keys in the frontend",
      "Product pages with live price, stock, reviews, related products, and structured data",
      "Browser cart with live prices, shipping estimates, and Stripe Checkout",
      "Stripe webhooks mark orders paid and capture shipping addresses",
      "Admin switch between Stripe sandbox and live mode, so checkout never goes live by accident",
      "Track Order page with order status stepper and tracking details, backed by a custom REST endpoint",
      "Custom mycuddlycub-core WordPress plugin: supplier layer, CORS lock-down, and storefront rebuild trigger",
      "Automatic rebuilds: catalogue changes fire a debounced GitHub repository_dispatch that redeploys the site",
      "Department search, shop filters, deals page, sitemap, and social share images",
      "Shop emails sent over SMTP; Docker Compose local environment with Mailpit",
    ],
    challenges:
      "Running a real store on cheap shared hosting while keeping prices and stock accurate, since a static export cannot render anything at request time.",
    solutions:
      "Pre-rendered every page at build time from the WooCommerce Store API, re-read live price and stock in the browser, and had the WordPress plugin trigger a debounced GitHub Actions rebuild whenever products change.",
    lessons:
      "Headless commerce is a good fit for static hosting when the build pipeline is automated. Payment flows need explicit safeguards, so going live with Stripe is always a deliberate admin action.",
    github: null,
    live: "https://mycuddlycub.ca",
  },
  "the-playmix-pantry": {
    title: "The Playmix Pantry",
    excerpt: "Headless WooCommerce store for a Canadian sensory toy shop",
    status: "Completed",
    description:
      "The Playmix Pantry is an online shop for sensory play mixes, sensory bins, and hands-on play tools in Canada. It uses the same headless architecture as MyCuddlyCub.ca: WordPress and WooCommerce run headless on a CMS subdomain, and the storefront is a statically exported Next.js site. A custom WordPress plugin handles card payments, shipping, fulfilment, and storefront rebuilds.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Headless WordPress", "WooCommerce", "PHP", "Stripe", "Chit Chats API", "Docker", "GitHub Actions"],
    features: [
      "Static Next.js storefront fed by the WooCommerce Store API",
      "Stripe card checkout laid out in numbered steps",
      "Shipping rates by province, with free shipping over a threshold",
      "Chit Chats integration: draft shipments are created for paid orders and tracking syncs back to the order",
      "Track Order page that accepts order numbers with or without #",
      "Free local pickup in Stittsville, Kanata, and Barrhaven, plus optional Messenger ordering switched on or off in wp-admin",
      "Full safety and important information shown on every product page",
      "Storefront republishes automatically when products, shipping rates, or pages are saved in wp-admin",
      "Coming-soon mode that hides the shop from visitors but lets the owners in",
      "Custom playmix-core plugin; Docker Compose local environment with Mailpit",
    ],
    challenges:
      "Shipping across Canada costs very different amounts by province, and a static storefront can't calculate anything at request time. Fulfilling each order by hand on a shipping site would also be slow and error-prone.",
    solutions:
      "Shipping rates live in WooCommerce by province, and saving them republishes the static site so prices stay correct. The plugin connects to Chit Chats to create draft shipments for paid orders automatically and syncs tracking numbers back to the customer's order.",
    lessons:
      "Building on a proven architecture made the second store much faster, so most of the work could go into the parts that were specific to this shop: shipping, fulfilment, and product safety information.",
    github: null,
    live: null,
  },
  "josepaulotimbang-com": {
    title: "josepaulotimbang.com",
    excerpt: "This portfolio: a Next.js site, a PHP API, and a private admin dashboard",
    status: "Live",
    description:
      "My portfolio, rebuilt from WordPress as a Next.js 16 and React 19 static site on Hostinger, with a CodeIgniter 4 REST API and MySQL behind it. It includes an AI resume chatbot, a blog, and a private admin dashboard where I review AI chat logs, job matches from Job Finder, and site analytics. The downloadable resume PDF is generated from the resume page, so the page is the single source of truth.",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "PHP", "CodeIgniter 4", "MySQL", "JWT", "GA4 Data API", "Search Console API", "GitHub Actions", "Hostinger"],
    features: [
      "Static export of every page for fast, cheap hosting",
      "AI resume chatbot widget with spam prevention, powered by the Paulo AI Resume Chatbot backend",
      "JWT-protected admin dashboard: AI chat logs, job matches with research and interview prep, and a Study tab",
      "Analytics & SEO tab reading the GA4 Data API and Google Search Console",
      "Google Analytics 4 with cookie consent and a privacy page",
      "Per-page canonical URLs, Open Graph link previews, and a social share image",
      "Resume PDF built from the resume page, with a versioned link so visitors always get the latest file",
      "Automated deploys of the frontend and API to Hostinger over SSH with GitHub Actions",
    ],
    challenges:
      "The hosting account's web folder also holds other sites in subfolders. A deploy that mirrors the build with rsync --delete could wipe those sibling folders by accident.",
    solutions:
      "The deploy does a dry run first and refuses to continue if it would delete anything outside the paths the build owns; only then does it sync for real. Sibling subdomain folders are excluded explicitly.",
    lessons:
      "Deploy scripts need guardrails as much as application code does. Generating the PDF from the page, instead of keeping two copies, removed a whole class of out-of-date resume problems.",
    github: "https://github.com/JPTWeb01/josepaulotimbang.com",
    live: "https://josepaulotimbang.com",
  },
  fluentpilot: {
    title: "FluentPilot",
    excerpt: "Voice-first AI English speaking coach for the web",
    status: "Completed",
    description:
      "FluentPilot is a voice-first AI English speaking coach. Learners practise by talking: the app records them, transcribes what they said, replies through an AI coach with grammar, pronunciation, and vocabulary feedback, and speaks the answer back. It includes interview and workplace practice, built as a modular monolith with a provider-agnostic AI layer.",
    tech: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "PostgreSQL", "Redis", "React", "TypeScript", "Vite", "Zustand", "TanStack Query", "Groq", "Gemini", "Ollama", "Docker", "Pytest", "Vitest"],
    features: [
      "Push-to-talk voice conversation: record, transcribe, reply, and play back the spoken answer",
      "Coach feedback on grammar, pronunciation, and vocabulary",
      "Interview and workplace communication practice",
      "Provider-agnostic AI orchestrator with fallback chains: Groq, then Gemini, then Ollama",
      "Speech-to-text and text-to-speech with fallbacks, plus Piper as an offline text-to-speech option",
      "In-app panel showing remaining API quota",
      "JWT authentication with access and rotating refresh tokens",
      "React web app built with Vite, Tailwind, Zustand, and TanStack Query",
      "Docker Compose for Postgres, Redis, and the API; tests with Pytest and Vitest",
    ],
    challenges:
      "Free AI tiers have tight and different limits for chat, transcription, and speech, and Gemini doesn't report how much text-to-speech quota is left.",
    solutions:
      "Wrapped every provider behind one orchestrator with fallback chains, so a limit on one provider moves the request to the next. The app tracks Gemini speech usage itself, shows remaining quota in the UI, and can fall back to Piper running offline.",
    lessons:
      "Scoping version 1 deliberately (turn-based push-to-talk instead of real-time streaming) let the whole voice loop work end to end before adding complexity.",
    github: "https://github.com/JPTWeb01/fluentpilot",
    live: null,
  },
  devquiz: {
    title: "DevQuiz",
    excerpt: "Developer quiz platform with AI-generated questions and an AI tutor",
    status: "Live",
    description:
      "DevQuiz is a full-stack quiz platform for developers to review and reinforce programming concepts. Admins paste course content or describe a topic and AI generates the questions, or write questions by hand. After every answer, learners can open an AI tutor chat that explains the question and answers follow-ups. It started as my own daily review tool and was then opened for broader use.",
    tech: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "FastAPI", "Python", "SQLAlchemy", "Alembic", "Pydantic", "MySQL", "JWT", "Groq", "Gemini", "GitHub Actions"],
    features: [
      "AI-generated questions from pasted content or a topic description (Groq, Gemini)",
      "AI tutor chat after every answer for explanations and follow-up questions",
      "6 question types: multiple choice, predict output, fill in the blank, debugging, code writing, and mixed",
      "Weekly schedule that generates fresh questions automatically every day at midnight",
      "Answer options shuffled on every attempt to prevent memorization",
      "Admin and student roles, plus a guest mode to try quizzes without an account",
      "Published and unpublished questions with bulk publish, unpublish, and delete",
      "Progress tracking and a results page with per-question review and explanations",
    ],
    challenges:
      "AI-generated questions sometimes need fixing before learners see them, and multiple-choice quizzes are easy to pass by remembering where the right answer sits rather than understanding it.",
    solutions:
      "Every question has a published state, so admins control what students see and can publish or unpublish in bulk. Answer options are shuffled on every attempt, so position memory doesn't help.",
    lessons:
      "AI content generation still needs a human in the loop before it reaches users. Small design choices, like shuffling options, matter as much as the AI for whether a learning tool actually teaches.",
    github: "https://github.com/JPTWeb01/devquiz",
    live: "https://devquiz.josepaulotimbang.com",
  },
  "paulo-ai-chatbot": {
    title: "Paulo AI Resume Chatbot",
    excerpt: "AI chatbot that answers recruiter questions about my background",
    status: "Live",
    description:
      "An AI-powered resume chatbot built with Python and Flask, using the Google Gemini API. It was first embedded into WordPress as a custom plugin and now powers the chat widget on this site, so recruiters can get instant answers about my skills, projects, and experience without scrolling through a static page. The backend runs on Render.com.",
    tech: ["Python", "Flask", "Gemini API", "Flask-Limiter", "WordPress", "JavaScript", "CSS", "Render.com"],
    features: [
      "Answers recruiter questions about skills, projects, and work history",
      "System prompt built from my complete portfolio and resume",
      "Embedded into WordPress via a custom plugin, and now the chat widget on this Next.js site",
      "Rate limiting on the chat endpoint to prevent abuse",
      "Clean chat UI built with vanilla JS and CSS to keep the plugin lightweight",
    ],
    challenges:
      "Keeping the chatbot on-topic — without guardrails, Gemini would happily answer unrelated questions and drift off-brand.",
    solutions:
      "Built a tight system prompt that defines the chatbot's persona, scope, and fallback response for out-of-scope questions. Tested with adversarial inputs before going live.",
    lessons:
      "System prompt engineering is as important as the model choice. A well-scoped prompt produces a focused, professional assistant. A loose one produces a general chatbot that doesn't serve the use case.",
    github: "https://github.com/JPTWeb01/paulo-ai-chatbot",
    live: null,
  },
  "ai-blog-generator": {
    title: "AI Blog Generator",
    excerpt: "WordPress plugin that generates and publishes blog posts with Groq",
    status: "Live",
    description:
      "A WordPress plugin that uses the Groq API (llama-3.3-70b-versatile) to generate blog posts from a topic, tone, and length. Posts can be reviewed in a React 18 admin screen and published or saved as drafts, and a daily WP-Cron job can auto-publish a post on a saved topic. A GitHub Actions workflow builds and deploys the plugin, and another scans every push for leaked secrets.",
    tech: ["PHP 8.0+", "React 18", "Webpack", "Groq API", "llama-3.3-70b", "WP REST API", "WP-Cron", "GitHub Actions", "Gitleaks"],
    features: [
      "Blog post generation with Groq llama-3.3-70b-versatile",
      "Choice of topic, tone (professional, casual, or beginner), and length",
      "Publish immediately or save as a draft, with categories and tags",
      "Daily auto-posting with WP-Cron on a saved topic, tone, and length",
      "React 18 admin UI bundled with Webpack, talking to a permission-checked WP REST API",
      "API key kept in wp-config.php and never sent to the browser",
      "GitHub Actions deploy over SSH and Gitleaks secret scanning on every push",
    ],
    challenges:
      "Integrating a modern React build pipeline inside the WordPress plugin ecosystem without conflicts with the WordPress admin JS environment.",
    solutions:
      "Used Webpack with a custom config to scope all React code under a unique namespace, preventing collisions with WordPress core scripts and other plugins.",
    lessons:
      "WordPress plugin development and modern JS tooling can coexist cleanly if namespacing and asset enqueuing are handled deliberately from the start.",
    github: "https://github.com/JPTWeb01/ai-blog-generator",
    live: null,
  },
  pawfurrytail: {
    title: "Pawfurrytail.com",
    excerpt: "WooCommerce e-commerce store for pet products",
    status: "Live",
    description:
      "A full-stack WooCommerce e-commerce store for a pet products brand. Built with a custom WordPress theme, product catalogue management, and SEO optimisation including structured data, sitemap, and page speed improvements. The store went from a blank WordPress install to a live, indexed site.",
    tech: ["WordPress", "WooCommerce", "PHP", "JavaScript", "CSS", "SEO"],
    features: [
      "Custom WordPress theme matched to brand identity",
      "WooCommerce product catalogue with categories and filters",
      "SEO optimisation — structured data, XML sitemap, meta tags",
      "Page speed improvements: image compression, lazy loading, caching",
      "Mobile-first responsive design",
    ],
    challenges:
      "Achieving good Core Web Vitals scores on a shared Hostinger hosting plan with WooCommerce's heavy JS/CSS footprint.",
    solutions:
      "Dequeued unused WooCommerce scripts on non-shop pages, implemented lazy loading for product images, and used a caching plugin tuned for WooCommerce.",
    lessons:
      "WooCommerce ships a lot of JS/CSS that is not always needed. Selective dequeuing per page type makes a measurable difference on performance scores without breaking functionality.",
    github: null,
    live: "https://pawfurrytail.com",
  },
};

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) return { title: "Not Found" };
  return pageMetadata({
    title: project.title,
    description: projectDescription(project.title, project.excerpt, project.tech),
    path: `/projects/${slug}`,
  });
}

/** Search-result summary (Google shows ~160 characters). */
function projectDescription(title: string, excerpt: string, tech: string[]): string {
  const summary = excerpt.replace(/my background/i, "his background");
  const full = `${title} by Jose Paulo Timbang: ${summary}. Built with ${tech.slice(0, 3).join(", ")}.`;
  return full.length <= 160 ? full : `${title} by Jose Paulo Timbang: ${summary}.`;
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) notFound();

  const statusStyles: Record<string, string> = {
    Live: "bg-success/10 text-success border border-success/20",
    "In Progress": "bg-primary/10 text-primary border border-primary/20",
    Completed: "bg-card text-muted border border-border",
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <AnimateIn>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors mb-12"
        >
          <ArrowLeft size={14} />
          All projects
        </Link>
      </AnimateIn>

      {/* Header */}
      <AnimateIn delay={0.05}>
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground">
              {project.title}
            </h1>
            <span className={`text-xs px-2.5 py-1 rounded-md font-medium ${statusStyles[project.status]}`}>
              {project.status}
            </span>
          </div>
          <p className="text-xl text-muted">{project.excerpt}</p>
        </div>
      </AnimateIn>

      {/* Links */}
      <AnimateIn delay={0.08}>
        <div className="flex flex-wrap gap-3 mb-12">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-muted rounded-lg text-sm font-medium hover:text-foreground hover:border-primary/50 hover:bg-card transition-colors"
            >
              <GitHubIcon size={15} />
              View on GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
          )}
        </div>
      </AnimateIn>

      {/* Tech stack */}
      <AnimateIn delay={0.1}>
        <div className="mb-10 pb-10 border-b border-border">
          <h2 className="text-xs font-mono text-subtle uppercase tracking-widest mb-4">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Badge key={t} variant="primary">{t}</Badge>
            ))}
          </div>
        </div>
      </AnimateIn>

      {/* Overview */}
      <AnimateIn delay={0.12}>
        <div className="mb-10">
          <h2 className="text-xl font-bold text-foreground mb-4">Overview</h2>
          <p className="text-muted leading-relaxed text-[15px]">{project.description}</p>
        </div>
      </AnimateIn>

      {/* Features */}
      <AnimateIn delay={0.14}>
        <div className="mb-10">
          <h2 className="text-xl font-bold text-foreground mb-5">Key Features</h2>
          <ul className="space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                <CheckCircle size={15} className="text-success shrink-0 mt-0.5" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </AnimateIn>

      {/* Challenge + Solution */}
      <AnimateIn delay={0.16}>
        <div className="grid sm:grid-cols-2 gap-5 mb-10">
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-xs font-mono text-subtle uppercase tracking-widest mb-3">
              Challenge
            </h3>
            <p className="text-sm text-muted leading-relaxed">{project.challenges}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-xs font-mono text-subtle uppercase tracking-widest mb-3">
              Solution
            </h3>
            <p className="text-sm text-muted leading-relaxed">{project.solutions}</p>
          </div>
        </div>
      </AnimateIn>

      {/* Lessons */}
      <AnimateIn delay={0.18}>
        <div className="bg-surface border border-border rounded-xl p-6 mb-12">
          <h3 className="text-xs font-mono text-subtle uppercase tracking-widest mb-3">
            Lessons Learned
          </h3>
          <p className="text-sm text-muted leading-relaxed">{project.lessons}</p>
        </div>
      </AnimateIn>

      {/* Nav to other projects */}
      <AnimateIn delay={0.2}>
        <div className="pt-8 border-t border-border flex items-center justify-between">
          <Link href="/projects" className="text-sm text-muted hover:text-foreground transition-colors">
            ← All projects
          </Link>
          <Link href="/contact" className="text-sm text-primary hover:text-primary/80 transition-colors font-medium">
            Work together →
          </Link>
        </div>
      </AnimateIn>
    </div>
  );
}
