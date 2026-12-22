import type { ExternalLink, ImageAsset } from "@/data/types";

export type ProjectStatus = "shipped" | "in-progress" | "archived";

export type ProjectMetric = {
  label: string;
  value: string;
  note?: string;
};

/** A titled prose block. Used for architecture and implementation sections. */
export type ProjectSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

/**
 * A case study.
 *
 * Only `slug` and `title` are required. Everything else is optional because the
 * write-ups land at different times: a repository can be listed the day it
 * exists, and the problem/approach/architecture sections appear as they are
 * actually written. The UI renders what is present and omits the rest, so a
 * thinly documented project reads as deliberate rather than broken.
 */
export type Project = {
  slug: string;
  title: string;
  /** One or two sentences. Used on cards, the case-study lede, and metadata. */
  shortDescription?: string;
  category?: string;
  /**
   * The project's signal colour: card blob, spotlight and border, category
   * pill, case-study band and metrics. Any CSS colour; defaults to lime.
   */
  color?: string;
  role?: string;
  /** Free-form, e.g. `"Feb 2026"`. */
  date?: string;
  status?: ProjectStatus;
  featured: boolean;
  /**
   * `false` hides the project everywhere on the site (lists, its own page,
   * prev/next links, the sitemap and the stats) while keeping its data here.
   * Leave it out, or set it to `true`, to publish.
   */
  published?: boolean;
  tags?: string[];
  stack?: string[];

  problem?: string;
  approach?: string;
  /** How the system is put together. One block per concern. */
  architecture?: ProjectSection[];
  /** The engineering detail: notable decisions, trade-offs, hard parts. */
  implementation?: ProjectSection[];
  /** What it actually does, one line each. */
  features?: string[];
  metrics?: ProjectMetric[];

  /** Card and case-study cover. */
  image?: ImageAsset | null;
  /** Screenshots and architecture diagrams. */
  gallery?: ImageAsset[];

  github?: string | null;
  demo?: string | null;
  /** Anything else worth linking: paper, dataset, blog post. */
  links?: ExternalLink[];
};

/**
 * The five real repositories.
 *
 * Sources, so every claim can be traced:
 * - AI Interview platform and AI-Powered PDF Reader: written from each
 *   repository's README. The PDF Reader's metrics are the README's own measured
 *   results, with its caveat about dataset size kept in the note.
 * - AI Task Planner: stack, date and feature list from the resume, verbatim;
 *   problem, approach and architecture from the agent pipeline in the
 *   repository's notebook.
 * - LoloGPT and Music Recommendation System: the repositories hold no readable
 *   code or README yet, so nothing is written for them beyond what the name
 *   says. Both are unpublished (`published: false`) until their write-ups
 *   land; delete that line to bring one back.
 *
 * Screenshots: add `image` (cover) and `gallery` entries with real pixel
 * dimensions once the files are under `public/projects/<slug>/`. A case study
 * shows a cover and a Screens section only when they exist.
 */
export const allProjects: Project[] = [
  {
    slug: "ai-interview-intelligence-assessment-platform",
    title: "AI Interview Intelligence Assessment Platform",
    color: "#d7ff3a",
    shortDescription:
      "An adaptive interview platform that reads a candidate's resume and runs a live interview, generating every question at runtime from the resume, the conversation so far and what the candidate has actually shown.",
    category: "Applied LLMs",
    date: "Aug 2026",
    featured: true,
    tags: ["LLMs", "Adaptive Interviewing", "Resume Intelligence"],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Supabase",
      "Gemini API",
      "Next.js",
      "TypeScript",
    ],
    problem:
      "Interview practice tools mostly draw from a fixed question bank, so the questions ignore what is on the candidate's resume and never react to how they answer. A useful mock interviewer has to know what the candidate claims to have done, notice when an answer is shallow or wrong, and follow up the way a human interviewer would.",
    approach:
      "Every turn runs through a pipeline of single-purpose components. The answer is analysed against the question and the resume, turned into confidence-weighted evidence, and added to a running picture of what the candidate knows. An interviewer component then picks the next move (deepen, clarify, challenge, check a resume claim, change topic, or shift difficulty), and a question engine phrases that one decision as a natural question. The LLM handles language; scoring is deterministic, so the final assessment comes from accumulated evidence rather than a model's opinion.",
    architecture: [
      {
        heading: "Resume intelligence",
        body: "The uploaded PDF is converted to text, then a structured Gemini pass extracts a candidate profile: education, skills, technologies, experience, projects, certifications and a list of verifiable claims that the interview later sets out to check.",
      },
      {
        heading: "The interview loop",
        body: "Each stage owns one responsibility and none decides another's job. A turn service coordinates them and persists every turn, so any interview can be reconstructed from the database alone.",
        bullets: [
          "Answer intelligence: correctness, demonstrated and missing concepts, reasoning depth, unsupported claims",
          "Evaluation engine: maps that analysis to evidence-based signals with an explicit confidence, treating missing evidence as uncertainty rather than ignorance",
          "Knowledge state: per-concept picture of the candidate, and whether each resume claim is supported, unsupported or uncertain",
          "Interviewer brain: chooses the next action and target concept from the evidence",
          "Question engine: turns that decision into one grounded question at the right difficulty, never inventing candidate experience",
        ],
      },
      {
        heading: "Platform and security",
        body: "FastAPI with SQLAlchemy 2 and Alembic on Supabase Postgres, and a Next.js App Router frontend. Supabase Auth verifies every bearer token; resumes go to a private storage bucket under server-generated paths. A resource owned by someone else answers 404 rather than 403, and Postgres row-level security enforces the same rule as defence in depth.",
      },
    ],
    features: [
      "Questions are generated at runtime from the resume, the conversation and demonstrated knowledge, not drawn from a question bank.",
      "Text, voice and video interviews share one pipeline; voice and video answers are transcribed with Gemini speech-to-text.",
      "Tracks every resume claim as supported, unsupported or uncertain as the interview goes on.",
      "Final scores are computed deterministically from accumulated evidence; the LLM only phrases strengths, weaknesses and the summary.",
      "Deterministic ATS resume scoring, in readiness mode or against a job description, without any LLM call.",
      "A stylised SVG interviewer whose mouth moves with the live amplitude of the question audio.",
    ],
    metrics: [
      { label: "Interview formats", value: "3", note: "Text, voice and video on one pipeline" },
      { label: "LLM calls in ATS scoring", value: "0", note: "Resume scoring is fully deterministic" },
    ],
    github: "https://github.com/Mayank270704/Ai-Interview-Intelligence-assessment-platform",
  },
  {
    slug: "lologpt",
    title: "LoloGPT",
    color: "#b98cff",
    featured: true,
    published: false,
    github: "https://github.com/Mayank270704/lologpt",
  },
  {
    slug: "ai-task-planner",
    title: "AI Task Planner",
    color: "#ff5a36",
    shortDescription:
      "An AI-powered software engineering agent that turns a natural-language project idea into a complete implementation plan and production-ready code.",
    category: "Applied LLMs",
    date: "Feb 2026",
    status: "shipped",
    featured: true,
    tags: ["Multi-Agent AI", "LLMs", "Code Generation"],
    stack: ["Python", "FastAPI", "Streamlit", "Gemini API", "Multi-Agent AI"],
    problem:
      "Turning an app idea into working code involves several different jobs: deciding what to build, writing it, finding what is wrong with it, and tightening it up. Asking one model to do all of that in a single prompt blurs those jobs together and quietly skips the checking.",
    approach:
      "Split the work across specialised agents, each a role-prompted LLM call that hands its output to the next. A planner turns the idea into features, a tech stack and a step-by-step plan; a developer writes modular code from that plan; a tester looks for bugs, edge cases and improvements; and a reviewer rewrites the code for readability, performance and best practice.",
    architecture: [
      {
        heading: "Agent pipeline",
        body: "Four agents run in sequence, each with its own role prompt and a single input: the output of the stage before it.",
        bullets: [
          "Planner: senior-architect prompt; breaks the idea into features, stack and implementation steps",
          "Developer: writes clean, modular code from the plan",
          "Tester: analyses the code for bugs, edge cases and improvements",
          "Reviewer: improves the code for readability, performance and best practice",
        ],
      },
      {
        heading: "Orchestration",
        body: "A single build function runs the stages in order and surfaces every intermediate artefact (the plan, the first draft, the test report and the final code), so each agent's contribution can be inspected rather than hidden inside one answer.",
      },
    ],
    features: [
      "Transforms natural language project ideas into complete implementation plans and production-ready code.",
      "Multi-stage AI workflow covering requirement analysis, system design, code generation, debugging, and validation using large language models.",
      "Scalable backend APIs orchestrating project planning, code generation, testing, and workflow management across multiple development stages.",
      "Automates the software development lifecycle from idea generation to tested implementation, reducing manual development effort.",
    ],
    github: "https://github.com/Mayank270704/AI-task-plannar",
  },
  {
    slug: "ai-powered-pdf-reader",
    title: "AI-Powered PDF Reader",
    color: "#3d5afe",
    shortDescription:
      "A document Q&A system built on retrieval-augmented generation: answers come only from passages retrieved from your PDFs, cite the document and page, and the system abstains when the evidence is too weak.",
    category: "RAG",
    date: "Jan 2026",
    status: "shipped",
    featured: true,
    tags: ["RAG", "Vector Search", "Embeddings"],
    stack: [
      "Python",
      "FastAPI",
      "Streamlit",
      "FAISS",
      "sentence-transformers",
      "PyMuPDF",
      "BM25",
      "Ollama",
    ],
    problem:
      "A general-purpose LLM can't answer from your own documents, and when asked it will often invent something plausible. For questions about a contract, a policy or a resume, an answer is only useful if you can see exactly where it came from, and if the system says so when the document doesn't contain it.",
    approach:
      "Retrieve first, then answer only from what was retrieved. Documents are parsed page by page, chunked without crossing pages, embedded and indexed in FAISS alongside a BM25 keyword index. A query runs dense, sparse or hybrid retrieval, passes a relevance gate, and only then reaches the LLM, which must cite passage IDs that the server maps back to real pages. With no LLM available, it falls back to a clearly labelled extractive answer.",
    architecture: [
      {
        heading: "Ingestion",
        body: "Uploads are validated (size, file signature, safe name), then extracted page by page with PyMuPDF so every chunk keeps its document and page number. Encrypted, corrupted, empty and scanned PDFs are each detected and reported.",
        bullets: [
          "Letter-spaced headings such as \"E D U C AT I O N\" are rebuilt from a second extraction that contains only the PDF's real space glyphs",
          "Sentence-aware chunking that never crosses a page boundary",
        ],
      },
      {
        heading: "Retrieval",
        body: "all-MiniLM-L6-v2 embeddings (384 dimensions, L2-normalised) in a persistent FAISS index with exact cosine search, plus a local BM25 implementation. Hybrid mode fuses both rankings with Reciprocal Rank Fusion, with an optional cross-encoder reranker, and a per-mode relevance gate decides whether there is enough evidence to answer at all.",
      },
      {
        heading: "Grounded generation",
        body: "Documents are treated as untrusted input. The optional Ollama model cites [S1]-style passage IDs; the server validates them against the retrieved passages and strips any it cannot match. If generation fails or no LLM is configured, the answer is built from verbatim sentences and labelled \"no LLM used\".",
      },
    ],
    features: [
      "Every answer cites the document name and page number of its evidence.",
      "Abstains (\"the answer cannot be determined from the uploaded documents\") when the evidence is too weak.",
      "Dense, sparse and hybrid retrieval, with an evidence viewer that shows every passage and each score on its own scale.",
      "Multi-document Q&A: search everything or a filtered subset, and delete a document from every index.",
      "Runs locally on a CPU-only 8 GB laptop with no paid APIs; the LLM is optional.",
      "FastAPI backend with a Streamlit interface for upload and questions.",
    ],
    metrics: [
      { label: "Automated tests", value: "299" },
      {
        label: "Recall@5, hybrid retrieval",
        value: "0.944",
        note: "Mixed 4-PDF suite, test split. Small, assistant-written dataset: a regression baseline, not a benchmark",
      },
      {
        label: "Recall@5 on a real resume",
        value: "1.000",
        note: "Up from 0.667 after letter-spaced heading repair",
      },
    ],
    github: "https://github.com/Mayank270704/PDF-Reader",
  },
  {
    slug: "music-recommendation-system",
    title: "Music Recommendation System",
    color: "#2ee6c5",
    category: "Machine Learning",
    featured: true,
    published: false,
    github: "https://github.com/Mayank270704/music-recommendation-system",
  },
];

/** What the site shows. Everything below reads this, never `allProjects`. */
export const projects = allProjects.filter((project) => project.published !== false);

export const DEFAULT_PROJECT_COLOR = "#d7ff3a";

export function projectColor(project: Pick<Project, "color">): string {
  return project.color ?? DEFAULT_PROJECT_COLOR;
}

/** A fully written case study: at least a problem and an approach. Used for the home stats. */
export function hasWrittenCaseStudy(project: Project): boolean {
  return Boolean(project.problem && project.approach);
}

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Previous/next within the published order, without wrapping around. */
export function getProjectNeighbours(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: projects[index - 1] ?? null,
    next: projects[index + 1] ?? null,
  };
}

/** The external links a case study should offer, in display order. */
export function getProjectLinks(project: Project): ExternalLink[] {
  return [
    project.demo ? { label: "Live demo", href: project.demo } : null,
    project.github ? { label: "Repository", href: project.github } : null,
    ...(project.links ?? []),
  ].filter((link): link is ExternalLink => link !== null);
}

/** True when there is enough written up to justify a case-study body. */
export function hasCaseStudy(project: Project): boolean {
  return Boolean(
    project.shortDescription ||
      project.problem ||
      project.approach ||
      project.features?.length ||
      project.architecture?.length ||
      project.implementation?.length,
  );
}
