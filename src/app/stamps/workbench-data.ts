import { STAMP_MOTIFS, STAMP_POSTMARKS, Postmark } from "./stamp-motifs";

export interface StampPalette {
  c1: string;
  c2: string;
  ink: string;
  canvas: string;
  paper: string;
}

export interface StampFace {
  postage: string;
  den: { num: string; unit: string };
  index: string;
  brand: string;
  parser: string;
  motif: string;
  postmark: Postmark;
  wave?: boolean;
}

export interface StampDossier {
  title: string;
  tagline: string;
  stack: string[];
  features: string[];
  github: string;
}

export interface StampEntry {
  id: string;
  hex: string;
  glow?: boolean;
  palette: StampPalette;
  face: StampFace;
  dossier: StampDossier;
}

const M = STAMP_MOTIFS;
const P = STAMP_POSTMARKS;

const palette = [
  { c1:"#565a31", c2:"#4a4e29", ink:"#ece3cd", canvas:"#100f0c", paper:"#efe7d4" },
  { c1:"#1f2b46", c2:"#172036", ink:"#e8e4d6", canvas:"#08090c", paper:"#efe7d4" },
  { c1:"#9a4630", c2:"#7e3624", ink:"#f0e4d2", canvas:"#0e0807", paper:"#efe7d4" },
  { c1:"#3a2470", c2:"#2a1a52", ink:"#ecdcff", canvas:"#0a0712", paper:"#ece6dc" },
  { c1:"#1c3c5e", c2:"#142d49", ink:"#dce8f2", canvas:"#060a0f", paper:"#ece9de" },
  { c1:"#3d2b1f", c2:"#2e1f16", ink:"#f0e2cc", canvas:"#0c0906", paper:"#eae2d4" },
];

export const REGISTRY: StampEntry[] = [
  {
    id: "resuflow",
    hex: "0x01",
    palette: palette[0],
    face: {
      postage: "POSTAGE",
      den: { num: "2.5", unit: "F" },
      index: "PARSE · EXTRACT · DEPLOY · 0x01",
      brand: "RESUFLOW",
      parser: "SEMANTIC_PARSER",
      motif: M.extract(),
      postmark: P.pmWaves(),
      wave: true,
    },
    dossier: {
      title: "ResuFlow",
      tagline: "Automated CV-to-deployed-portfolio pipeline parsing PDF/DOCX resumes into validated JSON.",
      stack: ["React", "Next.js", "Node.js", "MongoDB", "Gemini API", "Zod", "Vercel"],
      features: [
        "AI Extraction Engine: Automatically parses PDF/Docx files using Gemini 2.5 Flash to map unstructured text into structured JSON profiles.",
        "Zero-Code Personalization: Enables users to select 'Vibes', color palettes, and layout archetypes without technical skills.",
        "Automated Cloud Hosting: Handles programmatic deployment to secure URLs via Vercel or Netlify APIs.",
        "Schema Validation: Implements robust Zod validation with custom retry logic to ensure all data conforms to system standards for consistency.",
      ],
      github: "https://resuflow-three.vercel.app/",
    },
  },
  {
    id: "prreviewer",
    hex: "0x02",
    palette: palette[1],
    face: {
      postage: "AUTOMATED",
      den: { num: "0.00", unit: "$" },
      index: "DIFF SCAN · MERGE ✓ · 0x02",
      brand: "PR_REVIEWER",
      parser: "RAG_ENGINE",
      motif: M.git(),
      postmark: P.pmInspect(),
    },
    dossier: {
      title: "PRReviewer",
      tagline: "AI-driven code review bot that automates context-aware pull request analysis upon creation.",
      stack: ["FastAPI", "LangChain", "ChromaDB", "Gemini 1.5 Flash", "PyGithub", "Docker", "GitHub Actions"],
      features: [
        "Automated Webhook Pipeline: Utilizes GitHub Webhooks to trigger a POST request immediately upon PR creation without system polling.",
        "Codebase RAG Indexer: Pre-reads repo history, embedding files into a local ChromaDB instance to find related files via vector search.",
        "Contextual AI Reviewer: Couples the PR diff with surrounding codebase context, allowing Gemini to flag bugs, CVEs, and stylistic architectural mismatches.",
        "PyGithub Line Commenting: Programmatically posts targeted comments directly onto specific diff lines, simulating a human engineering review.",
      ],
      github: "https://github.com/sub-aina/PRReview.git",
    },
  },
  {
    id: "syncro",
    hex: "0x03",
    palette: palette[2],
    face: {
      postage: "REAL_TIME",
      den: { num: "60", unit: "Hz" },
      index: "SOCKET LAYER · LIVE · 0x03",
      brand: "SYNCRO",
      parser: "SOCKET_ROOMS",
      motif: M.radar(),
      postmark: P.pmRadio(),
    },
    dossier: {
      title: "Syncro",
      tagline: "Full-stack real-time collaboration platform designed for university teams and distributed small groups.",
      stack: ["React.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Socket.io", "JWT", "Recharts"],
      features: [
        "Real-Time State Sockets: Features instant feedback via Socket.io to manage taskboards, live notifications, and socket rooms without conflict.",
        "Team Engagement Analytics: Visualizes collaboration patterns, blocker statistics, and team engagement using a custom Recharts pipeline.",
        "Secure Asset Hub: Streamlines multi-user resource handling and folder organization using multer file uploads structured by timestamp.",
        "Production Optimization: Solved complex distributed deployment issues including MongoDB IP whitelisting and cross-origin CORS configurations.",
      ],
      github: "https://syncro-delta.vercel.app/",
    },
  },
  {
    id: "dropthedb",
    hex: "0x04",
    palette: palette[3],
    face: {
      postage: "STREAMING",
      den: { num: "45", unit: "RPM" },
      index: "GROOVE · STREAM · SQL · 0x04",
      brand: "DROPTHE_DB",
      parser: "SPOTIFY_AI",
      motif: M.vinyl(),
      postmark: P.pmVinyl(),
    },
    dossier: {
      title: "DroptheDB",
      tagline: "Full-stack AI-powered music streaming platform featuring custom mood-based song recommendations.",
      stack: ["React.js", "Express.js", "SQL Server", "Spotify API", "styled-components"],
      features: [
        "Real-Time Audio Pipelines: Integrates directly with the Spotify API to enable secure, real-time audio playback and library streaming.",
        "Mood Recommendation Engine: Utilizes an AI intelligence layer to recommend track vectors tailored to specific user emotional moods.",
        "Data Persistence Infrastructure: Implements a structured SQL Server database cluster to manage custom playlists, ratings, and social discovery relationships.",
        "Retro UI Aesthetic: Wrapped in a highly stylistic, responsive retro terminal interface built with custom styled-components.",
      ],
      github: "https://github.com/sub-aina/DroptheDB",
    },
  },
  {
    id: "sudoku",
    hex: "0x05",
    palette: palette[4],
    face: {
      postage: "BACKTRACK",
      den: { num: "0x05", unit: "" },
      index: "9×9 · CONSTRAINT · 0x05",
      brand: "SUDOKU_ASM",
      parser: "LOW_LEVEL",
      motif: M.sudoku(),
      postmark: P.pmTarget(),
    },
    dossier: {
      title: "Assembly x86 Sudoku Game",
      tagline: "Interactive, low-level Assembly matrix game utilizing programmatic solvers and computer vision board generation.",
      stack: ["Assembly", "Image Processing", "Low-level Optimization"],
      features: [
        "Low-Level Assembly Solver: Programmed entirely in low-level Assembly code using register-level bitwise optimization techniques.",
        "Constraint Propagation: Built an analytical constraint propagation matrix to prune invalid grid positions dynamically.",
        "Backtracking Solver: Implements a raw recursive backtracking search algorithm to efficiently solve complex puzzles.",
        "Computer Vision Ingestion: Features basic image processing logic to convert physical sudoku board images into readable data arrays.",
      ],
      github: "https://github.com/sub-aina/sudoku",
    },
  },
  {
    id: "terminal-assistant",
    hex: "0x06",
    palette: palette[5],
    face: {
      postage: "AI",
      den: { num: "0.1", unit: "s" },
      index: "COMPLETE · EXPLAIN · AUTOMATE · 0x06",
      brand: "TERM_ASST",
      parser: "LOCAL_LLM",
      motif: M.terminal(),
      postmark: P.pmStream(),
    },
    dossier: {
      title: "AI Terminal Assistant",
      tagline: "AI-powered terminal assistant for enhanced command-line productivity and automation. Built with Python to help streamline development workflows.",
      stack: ["Python", "FastAPI", "Ollama", "Mistral", "Bash", "TypeScript"],
      features: [
        "AI Command Suggestions: Smart terminal completions that predict arguments and flags as you type, powered by local Mistral via Ollama.",
        "Command Explanation API: Explain any shell command instantly via a /explain endpoint — works with curl, no GUI needed.",
        "Bash Completion Integration: Functional bash completion script that hooks directly into your shell for inline AI completions.",
        "Local-First Architecture: Everything runs locally through Ollama — no data leaves your machine, no API keys required.",
      ],
      github: "https://github.com/sub-aina/terminal-assistant.git",
    },
  },
];
