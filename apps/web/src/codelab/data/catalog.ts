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
      "Learn how to run Google's Gemma 4 E2B offline with flutter_edge_ai 2.9 (LiteRT-LM), manage a unified model lifecycle and persistent openChat KV-cache without native leaks, build a disk-backed SQLite FTS5 BM25 RAG engine with reliable calendar UPSERTs, drive real on-device Tool Calling, and understand how SautiLM Research builds compact specialized SLMs.",
    summaryFr:
      "Apprenez à exécuter Gemma 4 E2B hors ligne avec flutter_edge_ai 2.9 (LiteRT-LM), maîtriser un cycle de vie modèle unifié et le cache KV persistant de openChat sans fuite native, concevoir un RAG local SQLite FTS5 BM25 avec UPSERT fiable, piloter le vrai Tool Calling embarqué et comprendre comment SautiLM Research conçoit des SLM spécialisés compacts.",
    metaEn: "45 min | 9 Steps",
    metaFr: "45 min | 9 étapes",
    datePublished: "2026-10-28",
    dateModified: "2026-12-15",
    keywords:
      "On-Device AI with Flutter and Gemma, flutter_edge_ai, flutter_edge_ai_litertlm, flutter_edge_ai_diagnostics, flutter_gemma, Google Gemma, Gemma 4, SautiLM Research, SautiLM, LiteRT-LM, Offline AI Mobile Apps Africa, droidCon Uganda 2026, Kampala, Gemmea, GDG on Campus UCB Build with Gemma 2026, SQLite FTS5 RAG, BM25 Local RAG, On-Device Tool Calling, Georges Byona, Georges Losingson, Byona Georges, glosings0n, @glosings0n, Losingson, Losings0n, @losingson, g-losingson, MusanTek, Musan Tek, FlutterFire Summer Camp, FlutterFire Camp",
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
      "Architect end-to-end type-safe AI agents in pure Dart for East, Central, and West Africa B2B corridors. Share schemantic contracts between a GenkitRouter Shelf server (built-in CORS) and Flutter client, enforce two-phase human-in-the-loop toolApproval via interrupt.restart, stream structured output with defineRemoteAction, and prove every invariant with 5 automated tests.",
    summaryFr:
      "Concevez des agents IA typés de bout en bout en Dart pour des corridors B2B africains. Partagez des schémas schemantic entre un serveur Shelf GenkitRouter (CORS natif) et un client Flutter, sécurisez vos outils avec validation humaine en deux phases (toolApproval et interrupt.restart), streamez des sorties structurées avec defineRemoteAction et prouvez chaque invariant par 5 tests automatisés.",
    metaEn: "45 min | 8 Steps",
    metaFr: "45 min | 8 étapes",
    datePublished: "2026-10-28",
    dateModified: "2026-12-21",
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
      'Eliminate the "Verification Tax" of AI-assisted coding. Connect the official dart mcp-server to live analyzer diagnostics, lsp, widget_inspector, and hot reload, write a zero-drift AGENTS.md constitution, author reusable SKILL.md workflows, and build a standalone architecture-guard MCP server in Dart with genkit_mcp verified over stdio JSON-RPC.',
    summaryFr:
      'Éliminez la taxe de vérification du développement assisté par IA. Connectez le serveur officiel dart mcp-server aux diagnostics de l\'analyseur, lsp, widget_inspector et Hot Reload, rédigez une constitution AGENTS.md sans dérive, créez des skills SKILL.md réutilisables et un serveur MCP garde-fou en Dart avec genkit_mcp vérifié sur stdio.',
    metaEn: "40 min | 8 Steps",
    metaFr: "40 min | 8 étapes",
    datePublished: "2026-10-28",
    dateModified: "2026-12-22",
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
      "Hybrid AI in Flutter with genkit_hybrid, Firebase AI Logic & flutter_edge_ai",
    titleFr:
      "IA hybride sur Flutter avec genkit_hybrid, Firebase AI Logic et flutter_edge_ai",
    summaryEn:
      "Apply Sasha Denisov's genkit_hybrid routing architecture to an African rural field cooperative app with zero mock stubs in lib/. Combine flutter_edge_ai (genkit_flutter_edge_ai 0.13), flutter_edge_ai_diagnostics, an isolated firebase_ai GenkitPlugin (App Check), daily USD cloud budget caps, and a fail-closed Genkit Shelf server, proven by 8 unit tests.",
    summaryFr:
      "Mettez en pratique l'architecture genkit_hybrid de Sasha Denisov sur une application terrain africaine sans bouchons factices dans lib/. Combinez flutter_edge_ai (genkit_flutter_edge_ai 0.13), flutter_edge_ai_diagnostics, un GenkitPlugin firebase_ai isolé (App Check), un plafond quotidien USD et un serveur Genkit Shelf fail-closed, validés par 8 tests unitaires.",
    metaEn: "50 min | 8 Steps",
    metaFr: "50 min | 8 étapes",
    datePublished: "2026-10-28",
    dateModified: "2026-12-21",
    keywords:
      "genkit_hybrid, genkit_flutter_edge_ai, flutter_edge_ai_diagnostics, Firebase AI Logic, firebase_ai, Genkit Dart, genkit, genkit_shelf, LiteRT-LM, flutter_edge_ai, flutter_edge_ai_litertlm, Sasha Denisov, Hybrid AI Architecture Flutter, Hybrid AI Africa, Offline AI Cooperative Africa, defineHybridRouter, Firebase App Check AI, gemini-flash-latest, Server-Side Security Invariants, Edge AI vs Cloud AI Flutter, Georges Byona, Georges Losingson, Byona Georges, glosings0n, @glosings0n, Losingson, Losings0n, @losingson, g-losingson, MusanTek, Musan Tek, FlutterFire Summer Camp, FlutterFire Camp",
    headerTitleEn:
      "Hybrid AI in Flutter: genkit_hybrid, Firebase AI Logic & flutter_edge_ai",
    headerTitleFr:
      "IA hybride sur Flutter : genkit_hybrid, Firebase AI Logic et flutter_edge_ai",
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
      "Automation with Google Apps Script Workshop - GDG Google Workspace Training",
    titleFr:
      "Workshop automatisation avec Google Apps Script - GDG Formation Google Workspace",
    summaryEn:
      "Conceived for Day 5 of the intensive Google Workspace masterclass delivered across GDG Afrique Francophone, GDG Pointe-Noire, and GDG on Campus CUEA. Build 8 interconnected automations across Gmail, Forms, Sheets, People API CRM, Slides vector e-certificates, Calendar API v3 Google Meet office hours, Docs, and XSS-safe Web Apps.",
    summaryFr:
      "Conçu pour le Jour 5 du parcours intensif Google Workspace dispensé auprès de GDG Afrique Francophone, GDG Pointe-Noire et GDG on Campus CUEA. Réalisez 8 automatisations interconnectées : Gmail, Forms, Sheets, CRM People API, e-certificats vectoriels Slides, créneaux Meet via Calendar API v3, Docs et Web Apps sécurisées contre le XSS.",
    metaEn: "60 min | 10 Steps",
    metaFr: "60 min | 10 étapes",
    datePublished: "2026-10-29",
    dateModified: "2026-12-23",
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

export const LATEST_CODELAB_MODIFIED = CODELAB_CATALOG.reduce(
  (latest, item) => (item.dateModified > latest ? item.dateModified : latest),
  "2026-10-28",
);

export function getCodelabBySlug(slug: string): CodelabSummary | undefined {
  return CODELAB_CATALOG.find((item) => item.slug === slug);
}
