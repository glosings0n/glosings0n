export interface CodelabSummary {
  slug: string;
  id: string;
  tags: string[];
  titleEn: string;
  titleFr: string;
  summaryEn: string;
  summaryFr: string;
  metaEn: string;
  metaFr: string;
  datePublished: string;
  dateModified: string;
  keywords: string;
  headerTitleEn: string;
  headerTitleFr: string;
  initialTimeLeft: string;
  githubUrl?: string;
  footerRoleEn: string;
  footerRoleFr: string;
  footerTrackLabelEn: string;
  footerTrackLabelFr: string;
  footerTrackValue: string;
  copyrightYear: number;
}

export const CODELAB_CATALOG: CodelabSummary[] = [
  {
    slug: "flutter-gemma-droidcon-ug-2026",
    id: "card-droidcon-ug-2026",
    tags: [
      "droidCon Uganda 2026",
      "flutter_edge_ai",
      "Gemma 4 / LiteRT-LM",
      "SQLite FTS5 RAG",
    ],
    titleEn:
      "On-Device AI with Flutter & Gemma: Building Offline-First AI Mobile Apps for Africa",
    titleFr:
      "IA embarquée avec Flutter & Gemma : concevoir des applications mobiles IA hors ligne",
    summaryEn:
      "Learn how to run Google's Gemma 4 E2B and open-weights SLMs offline with flutter_edge_ai 2.8 (LiteRT-LM), manage openSession/openChat lifecycles without native leaks, build a disk-backed SQLite FTS5 BM25 RAG engine, drive real on-device Tool Calling, and export Gemma 3 270M with litert-torch.",
    summaryFr:
      "Apprenez à exécuter Gemma 4 E2B et des SLM open-weights hors ligne avec flutter_edge_ai 2.8 (LiteRT-LM), maîtriser le cycle de vie openSession/openChat sans fuite native, concevoir un RAG local SQLite FTS5 BM25, piloter le vrai Tool Calling embarqué et exporter Gemma 3 270M avec litert-torch.",
    metaEn: "48 min | 9 Steps",
    metaFr: "48 min | 9 étapes",
    datePublished: "2026-10-28",
    dateModified: "2026-12-03",
    keywords:
      "On-Device AI with Flutter and Gemma, flutter_edge_ai, flutter_edge_ai_litertlm, flutter_edge_ai_diagnostics, flutter_gemma, Google Gemma, Gemma 4, Gemma 3 270M, Phi, Qwen, DeepSeek, SmolLM, LiteRT-LM, MediaPipe LLM Inference, Offline AI Mobile Apps Africa, droidCon Uganda 2026, Kampala, Gemmea, GDG on Campus UCB Build with Gemma 2026, SQLite FTS5 RAG, BM25 Local RAG, Gemma 3 Knowledge Distillation, INT4 Quantization, litert-torch, Georges Byona, Georges Losingson, Byona Georges, glosings0n, @glosings0n, Losingson, Losings0n, @losingson, g-losingson, MusanTek, Musan Tek, FlutterFire Summer Camp, FlutterFire Camp",
    headerTitleEn: "On-Device AI with Flutter & Gemma (droidCon Uganda 2026)",
    headerTitleFr: "IA embarquée avec Flutter & Gemma (droidCon Uganda 2026)",
    initialTimeLeft: "45 min left",
    githubUrl: "https://github.com/glosings0n/gemmea",
    footerRoleEn: "Speaker:",
    footerRoleFr: "Intervenant :",
    footerTrackLabelEn: "Event:",
    footerTrackLabelFr: "Événement :",
    footerTrackValue: "droidCon Uganda 2026 | Kampala",
    copyrightYear: 2026,
  },
  {
    slug: "genkit-dart-agentic-workflows",
    id: "card-genkit-dart",
    tags: ["Genkit Dart", "Dart Shelf", "schemantic", "Flutter Streaming"],
    titleEn:
      "Full-Stack Agentic Dart: Building End-to-End Typed AI Agents with Genkit Dart & Shelf",
    titleFr:
      "Full-Stack Agentic Dart : construire des agents IA typés de bout en bout avec Genkit Dart & Shelf",
    summaryEn:
      "Architect end-to-end type-safe AI agents in pure Dart. Share schemantic contracts between a GenkitRouter Shelf server and Flutter client, enforce two-phase human-in-the-loop toolApproval via interrupt.restart, and stream structured output in a single pass with defineRemoteAction.",
    summaryFr:
      "Concevez des agents IA typés de bout en bout en Dart. Partagez des schémas schemantic entre un serveur Shelf GenkitRouter et un client Flutter, sécurisez vos outils avec validation humaine en deux phases (toolApproval et interrupt.restart) et streamez des sorties structurées en une seule passe via defineRemoteAction.",
    metaEn: "45 min | 8 Steps",
    metaFr: "45 min | 8 étapes",
    datePublished: "2026-10-28",
    dateModified: "2026-12-03",
    keywords:
      "Full-Stack Agentic Dart, Genkit Dart, genkit, genkit_google_genai, genkit_shelf, GenkitRouter, genkit_middleware, schemantic, schemantic_builder, Dart AI Agents, Flutter AI Client, defineRemoteAction, defineFlow, defineTool, toolApproval, interrupt.restart, Human in the Loop AI, Dart Shelf Server, Gemini 2.5 Flash, Georges Byona, Georges Losingson, Byona Georges, glosings0n, @glosings0n, Losingson, Losings0n, @losingson, g-losingson, MusanTek, Musan Tek, FlutterFire Summer Camp, FlutterFire Camp",
    headerTitleEn: "Full-Stack Agentic Dart: Genkit Dart & Shelf",
    headerTitleFr: "Full-Stack Agentic Dart : Genkit Dart & Shelf",
    initialTimeLeft: "45 min left",
    footerRoleEn: "Author:",
    footerRoleFr: "Auteur :",
    footerTrackLabelEn: "Track:",
    footerTrackLabelFr: "Parcours :",
    footerTrackValue: "Developer Community | AI & Dart Engineering",
    copyrightYear: 2026,
  },
  {
    slug: "agentic-coding-flutter-mcp-skills",
    id: "card-agentic-coding-mcp",
    tags: [
      "Agentic Coding",
      "Dart MCP Server",
      "AGENTS.md & Skills",
      "Clean Architecture",
    ],
    titleEn:
      "Agentic Coding for Flutter: Mastering Dart MCP Server, AGENTS.md & Custom Skills",
    titleFr:
      "Agentic Coding pour Flutter : maîtriser Dart MCP Server, AGENTS.md et les skills personnalisés",
    summaryEn:
      'Eliminate the "Verification Tax" of AI-assisted coding. Connect the official dart mcp-server to live analyzer diagnostics, lsp, widget_inspector, and hot reload, write a zero-drift AGENTS.md constitution, author reusable SKILL.md workflows, and build a standalone architecture-guard MCP server in Dart with genkit_mcp.',
    summaryFr:
      'Éliminez la "Verification Tax" du développement assisté par IA. Connectez le serveur officiel dart mcp-server aux diagnostics de l\'analyseur, lsp, widget_inspector et Hot Reload, rédigez une constitution AGENTS.md sans dérive, créez des skills SKILL.md réutilisables et un serveur MCP autonome en Dart avec genkit_mcp.',
    metaEn: "40 min | 8 Steps",
    metaFr: "40 min | 8 étapes",
    datePublished: "2026-10-28",
    dateModified: "2026-12-03",
    keywords:
      "Agentic Coding for Flutter, Dart MCP Server, dart mcp-server, Model Context Protocol Flutter, AGENTS.md Flutter, SKILL.md Agent Skills, genkit_mcp Dart, Genkit Dart Middleware, Vibe Coding vs Agentic Engineering, AI Verification Tax, Flutter Clean Architecture AI Agent, Georges Byona, Georges Losingson, Byona Georges, glosings0n, @glosings0n, Losingson, Losings0n, @losingson, g-losingson, MusanTek, Musan Tek, FlutterFire Summer Camp, FlutterFire Camp",
    headerTitleEn:
      "Agentic Coding for Flutter: Mastering Dart MCP Server, AGENTS.md & Custom Skills",
    headerTitleFr:
      "Agentic Coding pour Flutter : maîtriser Dart MCP Server, AGENTS.md et les skills personnalisés",
    initialTimeLeft: "40 min left",
    footerRoleEn: "Author:",
    footerRoleFr: "Auteur :",
    footerTrackLabelEn: "Track:",
    footerTrackLabelFr: "Parcours :",
    footerTrackValue: "Developer Community | Agentic Engineering",
    copyrightYear: 2026,
  },
  {
    slug: "hybrid-ai-firebase-litert-flutter",
    id: "card-hybrid-ai-flutter",
    tags: [
      "genkit_hybrid",
      "Firebase AI Logic",
      "Genkit Dart",
      "flutter_edge_ai",
    ],
    titleEn:
      "Hybrid AI in Flutter with genkit_hybrid, Firebase AI Logic & LiteRT-LM",
    titleFr:
      "IA hybride sur Flutter avec genkit_hybrid, Firebase AI Logic et LiteRT-LM",
    summaryEn:
      "Architect production 3-tier hybrid AI in Flutter with zero mock stubs in lib/. Combine genkit_hybrid, genkit_flutter_edge_ai, flutter_edge_ai_diagnostics, an isolated firebase_ai GenkitPlugin (App Check), and a fail-closed Genkit Shelf server, backed by 6 unit tests.",
    summaryFr:
      "Concevez une architecture IA hybride à 3 niveaux prête pour la production sur Flutter sans bouchons factices dans lib/. Combinez genkit_hybrid, genkit_flutter_edge_ai, flutter_edge_ai_diagnostics, un GenkitPlugin firebase_ai isolé (App Check) et un serveur Genkit Shelf fail-closed, validés par 6 tests unitaires.",
    metaEn: "50 min | 8 Steps",
    metaFr: "50 min | 8 étapes",
    datePublished: "2026-10-28",
    dateModified: "2026-12-03",
    keywords:
      "genkit_hybrid, genkit_flutter_edge_ai, flutter_edge_ai_diagnostics, Firebase AI Logic, firebase_ai, Genkit Dart, genkit, genkit_shelf, LiteRT-LM, flutter_edge_ai, flutter_edge_ai_litertlm, Hybrid AI Architecture Flutter, defineHybridRouter, Firebase App Check AI, gemini-flash-latest, Server-Side Security Invariants, Edge AI vs Cloud AI Flutter, Georges Byona, Georges Losingson, Byona Georges, glosings0n, @glosings0n, Losingson, Losings0n, @losingson, g-losingson, MusanTek, Musan Tek, FlutterFire Summer Camp, FlutterFire Camp",
    headerTitleEn:
      "Hybrid AI in Flutter: genkit_hybrid, Firebase AI Logic & LiteRT-LM",
    headerTitleFr:
      "IA hybride sur Flutter : genkit_hybrid, Firebase AI Logic et LiteRT-LM",
    initialTimeLeft: "50 min left",
    footerRoleEn: "Author:",
    footerRoleFr: "Auteur :",
    footerTrackLabelEn: "Track:",
    footerTrackLabelFr: "Parcours :",
    footerTrackValue: "Developer Community | Full-Stack & Edge AI",
    copyrightYear: 2026,
  },
  {
    slug: "apps-script-workspace-automation",
    id: "card-apps-script-workshop",
    tags: [
      "GDG Workspace Training",
      "Google Apps Script",
      "Workspace Automation",
      "Web App Dashboard",
    ],
    titleEn:
      "Automation with Google Apps Script Workshop | GDG - Google Workspace Training",
    titleFr:
      "Workshop automatisation avec Google Apps Script | GDG - Formation Google Workspace",
    summaryEn:
      "Conceived for Day 5 of the intensive Google Workspace masterclass delivered across GDG Afrique Francophone, GDG Pointe-Noire, and GDG on Campus CUEA. Build 8 interconnected automations across Gmail, Forms, Sheets, People API CRM, Slides vector e-certificates, Calendar API v3 Google Meet office hours, Docs, and XSS-safe Web Apps.",
    summaryFr:
      "Conçu pour le Jour 5 du parcours intensif Google Workspace dispensé auprès de GDG Afrique Francophone, GDG Pointe-Noire et GDG on Campus CUEA. Réalisez 8 automatisations interconnectées : Gmail, Forms, Sheets, CRM People API, e-certificats vectoriels Slides, créneaux Meet via Calendar API v3, Docs et Web Apps sécurisées contre le XSS.",
    metaEn: "60 min | 10 Steps",
    metaFr: "60 min | 10 étapes",
    datePublished: "2026-10-29",
    dateModified: "2026-12-03",
    keywords:
      "Google Apps Script, Apps Script Automation, Google Workspace Training, GDG, GDG Afrique Francophone, GDG Pointe-Noire, GDG on Campus CUEA, SpreadsheetApp, GmailApp, DriveApp, SlidesApp, DocumentApp, FormApp, People API, Calendar API v3, HtmlService, Web App Apps Script, Google Workspace Automation, Georges Byona, Georges Losingson, Byona Georges, glosings0n, @glosings0n, Losingson, Losings0n, @losingson, g-losingson, MusanTek, Musan Tek, FlutterFire Summer Camp, FlutterFire Camp",
    headerTitleEn: "Automation with Google Apps Script Workshop",
    headerTitleFr: "Workshop automatisation avec Google Apps Script",
    initialTimeLeft: "60 min left",
    footerRoleEn: "Author:",
    footerRoleFr: "Auteur :",
    footerTrackLabelEn: "Track:",
    footerTrackLabelFr: "Parcours :",
    footerTrackValue: "Google Workspace Training",
    copyrightYear: 2026,
  },
];

export function getCodelabBySlug(slug: string): CodelabSummary | undefined {
  return CODELAB_CATALOG.find((item) => item.slug === slug);
}
