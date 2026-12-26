import { FlutterFireCampWordmark, MusanTekWordmark } from "@repo/ui";
import { Callout } from "@/codelab/components/Callout";
import { CodeWindow } from "@/codelab/components/CodeWindow";
import type { CodelabDefinition } from "./types";

function Step1() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. Context &amp; the &quot;Why&quot;: escaping the vibe-coding verification tax</h3>
        <p>
          Across production Flutter and Dart teams using AI coding assistants daily, a recurring paradox has emerged: raw code generation is faster than ever, yet engineers spend hours fixing hallucinated <code>pub.dev</code> APIs, unbounded <code>RenderFlex</code> layout overflows, leaked <code>BuildContext</code> references across async gaps, and broken layer boundaries where data-layer DTOs leak directly into UI widgets.
        </p>
        <p>
          This hidden productivity drain is the <strong>Verification Tax</strong>. It happens when developers rely on unconstrained <em>vibe-coding</em> (prompting an LLM without compiler grounding or architectural contracts) instead of <strong>Agentic Engineering</strong>.
        </p>
        <Callout
          variant={"info"}
          iconName={"info"}
          titleEn={"Core thesis of agentic engineering"}
          titleFr={"Thèse centrale de l'agentic engineering"}
        >
          <p>
            An AI coding agent is only as reliable as the tools it can invoke, the architectural constitution it must obey, and the deterministic verification loop that gates its output.
          </p>
        </Callout>
        <div className={"table-responsive"}>
          <table className={"codelab-table"}>
            <thead>
              <tr>
                <th>Engineering dimension</th>
                <th>Unconstrained vibe-coding</th>
                <th>Deterministic agentic engineering</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Compiler &amp; runtime awareness</strong></td>
                <td>Blind text prediction; guesses method signatures</td>
                <td>Live AST &amp; VM introspection via <code>dart mcp-server</code></td>
              </tr>
              <tr>
                <td><strong>Architectural boundaries</strong></td>
                <td>Imports data/network classes directly inside widgets</td>
                <td>Governed by a root <code>AGENTS.md</code> constitution</td>
              </tr>
              <tr>
                <td><strong>Context window hygiene</strong></td>
                <td>Bloated prompts that degrade model reasoning</td>
                <td>Modular on-demand <code>SKILL.md</code> procedural files</td>
              </tr>
              <tr>
                <td><strong>Domain guardrails</strong></td>
                <td>Manual human code review after every prompt</td>
                <td>Custom project MCP tools built with <code>genkit_mcp</code></td>
              </tr>
              <tr>
                <td><strong>Definition of done</strong></td>
                <td>&quot;It looks plausible in the chat window&quot;</td>
                <td><code>dart format</code>, <code>flutter analyze --fatal-infos</code> &amp; <code>flutter test</code> pass</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>2. Learning goals &amp; what you will build</h3>
        <p>
          By the end of this hands-on codelab, you will design and verify a complete <strong>Agentic Flutter engineering workspace</strong> (<code>agentic_telemetry_demo</code>):
        </p>
        <ol>
          <li>
            <strong>Wire the official Dart &amp; Flutter MCP server (<code>dart mcp-server</code>):</strong> Connect your IDE or CLI coding agent to the Dart analyzer, pub package manager, live Widget Inspector, and stateful Hot Reload over the Model Context Protocol.
          </li>
          <li>
            <strong>Engineer a zero-drift <code>AGENTS.md</code> constitution:</strong> Write a concise, high-signal project constitution enforcing strict Domain/Application/Presentation separation, immutable entities, explicit <code>Result&lt;T&gt;</code> error handling, and design token invariants.
          </li>
          <li>
            <strong>Build on-demand procedural skills (<code>SKILL.md</code>):</strong> Package complex, multi-step feature scaffolding rules into <code>.agents/skills/flutter-clean-feature/SKILL.md</code> so agents load procedural instructions only when needed.
          </li>
          <li>
            <strong>Implement a governed Flutter telemetry feature:</strong> Build a 100% self-contained Flutter application using <code>flutter_bloc</code>, <code>material_ui</code>, and Dart 3 sealed classes that passes <code>dart format</code> and <code>flutter analyze --fatal-infos</code> with zero issues.
          </li>
          <li>
            <strong>Build a custom architecture-guard MCP server in Dart (<code>genkit_mcp</code>):</strong> Write a standalone MCP server in Dart exposing a live <code>checkLayerImports</code> tool and a <code>project://design-tokens</code> resource, wired cleanly over <code>stdio</code>.
          </li>
          <li>
            <strong>Enforce automated verification loops:</strong> Write deterministic widget tests and cross-platform pre-commit verification commands that stop broken agent code before it lands in your branch.
          </li>
        </ol>
        <h3>3. Prerequisites &amp; system requirements</h3>
        <ul>
          <li>
            <strong>Dart &amp; Flutter SDK:</strong> Dart <code>&gt;=3.12.0</code> (bundles the built-in <code>dart mcp-server</code> and satisfies <code>genkit_mcp ^1.0.3</code>) with a current stable Flutter SDK.
          </li>
          <li>
            <strong>Git:</strong> <code>&gt;=2.40.0</code> for workspace state inspection.
          </li>
          <li>
            <strong>MCP-compatible agent host:</strong> Google Antigravity, Gemini CLI, Cursor, VS Code with GitHub Copilot Agent mode, or Claude Code.
          </li>
        </ul>
        <p>Run the pre-flight verification commands below in your terminal to confirm your local SDK toolchain is ready:</p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Contexte et pourquoi : échapper à la taxe de vérification du vibe-coding</h3>
        <p>
          Dans les équipes Flutter et Dart qui utilisent quotidiennement des assistants IA, un paradoxe coûteux revient sans cesse : la génération brute de code est plus rapide que jamais, mais les ingénieurs passent des heures à corriger des API <code>pub.dev</code> inventées, des débordements <code>RenderFlex</code>, des références <code>BuildContext</code> utilisées après un <code>await</code> ou des DTO de données importés directement dans des widgets.
        </p>
        <p>
          Cette perte de productivité cachée s&apos;appelle la <strong>taxe de vérification (Verification Tax)</strong>. Elle survient lorsqu&apos;on pratique un <em>vibe-coding</em> non contraint (solliciter un LLM sans ancrage dans le compilateur ni contrat architectural) au lieu de l&apos;<strong>Agentic Engineering</strong>.
        </p>
        <Callout
          variant={"info"}
          iconName={"info"}
          titleEn={"Core thesis of agentic engineering"}
          titleFr={"Thèse centrale de l'agentic engineering"}
        >
          <p>
            Un agent de programmation IA n&apos;est fiable que dans la mesure des outils qu&apos;il peut invoquer, de la constitution architecturale à laquelle il obéit et de la boucle de vérification déterministe qui valide son code.
          </p>
        </Callout>
        <div className={"table-responsive"}>
          <table className={"codelab-table"}>
            <thead>
              <tr>
                <th>Dimension d&apos;ingénierie</th>
                <th>Vibe-coding non contraint</th>
                <th>Agentic engineering déterministe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Conscience du compilateur et de la VM</strong></td>
                <td>Prédiction textuelle à l&apos;aveugle ; devine les signatures</td>
                <td>Introspection AST et VM en direct via <code>dart mcp-server</code></td>
              </tr>
              <tr>
                <td><strong>Frontières architecturales</strong></td>
                <td>Importe les classes réseau/données directement dans les widgets</td>
                <td>Gouverné par une constitution racine <code>AGENTS.md</code></td>
              </tr>
              <tr>
                <td><strong>Hygiène de la fenêtre de contexte</strong></td>
                <td>Prompts surchargés qui dégradent le raisonnement</td>
                <td>Fichiers procéduraux modulaires <code>SKILL.md</code> chargés à la demande</td>
              </tr>
              <tr>
                <td><strong>Garde-fous métier</strong></td>
                <td>Revue manuelle humaine après chaque prompt</td>
                <td>Outils MCP personnalisés construits avec <code>genkit_mcp</code></td>
              </tr>
              <tr>
                <td><strong>Définition de terminé</strong></td>
                <td>&quot;Le code a l&apos;air plausible dans le chat&quot;</td>
                <td><code>dart format</code>, <code>flutter analyze --fatal-infos</code> et <code>flutter test</code> passent à 100 %</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>2. Objectifs et ce que vous allez construire</h3>
        <p>
          À la fin de ce codelab pratique, vous aurez conçu et vérifié un <strong>environnement Flutter d&apos;agentic engineering</strong> complet (<code>agentic_telemetry_demo</code>) :
        </p>
        <ol>
          <li>
            <strong>Connecter le serveur MCP officiel Dart et Flutter (<code>dart mcp-server</code>) :</strong> Relier votre IDE ou agent CLI à l&apos;analyseur Dart, au gestionnaire <code>pub</code>, au Widget Inspector en direct et au Hot Reload via le Model Context Protocol.
          </li>
          <li>
            <strong>Concevoir une constitution <code>AGENTS.md</code> zéro-dérive :</strong> Rédiger une constitution concise imposant la séparation Domain/Application/Presentation, l&apos;immuabilité des entités, la gestion d&apos;erreurs explicite via <code>Result&lt;T&gt;</code> et les jetons de design.
          </li>
          <li>
            <strong>Créer des skills procéduraux à la demande (<code>SKILL.md</code>) :</strong> Encapsuler les règles de création de fonctionnalités dans <code>.agents/skills/flutter-clean-feature/SKILL.md</code> pour ne les charger qu&apos;au moment opportun.
          </li>
          <li>
            <strong>Implémenter une feature Flutter gouvernée :</strong> Construire une application Flutter de télémétrie autonome utilisant <code>flutter_bloc</code>, <code>material_ui</code> et les classes scellées Dart 3, passant <code>dart format</code> et <code>flutter analyze --fatal-infos</code> avec zéro problème.
          </li>
          <li>
            <strong>Construire un serveur MCP d&apos;architecture en Dart (<code>genkit_mcp</code>) :</strong> Écrire un serveur MCP autonome exposant l&apos;outil <code>checkLayerImports</code> et la ressource <code>project://design-tokens</code> sur <code>stdio</code>.
          </li>
          <li>
            <strong>Imposer des boucles de vérification automatisées :</strong> Écrire un test de widget déterministe et une porte de vérification multiplateforme qui bloque tout code défectueux avant commit.
          </li>
        </ol>
        <h3>3. Prérequis et configuration système</h3>
        <ul>
          <li>
            <strong>SDK Dart et Flutter :</strong> Dart <code>&gt;=3.12.0</code> (inclut nativement <code>dart mcp-server</code> et répond aux exigences de <code>genkit_mcp ^1.0.3</code>) avec un SDK Flutter stable récent.
          </li>
          <li>
            <strong>Git :</strong> <code>&gt;=2.40.0</code> pour l&apos;inspection de l&apos;espace de travail.
          </li>
          <li>
            <strong>Hôte agent compatible MCP :</strong> Google Antigravity, Gemini CLI, Cursor, VS Code avec GitHub Copilot Agent ou Claude Code.
          </li>
        </ul>
        <p>Exécutez les commandes de vérification pré-vol ci-dessous dans votre terminal pour confirmer que votre chaîne d&apos;outils SDK est prête :</p>
      </div>
      <CodeWindow
        filename={"Terminal | Pre-flight SDK & MCP check (macOS / Linux / Windows PowerShell)"}
        lang={"SH / PS1"}
        code={"# 1. Verify Flutter & Dart SDK versions (Dart >= 3.12.0 required)\nflutter --version\ndart --version\n\n# 2. Verify the built-in Dart MCP server binary responds\ndart mcp-server --help\n\n# 3. Create a clean workspace for this codelab\nflutter create --empty agentic_telemetry_demo\ncd agentic_telemetry_demo\nflutter pub add flutter_bloc material_ui"}
      />
    </>
  );
}

function Step2() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          Without tool grounding, an LLM treats Dart like untyped plain text. It frequently invents named parameters that do not exist in your installed version of <code>flutter_bloc</code> or <code>MaterialApp</code>, and it cannot see runtime layout exceptions thrown inside your running emulator.
        </p>
        <p>
          The Dart SDK ships with a first-party Model Context Protocol server invoked via <code>dart mcp-server</code>. It bridges your coding agent directly to the Dart Analysis Server, the <code>pub</code> package manager, and the Dart Tooling Daemon (DTD) connected to your running Flutter VM.
        </p>
        <h3>Five live capabilities of <code>dart mcp-server</code></h3>
        <div className={"table-responsive"}>
          <table className={"codelab-table"}>
            <thead>
              <tr>
                <th>MCP tool category</th>
                <th>Exposed MCP tool name</th>
                <th>What it replaces in agent workflows</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Static analysis</strong></td>
                <td><code>analyze_files</code></td>
                <td>Eliminates hallucinated imports, type mismatches, and unused variables before you even read the diff.</td>
              </tr>
              <tr>
                <td><strong>AST symbol lookup</strong></td>
                <td><code>lsp</code> (signature help, hover, definitions)</td>
                <td>Lets the agent inspect exact constructor parameters and doc comments from your local <code>.pub-cache</code>.</td>
              </tr>
              <tr>
                <td><strong>Package management</strong></td>
                <td><code>pub</code> / <code>pub_dev_search</code></td>
                <td>Searches <code>pub.dev</code> for current package versions and executes <code>flutter pub add</code> safely.</td>
              </tr>
              <tr>
                <td><strong>Runtime inspection</strong></td>
                <td><code>widget_inspector</code> / <code>get_runtime_errors</code></td>
                <td>Reads live <code>RenderFlex</code> overflow trees and active stack traces directly from the running Flutter app.</td>
              </tr>
              <tr>
                <td><strong>Stateful iteration</strong></td>
                <td><code>hot_reload</code> / <code>hot_restart</code></td>
                <td>Applies edits to the running VM in sub-second cycles and verifies that runtime errors disappear.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>1. Register <code>dart mcp-server</code> in your agent host</h3>
        <p>
          Create the MCP configuration file in your project root for your preferred agent environment (such as <code>.gemini/settings.json</code> for Gemini CLI / Google Antigravity, or <code>.cursor/mcp.json</code> for Cursor):
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Sans ancrage d&apos;outils, un LLM traite le code Dart comme du simple texte non typé. Il invente régulièrement des paramètres nommés absents de votre version installée de <code>flutter_bloc</code> ou <code>MaterialApp</code>, et reste aveugle aux exceptions de rendu déclenchées dans votre émulateur.
        </p>
        <p>
          Le SDK Dart intègre nativement un serveur officiel Model Context Protocol accessible via <code>dart mcp-server</code>. Il connecte directement votre agent de codage au serveur d&apos;analyse Dart, au gestionnaire <code>pub</code> et au Dart Tooling Daemon (DTD) relié à la VM Flutter active.
        </p>
        <h3>Cinq capacités en direct de <code>dart mcp-server</code></h3>
        <div className={"table-responsive"}>
          <table className={"codelab-table"}>
            <thead>
              <tr>
                <th>Catégorie d&apos;outil MCP</th>
                <th>Outil MCP exposé</th>
                <th>Ce qu&apos;il remplace dans le flux de l&apos;agent</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Analyse statique</strong></td>
                <td><code>analyze_files</code></td>
                <td>Élimine les imports hallucinés, erreurs de typage et variables inutilisées avant même la lecture du diff.</td>
              </tr>
              <tr>
                <td><strong>Résolution AST</strong></td>
                <td><code>lsp</code> (signature help, hover, definitions)</td>
                <td>Permet à l&apos;agent d&apos;inspecter les constructeurs exacts et la documentation depuis votre <code>.pub-cache</code> local.</td>
              </tr>
              <tr>
                <td><strong>Gestion de paquets</strong></td>
                <td><code>pub</code> / <code>pub_dev_search</code></td>
                <td>Recherche les versions actuelles sur <code>pub.dev</code> et exécute <code>flutter pub add</code> proprement.</td>
              </tr>
              <tr>
                <td><strong>Inspection runtime</strong></td>
                <td><code>widget_inspector</code> / <code>get_runtime_errors</code></td>
                <td>Lit l&apos;arbre des widgets et les erreurs <code>RenderFlex</code> directement depuis l&apos;application Flutter active.</td>
              </tr>
              <tr>
                <td><strong>Itération stateful</strong></td>
                <td><code>hot_reload</code> / <code>hot_restart</code></td>
                <td>Applique les modifications à la VM active en moins d&apos;une seconde et vérifie la disparition des erreurs.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>1. Enregistrer <code>dart mcp-server</code> dans votre hôte agent</h3>
        <p>
          Créez le fichier de configuration MCP à la racine de votre projet pour votre environnement d&apos;agent (par exemple <code>.gemini/settings.json</code> pour Gemini CLI / Google Antigravity, ou <code>.cursor/mcp.json</code> pour Cursor) :
        </p>
      </div>
      <CodeWindow
        filename={".gemini/settings.json | Workspace MCP server configuration"}
        lang={"JSON"}
        code={"{\n  \"mcpServers\": {\n    \"dart\": {\n      \"command\": \"dart\",\n      \"args\": [\"mcp-server\"],\n      \"env\": {}\n    }\n  }\n}"}
      />
      <Callout
        variant={"warning"}
        iconName={"warning"}
        titleEn={"Controlling exposed tools with --enable and --disable"}
        titleFr={"Contrôler les outils exposés avec --enable et --disable"}
      >
        <p className={"lang-en"}>
          In Dart 3.12+, <code>dart mcp-server</code> manages workspace roots automatically and exposes fine-grained feature toggles via <code>--enable</code> and <code>--disable</code> (for example, <code>--disable flutter</code> on pure Dart backend repositories, replacing the deprecated <code>--tools</code> flag). Run <code>dart mcp-server --help</code> to inspect all available categories.
        </p>
        <p className={"lang-fr"}>
          Depuis Dart 3.12+, <code>dart mcp-server</code> gère les racines automatiquement et expose un filtrage fin via <code>--enable</code> et <code>--disable</code> (par exemple <code>--disable flutter</code> sur un backend pur Dart, en remplacement de l&apos;ancien drapeau <code>--tools</code>). Exécutez <code>dart mcp-server --help</code> pour lister toutes les catégories disponibles.
        </p>
      </Callout>
      <div className={"lang-en"}>
        <h3>2. Launching Flutter with the Dart Tooling Daemon (DTD)</h3>
        <p>
          When you run your Flutter app during an agentic coding session, pass <code>--print-dtd</code> so your agent (or IDE) can attach to the live VM service and inspect the widget tree or trigger Hot Reloads:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Lancer Flutter avec le Dart Tooling Daemon (DTD)</h3>
        <p>
          Lorsque vous lancez votre application Flutter pendant une session de codage agentique, passez le drapeau <code>--print-dtd</code> pour permettre à votre agent d&apos;inspecter l&apos;arbre de widgets ou de déclencher un Hot Reload :
        </p>
      </div>
      <CodeWindow
        filename={"Terminal | Launch Flutter with DTD URI exposed for MCP"}
        lang={"BASH"}
        code={"# Start Flutter on your target device/emulator and print the DTD connection URI\nflutter run --print-dtd\n\n# Example output:\n# The Dart Tooling Daemon is listening on ws://127.0.0.1:58432/AbCdEfGhIjKl=/\n# Your agent passes this URI to the `dtd` MCP tool."}
      />
    </>
  );
}

function Step3() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          <code>dart mcp-server</code> tells the agent whether your code <em>compiles</em>, but it does not tell the agent how your team <em>architects</em> software. Without explicit architectural rules, an agent will happily mix HTTP calls inside <code>StatefulWidget.build()</code>, hardcode hex colors across 40 files, or swallow exceptions with empty <code>catch (_) {"{"}{"}"}</code> blocks.
        </p>
        <p>
          <code>AGENTS.md</code> is the open standard for repository-level instructions read automatically at the start of every session by modern coding agents. Think of <code>AGENTS.md</code> as a <strong>compiler constitution for agent behavior</strong>: concise, unambiguous, and strictly focused on global invariants that apply to every task in the repository.
        </p>
        <h3>Anatomy of a high-signal Flutter <code>AGENTS.md</code></h3>
        <ul>
          <li>
            <strong>Keep it under 150 lines:</strong> Every token in <code>AGENTS.md</code> is injected into every conversation turn. Put universal invariants in <code>AGENTS.md</code> and move task-specific playbooks into modular <code>SKILL.md</code> files (Step 4).
          </li>
          <li>
            <strong>Define strict layer dependency direction:</strong> Explicitly forbid <code>lib/domain/</code> from importing Flutter UI packages (<code>package:flutter/</code>, <code>package:material_ui/</code>), state management, or data-layer DTOs.
          </li>
          <li>
            <strong>Mandate exhaustive pattern matching:</strong> Require Dart 3 <code>sealed class</code> hierarchies for states and results so the compiler forces exhaustive <code>switch</code> expressions in widgets.
          </li>
          <li>
            <strong>Define the verification gate:</strong> Instruct the agent that no task is complete until <code>dart format</code>, <code>analyze_files</code> (or <code>flutter analyze --fatal-infos</code>), and <code>flutter test</code> pass with zero issues.
          </li>
        </ul>
        <p>Create the following <code>AGENTS.md</code> file at the root of your <code>agentic_telemetry_demo</code> workspace:</p>
      </div>
      <div className={"lang-fr"}>
        <p>
          <code>dart mcp-server</code> indique à l&apos;agent si votre code <em>compile</em>, mais ne lui dit pas comment votre équipe <em>architecture</em> ses logiciels. Sans règles architecturales explicites, un agent mélangera volontiers des appels HTTP dans <code>StatefulWidget.build()</code>, codera en dur des couleurs dans 40 fichiers ou masquera des exceptions avec des blocs <code>catch (_) {"{"}{"}"}</code> vides.
        </p>
        <p>
          <code>AGENTS.md</code> est le standard ouvert d&apos;instructions au niveau du dépôt, lu automatiquement au début de chaque session par les agents de codage modernes. Considérez <code>AGENTS.md</code> comme une <strong>constitution pour le comportement de l&apos;agent</strong> : concise, sans ambiguïté et concentrée sur les invariants globaux qui s&apos;appliquent à chaque tâche.
        </p>
        <h3>Anatomie d&apos;un <code>AGENTS.md</code> Flutter à fort signal</h3>
        <ul>
          <li>
            <strong>Rester sous les 150 lignes :</strong> Chaque jeton de <code>AGENTS.md</code> est injecté à chaque tour de conversation. Placez uniquement les invariants universels dans <code>AGENTS.md</code> et déportez les procédures spécifiques dans des fichiers modulaires <code>SKILL.md</code> (Étape 4).
          </li>
          <li>
            <strong>Définir la direction stricte des dépendances :</strong> Interdire explicitement à <code>lib/domain/</code> d&apos;importer des paquets UI Flutter (<code>package:flutter/</code>, <code>package:material_ui/</code>), la gestion d&apos;état ou les DTO de la couche données.
          </li>
          <li>
            <strong>Imposer le pattern matching exhaustif :</strong> Exiger des hiérarchies <code>sealed class</code> Dart 3 pour les états et résultats afin que le compilateur impose des expressions <code>switch</code> exhaustives dans les widgets.
          </li>
          <li>
            <strong>Définir la porte de vérification :</strong> Instruire l&apos;agent qu&apos;aucune tâche n&apos;est terminée tant que <code>dart format</code>, <code>analyze_files</code> (ou <code>flutter analyze --fatal-infos</code>) et <code>flutter test</code> ne retournent pas zéro problème.
          </li>
        </ul>
        <p>Créez le fichier <code>AGENTS.md</code> suivant à la racine de votre projet <code>agentic_telemetry_demo</code> :</p>
      </div>
      <CodeWindow
        filename={"AGENTS.md | Root architectural constitution for Flutter agents"}
        lang={"MARKDOWN"}
        code={"# AGENTS.md | Flutter & Dart Engineering Constitution\n\nThese architectural and verification rules are mandatory across all files in this repository.\n\n## 1. Strict layered architecture & dependency rule\n- `lib/domain/`: Pure Dart only. Contains immutable entities, value objects, `sealed class Result<T>`, and `abstract interface class` repository contracts.\n  - Forbidden in `lib/domain/`: Never import `package:flutter/...`, `package:material_ui/...`, `package:flutter_bloc/...`, HTTP clients, or JSON serialization packages.\n- `lib/application/`: State management (`Cubit` / `Bloc`) and use-case orchestration.\n  - Every state hierarchy must be a `sealed class` with `final class` subtypes (`Initial`, `Loading`, `Loaded`, `Error`).\n- `lib/main.dart` & `lib/presentation/`: Flutter widgets consuming `Cubit`/`Bloc` states via exhaustive Dart 3 `switch` expressions.\n  - Widgets must not instantiate repositories directly or perform raw I/O inside `build()`.\n\n## 2. Error handling & type safety invariants\n- Never throw raw strings or swallow exceptions with empty `catch (_) {}` blocks.\n- All repository methods that can fail must return `Future<Result<T>>` (`Success<T>` or `Failure<T>` with `message` and `code`).\n- Always use `const` constructors wherever possible and keep `dart format` clean.\n\n## 3. UI design tokens & accessibility\n- Surface Primary: `Color(0xFF070A13)` | Surface Card: `Color(0xFF0F1424)` | Border: `Color(0xFF202B46)`\n- Accent Cyan: `Color(0xFF00B0FF)` | Accent Blue: `Color(0xFF02569B)`\n- Status Nominal: `Color(0xFF10B981)` | Degraded: `Color(0xFFF59E0B)` | Critical: `Color(0xFFEF4444)`\n- Zero gradients: use solid fills and crisp `1px` borders (`Border.all(color: Color(0xFF202B46))`).\n- Every interactive `IconButton` or action button must include a stable `Key(...)` for deterministic widget testing and a descriptive `tooltip`.\n\n## 4. Mandatory MCP & verification workflow\n1. Before adding any dependency, query `pub_dev_search` via the Dart MCP server.\n2. After creating or modifying any Dart file, run `dart format` and the `analyze_files` MCP tool (or `flutter analyze --fatal-infos`).\n3. Never report a task as finished until `flutter analyze --fatal-infos` and `flutter test` pass with 0 warnings and 0 failures."}
      />
    </>
  );
}

function Step4() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          A common mistake when adopting AI agents is dumping 3 000 lines of feature templates, database migration guides, release checklists, and widget testing recipes into <code>AGENTS.md</code>. When your root instruction file grows too large, the agent suffers from <strong>instruction dilution</strong> (attention degradation in the middle of long prompts) and burns unnecessary context tokens on every chat turn.
        </p>
        <p>
          The solution is <strong>Agent Skills</strong>: self-contained folders inside <code>.agents/skills/&lt;skill-name&gt;/SKILL.md</code>. Each skill begins with a compact YAML frontmatter containing only <code>name</code> and <code>description</code>. At startup, the agent reads <em>only</em> the 2-line YAML frontmatter of each skill. When your prompt matches a skill&apos;s description, the agent dynamically loads the full <code>SKILL.md</code> body into context.
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Une erreur fréquente lors de l&apos;adoption d&apos;agents IA consiste à déverser 3 000 lignes de modèles de fonctionnalités, de guides de migration SQLite, de checklists de publication et de recettes de tests dans <code>AGENTS.md</code>. Lorsque le fichier racine devient trop volumineux, l&apos;agent souffre de <strong>dilution d&apos;instructions</strong> (dégradation de l&apos;attention au milieu de longs contextes) et consomme inutilement des milliers de jetons à chaque message.
        </p>
        <p>
          La solution repose sur les <strong>Agent Skills</strong> : des dossiers modulaires situés dans <code>.agents/skills/&lt;nom-du-skill&gt;/SKILL.md</code>. Chaque skill commence par un en-tête YAML compact contenant uniquement <code>name</code> et <code>description</code>. Au démarrage, l&apos;agent ne lit <em>que</em> ces deux lignes. Lorsque votre demande correspond à la description du skill, l&apos;agent charge dynamiquement le contenu complet de <code>SKILL.md</code>.
        </p>
      </div>
      <Callout
        variant={"success"}
        iconName={"success"}
        titleEn={"Rule of thumb: AGENTS.md vs. SKILL.md"}
        titleFr={"Règle pratique : AGENTS.md vs SKILL.md"}
      >
        <p className={"lang-en"}>
          Put <strong>&quot;What must always be true&quot;</strong> (invariants, forbidden imports, verification gates) in <code>AGENTS.md</code>. Put <strong>&quot;How to execute a specific workflow step-by-step&quot;</strong> (scaffolding a feature, writing FFI bindings, migrating tests) in <code>.agents/skills/&lt;name&gt;/SKILL.md</code>.
        </p>
        <p className={"lang-fr"}>
          Placez <strong>&quot;Ce qui doit toujours être vrai&quot;</strong> (invariants, imports interdits, portes de validation) dans <code>AGENTS.md</code>. Placez <strong>&quot;Comment exécuter une procédure étape par étape&quot;</strong> (créer une feature, générer des bindings FFI, écrire des tests) dans <code>.agents/skills/&lt;nom&gt;/SKILL.md</code>.
        </p>
      </Callout>
      <div className={"lang-en"}>
        <h3>Create the <code>flutter-clean-feature</code> skill</h3>
        <p>Create the file <code>.agents/skills/flutter-clean-feature/SKILL.md</code> in your workspace:</p>
      </div>
      <div className={"lang-fr"}>
        <h3>Créer le skill <code>flutter-clean-feature</code></h3>
        <p>Créez le fichier <code>.agents/skills/flutter-clean-feature/SKILL.md</code> dans votre espace de travail :</p>
      </div>
      <CodeWindow
        filename={".agents/skills/flutter-clean-feature/SKILL.md | On-demand procedural skill"}
        lang={"MARKDOWN"}
        code={"---\nname: flutter-clean-feature\ndescription: Step-by-step playbook for scaffolding, wiring, and widget-testing a layered Flutter feature with pure Dart domain models, Cubit state management, and exhaustive switch expressions. Use whenever creating or refactoring a Flutter feature.\n---\n\n# Flutter Clean Feature Scaffolding Playbook\n\nFollow these exact steps in order whenever asked to create or update a feature:\n\n## Step 1: Pure domain layer (`lib/domain/<feature>.dart`)\n1. Define immutable entities with `final` fields, `const` constructors, and `copyWith`.\n2. Compute derived domain properties (such as `HealthStatus`) via pure getters on the entity.\n3. Define repository contracts as `abstract interface class` returning `Future<Result<T>>`.\n4. Verify zero `package:flutter/` or `package:material_ui/` imports in this file.\n\n## Step 2: Application state & Cubit (`lib/application/<feature>_cubit.dart`)\n1. Declare a `sealed class <Feature>State` with `const` constructor.\n2. Create four `final class` subtypes: `Initial`, `Loading`, `Loaded`, and `Error`.\n3. In the `Cubit`, emit `Loading`, await the repository's `Result<T>`, and use an exhaustive `switch (result)` with pattern destructuring (`case Success(:final value):`, `case Failure(:final message, :final code):`).\n\n## Step 3: Presentation layer (`lib/main.dart` or `lib/presentation/`)\n1. Inject the `Cubit` via `BlocProvider` and render state via `BlocBuilder`.\n2. Use an exhaustive `switch (state)` expression inside `BlocBuilder.builder`.\n3. Attach explicit `const Key('...')` identifiers to loading indicators, status badges, and action buttons.\n\n## Step 4: Mandatory verification\n1. Write a `testWidgets` test in `test/<feature>_widget_test.dart` covering both the nominal `Loaded` path and the `Error` recovery path.\n2. Run `dart format`, call `analyze_files` via the Dart MCP server, and run `flutter test`."}
      />
    </>
  );
}

function Step5() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          With <code>dart mcp-server</code> active, <code>AGENTS.md</code> at the project root, and <code>.agents/skills/flutter-clean-feature/SKILL.md</code> registered, let us inspect the exact Flutter application produced under these constraints. Every file below is 100% self-contained, pre-formatted with <code>dart format</code>, and verified against <code>flutter analyze --fatal-infos</code>.
        </p>
        <h3>1. Project manifest &amp; analyzer config (<code>pubspec.yaml</code> &amp; <code>analysis_options.yaml</code>)</h3>
        <p>
          Exclude <code>tools/**</code> in root <code>analysis_options.yaml</code> so our standalone Dart MCP server sub-package (Step 6) keeps its own dependencies without triggering false errors during root <code>flutter analyze --fatal-infos</code>:
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Avec <code>dart mcp-server</code> actif, <code>AGENTS.md</code> à la racine et <code>.agents/skills/flutter-clean-feature/SKILL.md</code> enregistré, examinons l&apos;application Flutter complète produite sous ces contraintes. Chaque fichier ci-dessous est autonome, déjà formaté via <code>dart format</code> et vérifié avec <code>flutter analyze --fatal-infos</code>.
        </p>
        <h3>1. Manifeste et configuration d&apos;analyse (<code>pubspec.yaml</code> et <code>analysis_options.yaml</code>)</h3>
        <p>
          Excluez <code>tools/**</code> dans le <code>analysis_options.yaml</code> racine afin que notre sous-paquet serveur MCP autonome (Étape 6) garde ses propres dépendances sans provoquer d&apos;erreurs parasites lors d&apos;un <code>flutter analyze --fatal-infos</code> à la racine :
        </p>
      </div>
      <CodeWindow
        filename={"pubspec.yaml"}
        lang={"YAML"}
        code={"name: agentic_telemetry_demo\ndescription: Deterministic Flutter feature governed by AGENTS.md, Skills, and Dart MCP.\npublish_to: 'none'\nversion: 1.0.0+1\n\nenvironment:\n  sdk: ^3.12.0\n\ndependencies:\n  flutter:\n    sdk: flutter\n  material_ui: ^1.1.0\n  flutter_bloc: ^9.1.2\n\ndev_dependencies:\n  flutter_test:\n    sdk: flutter\n  flutter_lints: ^6.0.0\n\nflutter:\n  uses-material-design: true"}
      />
      <CodeWindow
        filename={"analysis_options.yaml"}
        lang={"YAML"}
        code={"include: package:flutter_lints/flutter.yaml\n\nanalyzer:\n  exclude:\n    - tools/**\n    - build/**"}
      />
      <div className={"lang-en"}>
        <h3>2. Pure Dart domain layer (<code>lib/domain/telemetry_snapshot.dart</code>)</h3>
        <p>
          This file obeys Sections 1 and 2 of <code>AGENTS.md</code>: zero Flutter or third-party imports, a sealed <code>Result&lt;T&gt;</code> algebraic type, deterministic <code>HealthStatus</code> computation, and an <code>abstract interface class TelemetryRepository</code>:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Couche domaine pure Dart (<code>lib/domain/telemetry_snapshot.dart</code>)</h3>
        <p>
          Ce fichier respecte les sections 1 et 2 de <code>AGENTS.md</code> : aucun import Flutter ou tiers, un type algébrique scellé <code>Result&lt;T&gt;</code>, le calcul déterministe de <code>HealthStatus</code> et un contrat <code>abstract interface class TelemetryRepository</code> :
        </p>
      </div>
      <CodeWindow
        filename={"lib/domain/telemetry_snapshot.dart"}
        lang={"DART"}
        code={"// lib/domain/telemetry_snapshot.dart\n// Pure Dart domain layer: zero Flutter UI or platform imports allowed.\n\nsealed class Result<T> {\n  const Result();\n}\n\nfinal class Success<T> extends Result<T> {\n  final T value;\n  const Success(this.value);\n}\n\nfinal class Failure<T> extends Result<T> {\n  final String message;\n  final String code;\n  const Failure({required this.message, required this.code});\n}\n\nenum HealthStatus { nominal, degraded, critical }\n\nfinal class TelemetrySnapshot {\n  final String nodeId;\n  final int latencyMs;\n  final double memoryUsageMb;\n  final int activeIsolates;\n  final DateTime recordedAt;\n\n  const TelemetrySnapshot({\n    required this.nodeId,\n    required this.latencyMs,\n    required this.memoryUsageMb,\n    required this.activeIsolates,\n    required this.recordedAt,\n  });\n\n  HealthStatus get status {\n    if (latencyMs >= 500 || memoryUsageMb >= 512.0) {\n      return HealthStatus.critical;\n    }\n    if (latencyMs >= 200 || memoryUsageMb >= 256.0) {\n      return HealthStatus.degraded;\n    }\n    return HealthStatus.nominal;\n  }\n\n  TelemetrySnapshot copyWith({\n    String? nodeId,\n    int? latencyMs,\n    double? memoryUsageMb,\n    int? activeIsolates,\n    DateTime? recordedAt,\n  }) {\n    return TelemetrySnapshot(\n      nodeId: nodeId ?? this.nodeId,\n      latencyMs: latencyMs ?? this.latencyMs,\n      memoryUsageMb: memoryUsageMb ?? this.memoryUsageMb,\n      activeIsolates: activeIsolates ?? this.activeIsolates,\n      recordedAt: recordedAt ?? this.recordedAt,\n    );\n  }\n}\n\nabstract interface class TelemetryRepository {\n  Future<Result<TelemetrySnapshot>> fetchLatestSnapshot({\n    required String nodeId,\n  });\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Data repository &amp; application Cubit</h3>
        <p>
          Split the in-memory repository (<code>lib/data/in_memory_telemetry_repository.dart</code>) from the sealed-state Cubit (<code>lib/application/telemetry_cubit.dart</code>) using Dart 3 pattern destructuring (<code>case Success(:final value):</code>):
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Dépôt de données et Cubit applicatif</h3>
        <p>
          Séparez le dépôt en mémoire (<code>lib/data/in_memory_telemetry_repository.dart</code>) du Cubit à états scellés (<code>lib/application/telemetry_cubit.dart</code>) utilisant la déstructuration Dart 3 (<code>case Success(:final value):</code>) :
        </p>
      </div>
      <CodeWindow
        filename={"lib/data/in_memory_telemetry_repository.dart"}
        lang={"DART"}
        code={"// lib/data/in_memory_telemetry_repository.dart\nimport '../domain/telemetry_snapshot.dart';\n\nclass InMemoryTelemetryRepository implements TelemetryRepository {\n  bool simulateFailure;\n  final Duration latency;\n\n  InMemoryTelemetryRepository({\n    this.simulateFailure = false,\n    this.latency = const Duration(milliseconds: 120),\n  });\n\n  @override\n  Future<Result<TelemetrySnapshot>> fetchLatestSnapshot({\n    required String nodeId,\n  }) async {\n    await Future<void>.delayed(latency);\n    if (simulateFailure) {\n      return const Failure<TelemetrySnapshot>(\n        message: 'Telemetry node unreachable over local socket.',\n        code: 'ERR_NODE_TIMEOUT',\n      );\n    }\n    return Success<TelemetrySnapshot>(\n      TelemetrySnapshot(\n        nodeId: nodeId,\n        latencyMs: 42,\n        memoryUsageMb: 118.4,\n        activeIsolates: 3,\n        recordedAt: DateTime.utc(2026, 10, 28, 12, 0),\n      ),\n    );\n  }\n}"}
      />
      <CodeWindow
        filename={"lib/application/telemetry_cubit.dart"}
        lang={"DART"}
        code={"// lib/application/telemetry_cubit.dart\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport '../domain/telemetry_snapshot.dart';\n\nsealed class TelemetryState {\n  const TelemetryState();\n}\n\nfinal class TelemetryInitial extends TelemetryState {\n  const TelemetryInitial();\n}\n\nfinal class TelemetryLoading extends TelemetryState {\n  const TelemetryLoading();\n}\n\nfinal class TelemetryLoaded extends TelemetryState {\n  final TelemetrySnapshot snapshot;\n  const TelemetryLoaded(this.snapshot);\n}\n\nfinal class TelemetryError extends TelemetryState {\n  final String message;\n  final String code;\n  const TelemetryError({required this.message, required this.code});\n}\n\nclass TelemetryCubit extends Cubit<TelemetryState> {\n  final TelemetryRepository _repository;\n  final void Function(bool)? onSetFailureSimulation;\n  bool _failureSimulated = false;\n\n  TelemetryCubit(this._repository, {this.onSetFailureSimulation})\n    : super(const TelemetryInitial());\n\n  Future<void> toggleFailureSimulation() async {\n    _failureSimulated = !_failureSimulated;\n    onSetFailureSimulation?.call(_failureSimulated);\n    await refreshSnapshot();\n  }\n\n  Future<void> recoverAndRefresh() async {\n    _failureSimulated = false;\n    onSetFailureSimulation?.call(false);\n    await refreshSnapshot();\n  }\n\n  Future<void> refreshSnapshot({String nodeId = 'edge-node-kampala-01'}) async {\n    emit(const TelemetryLoading());\n    final result = await _repository.fetchLatestSnapshot(nodeId: nodeId);\n    switch (result) {\n      case Success<TelemetrySnapshot>(:final value):\n        emit(TelemetryLoaded(value));\n      case Failure<TelemetrySnapshot>(:final message, :final code):\n        emit(TelemetryError(message: message, code: code));\n    }\n  }\n}"}
      />
      <div className={"lang-en"}>
        <h3>4. Presentation layer &amp; exhaustive switch UI (<code>lib/main.dart</code>)</h3>
        <p>
          Finally, create <code>lib/main.dart</code> using <code>package:material_ui/material_ui.dart</code>. Every color token (<code>0xFF070A13</code>, <code>0xFF0F1424</code>, <code>0xFF202B46</code>, <code>0xFF00B0FF</code>) and widget key (<code>toggle_failure_btn</code>, <code>refresh_telemetry_btn</code>, <code>retry_telemetry_btn</code>, <code>health_status_badge</code>) matches <code>AGENTS.md</code>:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>4. Couche présentation et UI par switch exhaustif (<code>lib/main.dart</code>)</h3>
        <p>
          Créez enfin <code>lib/main.dart</code> avec <code>package:material_ui/material_ui.dart</code>. Chaque jeton de couleur (<code>0xFF070A13</code>, <code>0xFF0F1424</code>, <code>0xFF202B46</code>, <code>0xFF00B0FF</code>) et chaque clé de widget (<code>toggle_failure_btn</code>, <code>refresh_telemetry_btn</code>, <code>retry_telemetry_btn</code>, <code>health_status_badge</code>) correspond exactement au contrat <code>AGENTS.md</code> :
        </p>
      </div>
      <CodeWindow
        filename={"lib/main.dart"}
        lang={"DART"}
        code={"// lib/main.dart\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:material_ui/material_ui.dart';\nimport 'application/telemetry_cubit.dart';\nimport 'data/in_memory_telemetry_repository.dart';\nimport 'domain/telemetry_snapshot.dart';\n\nvoid main() {\n  final repository = InMemoryTelemetryRepository();\n  runApp(\n    AgenticTelemetryApp(\n      repository: repository,\n      onSetFailureSimulation: (v) => repository.simulateFailure = v,\n    ),\n  );\n}\n\nclass AgenticTelemetryApp extends StatelessWidget {\n  final TelemetryRepository repository;\n  final void Function(bool)? onSetFailureSimulation;\n\n  const AgenticTelemetryApp({\n    super.key,\n    required this.repository,\n    this.onSetFailureSimulation,\n  });\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      title: 'Agentic Telemetry Monitor',\n      debugShowCheckedModeBanner: false,\n      theme: ThemeData.dark().copyWith(\n        scaffoldBackgroundColor: const Color(0xFF070A13),\n        colorScheme: const ColorScheme.dark(\n          primary: Color(0xFF00B0FF),\n          secondary: Color(0xFF02569B),\n          surface: Color(0xFF0F1424),\n        ),\n      ),\n      home: BlocProvider<TelemetryCubit>(\n        create: (_) => TelemetryCubit(\n          repository,\n          onSetFailureSimulation: onSetFailureSimulation,\n        )..refreshSnapshot(),\n        child: const TelemetryDashboardScreen(),\n      ),\n    );\n  }\n}\n\nclass TelemetryDashboardScreen extends StatelessWidget {\n  const TelemetryDashboardScreen({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(\n        backgroundColor: const Color(0xFF0F1424),\n        title: const Text('Edge Telemetry Monitor'),\n        actions: [\n          IconButton(\n            key: const Key('toggle_failure_btn'),\n            tooltip: 'Toggle simulated socket failure',\n            icon: const Icon(Icons.bug_report_outlined),\n            onPressed: () =>\n                context.read<TelemetryCubit>().toggleFailureSimulation(),\n          ),\n          IconButton(\n            key: const Key('refresh_telemetry_btn'),\n            tooltip: 'Refresh telemetry snapshot',\n            icon: const Icon(Icons.refresh),\n            onPressed: () => context.read<TelemetryCubit>().refreshSnapshot(),\n          ),\n        ],\n      ),\n      body: Padding(\n        padding: const EdgeInsets.all(24),\n        child: BlocBuilder<TelemetryCubit, TelemetryState>(\n          builder: (context, state) {\n            return switch (state) {\n              TelemetryInitial() => const Center(\n                child: Text('Ready to query telemetry node.'),\n              ),\n              TelemetryLoading() => const Center(\n                child: CircularProgressIndicator(\n                  key: Key('telemetry_loading_indicator'),\n                ),\n              ),\n              TelemetryLoaded(:final snapshot) => _TelemetryMetricView(\n                snapshot: snapshot,\n              ),\n              TelemetryError(:final message, :final code) =>\n                _TelemetryErrorView(\n                  message: message,\n                  code: code,\n                  onRetry: () =>\n                      context.read<TelemetryCubit>().recoverAndRefresh(),\n                ),\n            };\n          },\n        ),\n      ),\n    );\n  }\n}\n\nclass _TelemetryMetricView extends StatelessWidget {\n  final TelemetrySnapshot snapshot;\n\n  const _TelemetryMetricView({required this.snapshot});\n\n  @override\n  Widget build(BuildContext context) {\n    final (statusColor, statusLabel) = switch (snapshot.status) {\n      HealthStatus.nominal => (const Color(0xFF10B981), 'Nominal'),\n      HealthStatus.degraded => (const Color(0xFFF59E0B), 'Degraded'),\n      HealthStatus.critical => (const Color(0xFFEF4444), 'Critical'),\n    };\n\n    return Column(\n      crossAxisAlignment: CrossAxisAlignment.stretch,\n      children: [\n        Container(\n          padding: const EdgeInsets.all(16),\n          decoration: BoxDecoration(\n            color: const Color(0xFF0F1424),\n            border: Border.all(color: const Color(0xFF202B46)),\n            borderRadius: BorderRadius.circular(12),\n          ),\n          child: Row(\n            mainAxisAlignment: MainAxisAlignment.spaceBetween,\n            children: [\n              Text(\n                'Node: ${snapshot.nodeId}',\n                style: const TextStyle(\n                  fontSize: 16,\n                  fontWeight: FontWeight.w600,\n                ),\n              ),\n              Container(\n                padding: const EdgeInsets.symmetric(\n                  horizontal: 12,\n                  vertical: 4,\n                ),\n                decoration: BoxDecoration(\n                  color: statusColor.withValues(alpha: 0.15),\n                  border: Border.all(color: statusColor),\n                  borderRadius: BorderRadius.circular(999),\n                ),\n                child: Text(\n                  statusLabel,\n                  key: const Key('health_status_badge'),\n                  style: TextStyle(\n                    color: statusColor,\n                    fontWeight: FontWeight.w700,\n                    fontSize: 12,\n                  ),\n                ),\n              ),\n            ],\n          ),\n        ),\n        const SizedBox(height: 16),\n        Row(\n          children: [\n            Expanded(\n              child: _MetricTile(\n                label: 'Latency',\n                value: '${snapshot.latencyMs} ms',\n              ),\n            ),\n            const SizedBox(width: 16),\n            Expanded(\n              child: _MetricTile(\n                label: 'Heap RAM',\n                value: '${snapshot.memoryUsageMb.toStringAsFixed(1)} MB',\n              ),\n            ),\n            const SizedBox(width: 16),\n            Expanded(\n              child: _MetricTile(\n                label: 'Isolates',\n                value: '${snapshot.activeIsolates}',\n              ),\n            ),\n          ],\n        ),\n      ],\n    );\n  }\n}\n\nclass _MetricTile extends StatelessWidget {\n  final String label;\n  final String value;\n\n  const _MetricTile({required this.label, required this.value});\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(16),\n      decoration: BoxDecoration(\n        color: const Color(0xFF0F1424),\n        border: Border.all(color: const Color(0xFF202B46)),\n        borderRadius: BorderRadius.circular(12),\n      ),\n      child: Column(\n        crossAxisAlignment: CrossAxisAlignment.start,\n        children: [\n          Text(\n            label,\n            style: const TextStyle(color: Color(0xFF94A3B8), fontSize: 13),\n          ),\n          const SizedBox(height: 8),\n          Text(\n            value,\n            style: const TextStyle(\n              color: Color(0xFFF8FAFC),\n              fontSize: 20,\n              fontWeight: FontWeight.w700,\n            ),\n          ),\n        ],\n      ),\n    );\n  }\n}\n\nclass _TelemetryErrorView extends StatelessWidget {\n  final String message;\n  final String code;\n  final VoidCallback onRetry;\n\n  const _TelemetryErrorView({\n    required this.message,\n    required this.code,\n    required this.onRetry,\n  });\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      padding: const EdgeInsets.all(16),\n      decoration: BoxDecoration(\n        color: const Color(0xFF0F1424),\n        border: Border.all(color: const Color(0xFFEF4444)),\n        borderRadius: BorderRadius.circular(12),\n      ),\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        crossAxisAlignment: CrossAxisAlignment.start,\n        children: [\n          Text(\n            'Error [$code]',\n            style: const TextStyle(\n              color: Color(0xFFEF4444),\n              fontWeight: FontWeight.w700,\n              fontSize: 16,\n            ),\n          ),\n          const SizedBox(height: 8),\n          Text(message),\n          const SizedBox(height: 16),\n          ElevatedButton(\n            key: const Key('retry_telemetry_btn'),\n            onPressed: onRetry,\n            child: const Text('Retry', maxLines: 1, softWrap: false),\n          ),\n        ],\n      ),\n    );\n  }\n}"}
      />
    </>
  );
}

function Step6() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          What if you want your coding agent to verify custom domain rules automatically, such as scanning <code>lib/domain/</code> to prove that zero Flutter UI or data-layer imports slipped in, or querying your canonical design tokens as an MCP resource?
        </p>
        <p>
          With <code>genkit</code> and <code>genkit_mcp</code> in Dart, you can expose a standalone Model Context Protocol server over <code>stdio</code> using <code>createMcpServer</code>, <code>ai.defineTool</code>, and <code>ai.defineResource</code>:
        </p>
        <ul>
          <li>
            <strong>Tool <code>checkLayerImports</code>:</strong> Recursively scans every <code>.dart</code> file in <code>lib/domain</code>, guards against workspace path traversal, and reports any forbidden <code>package:flutter/</code>, <code>package:material_ui/</code>, <code>package:cupertino_ui/</code>, <code>package:flutter_bloc/</code>, <code>/data/</code>, or <code>/presentation/</code> import.
          </li>
          <li>
            <strong>Resource <code>project://design-tokens</code>:</strong> Serves canonical JSON design tokens on demand to any connected MCP client.
          </li>
        </ul>
        <h3>1. Standalone MCP package files (<code>tools/arch_guard_mcp/</code>)</h3>
      </div>
      <div className={"lang-fr"}>
        <p>
          Comment permettre à votre agent de vérifier automatiquement vos propres règles d&apos;architecture, comme scanner <code>lib/domain/</code> pour prouver qu&apos;aucun import Flutter UI ou données ne s&apos;y est glissé, ou lire vos jetons de design sous forme de ressource MCP ?
        </p>
        <p>
          Avec <code>genkit</code> et <code>genkit_mcp</code> en Dart, vous pouvez exposer un serveur Model Context Protocol autonome sur <code>stdio</code> grâce à <code>createMcpServer</code>, <code>ai.defineTool</code> et <code>ai.defineResource</code> :
        </p>
        <ul>
          <li>
            <strong>Outil <code>checkLayerImports</code> :</strong> Parcourt récursivement chaque fichier <code>.dart</code> de <code>lib/domain</code>, bloque toute traversée de chemin hors du workspace et signale tout import interdit (<code>package:flutter/</code>, <code>package:material_ui/</code>, <code>package:cupertino_ui/</code>, <code>package:flutter_bloc/</code>, <code>/data/</code>, <code>/presentation/</code>).
          </li>
          <li>
            <strong>Ressource <code>project://design-tokens</code> :</strong> Sert les jetons de design JSON canoniques à la demande pour tout client MCP connecté.
          </li>
        </ul>
        <h3>1. Fichiers du paquet MCP autonome (<code>tools/arch_guard_mcp/</code>)</h3>
      </div>
      <CodeWindow
        filename={"tools/arch_guard_mcp/pubspec.yaml"}
        lang={"YAML"}
        code={"name: arch_guard_mcp\ndescription: Standalone Dart MCP server enforcing Flutter Clean Architecture boundaries.\npublish_to: 'none'\nversion: 1.0.0\n\nenvironment:\n  sdk: ^3.12.0\n\ndependencies:\n  genkit: ^1.0.3\n  genkit_mcp: ^1.0.3\n  path: ^1.9.1\n  schemantic: ^1.0.0\n\ndev_dependencies:\n  lints: ^6.0.0"}
      />
      <CodeWindow
        filename={"tools/arch_guard_mcp/analysis_options.yaml"}
        lang={"YAML"}
        code={"include: package:lints/recommended.yaml"}
      />
      <CodeWindow
        filename={"tools/arch_guard_mcp/bin/architecture_mcp_server.dart"}
        lang={"DART"}
        code={"// tools/arch_guard_mcp/bin/architecture_mcp_server.dart\n// Run from project root with:\n// dart run --packages=tools/arch_guard_mcp/.dart_tool/package_config.json tools/arch_guard_mcp/bin/architecture_mcp_server.dart\nimport 'dart:convert';\nimport 'dart:io';\nimport 'package:genkit/genkit.dart';\nimport 'package:genkit_mcp/genkit_mcp.dart';\nimport 'package:path/path.dart' as p;\nimport 'package:schemantic/schemantic.dart';\n\nFuture<void> main() async {\n  final ai = Genkit(isDevEnv: false);\n  final workspaceRoot = p.canonicalize(Directory.current.path);\n\n  // 1. Expose an MCP Tool that audits lib/domain/ for layer boundary violations.\n  ai.defineTool(\n    name: 'checkLayerImports',\n    description:\n        'Scans lib/domain/ inside the workspace to verify zero Flutter UI, '\n        'flutter_bloc, or data/presentation-layer imports.',\n    inputSchema: SchemanticType.map(\n      SchemanticType.string(),\n      SchemanticType.dynamicSchema(),\n    ),\n    fn: (Map<String, dynamic> input, _) async {\n      final requestedPath = (input['domainPath'] as String?) ?? 'lib/domain';\n      final resolvedPath = p.canonicalize(p.join(workspaceRoot, requestedPath));\n\n      // Security guard: prevent path traversal outside the project workspace.\n      if (resolvedPath != workspaceRoot &&\n          !p.isWithin(workspaceRoot, resolvedPath)) {\n        return ToolResult.response({\n          'status': 'error',\n          'message': 'Path \"$requestedPath\" escapes the workspace root.',\n        });\n      }\n\n      final dir = Directory(resolvedPath);\n      if (!dir.existsSync()) {\n        return ToolResult.response({\n          'status': 'error',\n          'message': 'Directory $requestedPath does not exist.',\n        });\n      }\n\n      final violations = <String>[];\n      const forbiddenPatterns = [\n        'package:flutter/',\n        'package:material_ui/',\n        'package:cupertino_ui/',\n        'package:flutter_bloc/',\n        '/data/',\n        '/presentation/',\n      ];\n\n      await for (final entity in dir.list(recursive: true)) {\n        if (entity is File && entity.path.endsWith('.dart')) {\n          final lines = await entity.readAsLines();\n          for (var i = 0; i < lines.length; i++) {\n            final line = lines[i].trim();\n            if (line.startsWith('import ') || line.startsWith('export ')) {\n              for (final pattern in forbiddenPatterns) {\n                if (line.contains(pattern)) {\n                  violations.add(\n                    '${p.relative(entity.path, from: workspaceRoot)}:${i + 1} -> $line',\n                  );\n                }\n              }\n            }\n          }\n        }\n      }\n\n      return ToolResult.response({\n        'status': violations.isEmpty ? 'passed' : 'failed',\n        'checkedDirectory': requestedPath,\n        'violationCount': violations.length,\n        'violations': violations,\n      });\n    },\n  );\n\n  // 2. Expose an MCP Resource serving canonical UI design tokens.\n  ai.defineResource(\n    name: 'design-tokens',\n    uri: 'project://design-tokens',\n    fn: (_, _) async => ResourceOutput(\n      content: [\n        TextPart(\n          text: jsonEncode({\n            'surfacePrimary': '#070A13',\n            'surfaceCard': '#0F1424',\n            'borderColor': '#202B46',\n            'accentCyan': '#00B0FF',\n            'accentBlue': '#02569B',\n            'statusNominal': '#10B981',\n            'statusDegraded': '#F59E0B',\n            'statusCritical': '#EF4444',\n          }),\n        ),\n      ],\n    ),\n  );\n\n  // 3. Start the MCP Server over stdio transport.\n  final server = createMcpServer(\n    ai,\n    McpServerOptions(name: 'flutter-arch-guard', version: '1.0.0'),\n  );\n  await server.start();\n}"}
      />
      <Callout
        variant={"warning"}
        iconName={"warning"}
        titleEn={"Critical detail: passing --packages when running from the Flutter root"}
        titleFr={"Point critique : passer --packages lors du lancement depuis la racine Flutter"}
      >
        <p className={"lang-en"}>
          Run <code>cd tools/arch_guard_mcp &amp;&amp; dart pub get</code> once, then launch the server from the Flutter workspace root with <code>--packages=tools/arch_guard_mcp/.dart_tool/package_config.json</code>. Without <code>--packages</code>, <code>dart run</code> resolves imports against the root Flutter <code>pubspec.yaml</code> (which does not depend on <code>genkit_mcp</code>) and fails immediately. Passing <code>--packages</code> resolves <code>genkit_mcp</code> while keeping <code>Directory.current</code> at the Flutter root so <code>checkLayerImports</code> inspects <code>lib/domain</code> accurately.
        </p>
        <p className={"lang-fr"}>
          Exécutez une fois <code>cd tools/arch_guard_mcp &amp;&amp; dart pub get</code>, puis lancez le serveur depuis la racine Flutter avec <code>--packages=tools/arch_guard_mcp/.dart_tool/package_config.json</code>. Sans <code>--packages</code>, <code>dart run</code> cherche <code>genkit_mcp</code> dans le <code>pubspec.yaml</code> racine de Flutter et échoue immédiatement. Ce drapeau résout <code>genkit_mcp</code> tout en gardant <code>Directory.current</code> à la racine du projet pour que <code>checkLayerImports</code> analyse bien <code>lib/domain</code>.
        </p>
      </Callout>
      <div className={"lang-en"}>
        <h3>2. Register both MCP servers together in <code>.gemini/settings.json</code></h3>
        <p>
          Add <code>flutter-arch-guard</code> alongside the official <code>dart</code> MCP server so your agent can invoke both compiler tools and your custom architectural audit tool in the same session:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Enregistrer les deux serveurs MCP dans <code>.gemini/settings.json</code></h3>
        <p>
          Ajoutez <code>flutter-arch-guard</code> aux côtés du serveur MCP officiel <code>dart</code> afin que votre agent puisse invoquer à la fois les outils du compilateur et votre outil d&apos;audit architectural dans la même session :
        </p>
      </div>
      <CodeWindow
        filename={".gemini/settings.json | Combined official + custom Dart MCP configuration"}
        lang={"JSON"}
        code={"{\n  \"mcpServers\": {\n    \"dart\": {\n      \"command\": \"dart\",\n      \"args\": [\"mcp-server\"]\n    },\n    \"flutter-arch-guard\": {\n      \"command\": \"dart\",\n      \"args\": [\n        \"run\",\n        \"--packages=tools/arch_guard_mcp/.dart_tool/package_config.json\",\n        \"tools/arch_guard_mcp/bin/architecture_mcp_server.dart\"\n      ]\n    }\n  }\n}"}
      />
    </>
  );
}

function Step7() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          The defining difference between vibe-coding and agentic engineering is a <strong>closed-loop verification gate</strong>. When an agent writes a widget test using the stable <code>Key</code> contracts mandated in <code>AGENTS.md</code>, it can prove in under 2 seconds that the UI renders nominal states, handles socket failures gracefully, and recovers when the user taps Retry.
        </p>
        <h3>1. Create the deterministic widget test (<code>test/telemetry_widget_test.dart</code>)</h3>
        <p>Save the following test file in <code>test/telemetry_widget_test.dart</code>:</p>
      </div>
      <div className={"lang-fr"}>
        <p>
          La différence fondamentale entre le vibe-coding et l&apos;agentic engineering réside dans une <strong>boucle de vérification fermée</strong>. Lorsqu&apos;un agent écrit un test de widget en s&apos;appuyant sur les contrats de clés <code>Key</code> imposés par <code>AGENTS.md</code>, il prouve en moins de 2 secondes que l&apos;interface affiche l&apos;état nominal, gère proprement les erreurs de socket et rétablit l&apos;état après un clic sur Retry.
        </p>
        <h3>1. Créer le test de widget déterministe (<code>test/telemetry_widget_test.dart</code>)</h3>
        <p>Enregistrez le fichier de test suivant dans <code>test/telemetry_widget_test.dart</code> :</p>
      </div>
      <CodeWindow
        filename={"test/telemetry_widget_test.dart"}
        lang={"DART"}
        code={"// test/telemetry_widget_test.dart\nimport 'package:flutter/foundation.dart';\nimport 'package:flutter_test/flutter_test.dart';\nimport 'package:agentic_telemetry_demo/data/in_memory_telemetry_repository.dart';\nimport 'package:agentic_telemetry_demo/main.dart';\n\nvoid main() {\n  testWidgets(\n    'renders nominal telemetry metrics and recovers from simulated failure',\n    (WidgetTester tester) async {\n      final repository = InMemoryTelemetryRepository(\n        latency: const Duration(milliseconds: 10),\n      );\n\n      await tester.pumpWidget(\n        AgenticTelemetryApp(\n          repository: repository,\n          onSetFailureSimulation: (v) => repository.simulateFailure = v,\n        ),\n      );\n\n      expect(\n        find.byKey(const Key('telemetry_loading_indicator')),\n        findsOneWidget,\n      );\n\n      await tester.pumpAndSettle();\n\n      expect(find.text('Node: edge-node-kampala-01'), findsOneWidget);\n      expect(find.byKey(const Key('health_status_badge')), findsOneWidget);\n      expect(find.text('Nominal'), findsOneWidget);\n      expect(find.text('42 ms'), findsOneWidget);\n      expect(find.text('118.4 MB'), findsOneWidget);\n\n      await tester.tap(find.byKey(const Key('toggle_failure_btn')));\n      await tester.pumpAndSettle();\n\n      expect(find.text('Error [ERR_NODE_TIMEOUT]'), findsOneWidget);\n      expect(\n        find.text('Telemetry node unreachable over local socket.'),\n        findsOneWidget,\n      );\n\n      await tester.tap(find.byKey(const Key('retry_telemetry_btn')));\n      await tester.pumpAndSettle();\n\n      expect(find.text('Nominal'), findsOneWidget);\n    },\n  );\n}"}
      />
      <div className={"lang-en"}>
        <h3>2. Cross-platform pre-commit verification gate</h3>
        <p>
          Run this four-stage verification gate in your terminal (or wire it into <code>.git/hooks/pre-commit</code>) so neither a human nor an AI agent can commit unformatted, warning-ridden, or failing code:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Porte de vérification pré-commit multiplateforme</h3>
        <p>
          Exécutez cette porte de vérification en quatre étapes dans votre terminal (ou intégrez-la dans <code>.git/hooks/pre-commit</code>) afin que ni un humain ni un agent IA ne puisse commiter du code mal formaté, avec avertissements ou cassant les tests :
        </p>
      </div>
      <CodeWindow
        filename={"Terminal | Cross-platform verification gate (Bash & PowerShell)"}
        lang={"SH / PS1"}
        code={"# macOS / Linux / Git Bash\ndart format --output=none --set-exit-if-changed lib test && \\\nflutter analyze --fatal-infos && \\\nflutter test --reporter expanded && \\\n(cd tools/arch_guard_mcp && dart analyze --fatal-infos)\n\n# Windows PowerShell\ndart format --output=none --set-exit-if-changed lib test; if ($LASTEXITCODE -eq 0) { flutter analyze --fatal-infos }; if ($LASTEXITCODE -eq 0) { flutter test --reporter expanded }; if ($LASTEXITCODE -eq 0) { Push-Location tools/arch_guard_mcp; dart analyze --fatal-infos; Pop-Location }"}
      />
    </>
  );
}

function Step8() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. End-to-end verification checklist</h3>
        <p>Before wrapping up, confirm that your project passes every check below:</p>
        <ul>
          <li>
            <strong>MCP servers active:</strong> <code>.gemini/settings.json</code> registers both <code>dart mcp-server</code> and <code>flutter-arch-guard</code> (with <code>--packages=...</code>).
          </li>
          <li>
            <strong>Zero domain leakage:</strong> <code>checkLayerImports</code> returns <code>status: passed</code> with <code>violationCount: 0</code> on <code>lib/domain</code>, and rejects path traversal (<code>../../</code>).
          </li>
          <li>
            <strong>Zero static analysis or formatting issues:</strong> <code>dart format --output=none --set-exit-if-changed lib test</code>, <code>flutter analyze --fatal-infos</code>, and <code>dart analyze --fatal-infos</code> inside <code>tools/arch_guard_mcp</code> all return 0 issues.
          </li>
          <li>
            <strong>100% green widget tests:</strong> <code>flutter test</code> passes the nominal load, simulated failure, and retry recovery assertions.
          </li>
        </ul>
        <h3>2. Key engineering takeaways: the 4 primitives of agentic coding</h3>
        <div className={"table-responsive"}>
          <table className={"codelab-table"}>
            <thead>
              <tr>
                <th>Agentic primitive</th>
                <th>File / command</th>
                <th>When it loads</th>
                <th>Primary engineering responsibility</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Constitution</strong></td>
                <td><code>AGENTS.md</code></td>
                <td>Every session turn</td>
                <td>Global invariants, layer dependency rules, design tokens, and definition of done.</td>
              </tr>
              <tr>
                <td><strong>2. Procedural skill</strong></td>
                <td><code>.agents/skills/*/SKILL.md</code></td>
                <td>On-demand when matched</td>
                <td>Step-by-step scaffolding, testing, or migration playbooks without bloating context.</td>
              </tr>
              <tr>
                <td><strong>3. Live tooling (MCP)</strong></td>
                <td><code>dart mcp-server</code> &amp; <code>genkit_mcp</code></td>
                <td>Invoked via tool calls</td>
                <td>Compiler diagnostics, pub search, DTD Widget Inspector, Hot Reload, and custom audits.</td>
              </tr>
              <tr>
                <td><strong>4. Verification gate</strong></td>
                <td><code>dart format</code> + <code>flutter analyze --fatal-infos</code> + <code>flutter test</code></td>
                <td>Before task completion</td>
                <td>Deterministic proof that generated code compiles cleanly and satisfies behavioral contracts.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>3. Official documentation &amp; further resources</h3>
        <ul>
          <li>
            <strong>Official Dart &amp; Flutter MCP Server Guide:</strong> <a href={"https://docs.flutter.dev/ai/mcp-server"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://docs.flutter.dev/ai/mcp-server</a>
          </li>
          <li>
            <strong>Dart MCP packages (<code>dart_mcp</code>):</strong> <a href={"https://pub.dev/packages/dart_mcp"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://pub.dev/packages/dart_mcp</a>
          </li>
          <li>
            <strong>Genkit Dart MCP integration (<code>genkit_mcp</code>):</strong> <a href={"https://pub.dev/packages/genkit_mcp"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://pub.dev/packages/genkit_mcp</a>
          </li>
          <li>
            <strong>AGENTS.md open standard:</strong> <a href={"https://agents.md"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://agents.md</a>
          </li>
          <li>
            <strong>Related codelab (On-Device AI with Flutter &amp; Gemma):</strong> <a href={"https://codelab.glosings0n.dev/flutter-gemma-droidcon-ug-2026"} className={"codelab-url-link"}>https://codelab.glosings0n.dev/flutter-gemma-droidcon-ug-2026</a>
          </li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Checklist de vérification finale</h3>
        <p>Avant de conclure, vérifiez que votre projet valide chacun des points suivants :</p>
        <ul>
          <li>
            <strong>Serveurs MCP actifs :</strong> <code>.gemini/settings.json</code> enregistre à la fois <code>dart mcp-server</code> et <code>flutter-arch-guard</code> (avec <code>--packages=...</code>).
          </li>
          <li>
            <strong>Zéro fuite dans le domaine :</strong> <code>checkLayerImports</code> retourne <code>status: passed</code> avec <code>violationCount: 0</code> sur <code>lib/domain</code>, et rejette toute traversée de chemin (<code>../../</code>).
          </li>
          <li>
            <strong>Zéro erreur de formatage ou d&apos;analyse statique :</strong> <code>dart format --output=none --set-exit-if-changed lib test</code>, <code>flutter analyze --fatal-infos</code> et <code>dart analyze --fatal-infos</code> dans <code>tools/arch_guard_mcp</code> retournent 0 problème.
          </li>
          <li>
            <strong>100 % des tests de widgets au vert :</strong> <code>flutter test</code> valide l&apos;état nominal, la panne simulée et la reprise après clic sur Retry.
          </li>
        </ul>
        <h3>2. Points clés à retenir : les 4 primitives de l&apos;agentic coding</h3>
        <div className={"table-responsive"}>
          <table className={"codelab-table"}>
            <thead>
              <tr>
                <th>Primitive agentique</th>
                <th>Fichier / commande</th>
                <th>Moment de chargement</th>
                <th>Responsabilité d&apos;ingénierie principale</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Constitution</strong></td>
                <td><code>AGENTS.md</code></td>
                <td>À chaque tour de session</td>
                <td>Invariants globaux, règles de dépendances entre couches, jetons UI et critères de validation.</td>
              </tr>
              <tr>
                <td><strong>2. Skill procédural</strong></td>
                <td><code>.agents/skills/*/SKILL.md</code></td>
                <td>À la demande selon la tâche</td>
                <td>Guides étape par étape de création de feature ou de test sans saturer la fenêtre de contexte.</td>
              </tr>
              <tr>
                <td><strong>3. Outillage live (MCP)</strong></td>
                <td><code>dart mcp-server</code> et <code>genkit_mcp</code></td>
                <td>Invoqué par appel d&apos;outil</td>
                <td>Diagnostics du compilateur, recherche pub, Widget Inspector DTD, Hot Reload et audits métier.</td>
              </tr>
              <tr>
                <td><strong>4. Porte de vérification</strong></td>
                <td><code>dart format</code> + <code>flutter analyze --fatal-infos</code> + <code>flutter test</code></td>
                <td>Avant de clore la tâche</td>
                <td>Preuve déterministe que le code généré compile proprement et respecte les contrats.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>3. Ressources officielles et pour aller plus loin</h3>
        <ul>
          <li>
            <strong>Guide officiel Dart &amp; Flutter MCP Server :</strong> <a href={"https://docs.flutter.dev/ai/mcp-server"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://docs.flutter.dev/ai/mcp-server</a>
          </li>
          <li>
            <strong>Paquet Dart MCP (<code>dart_mcp</code>) :</strong> <a href={"https://pub.dev/packages/dart_mcp"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://pub.dev/packages/dart_mcp</a>
          </li>
          <li>
            <strong>Intégration MCP Genkit Dart (<code>genkit_mcp</code>) :</strong> <a href={"https://pub.dev/packages/genkit_mcp"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://pub.dev/packages/genkit_mcp</a>
          </li>
          <li>
            <strong>Standard ouvert AGENTS.md :</strong> <a href={"https://agents.md"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://agents.md</a>
          </li>
          <li>
            <strong>Codelab associé (IA embarquée avec Flutter &amp; Gemma) :</strong> <a href={"https://codelab.glosings0n.dev/flutter-gemma-droidcon-ug-2026"} className={"codelab-url-link"}>https://codelab.glosings0n.dev/flutter-gemma-droidcon-ug-2026</a>
          </li>
        </ul>
      </div>
      <Callout
        variant={"info"}
        iconName={"users"}
        titleEn={"About the author"}
        titleFr={"À propos de l'auteur"}
      >
        <p className={"lang-en"}>
          Authored by <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Software Engineer, Edge-AI Researcher, Founder @ <MusanTekWordmark /> &amp; Founder of <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
        </p>
        <p className={"lang-fr"}>
          Conçu par <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Software Engineer, Edge-AI Researcher, Fondateur @ <MusanTekWordmark /> et Fondateur du <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
        </p>
      </Callout>
    </>
  );
}

export const codelabData: CodelabDefinition = {
  slug: "agentic-coding-flutter-mcp-skills",
  navItems: [
    {
      index: 0,
      titleEn: "Context, goals & prerequisites",
      titleFr: "Contexte, objectifs et prérequis",
      time: "5m",
    },
    {
      index: 1,
      titleEn: "Dart & Flutter MCP server",
      titleFr: "Serveur MCP Dart et Flutter",
      time: "5m",
    },
    {
      index: 2,
      titleEn: "Zero-drift AGENTS.md constitution",
      titleFr: "Constitution AGENTS.md zéro-dérive",
      time: "5m",
    },
    {
      index: 3,
      titleEn: "Modular on-demand SKILL.md",
      titleFr: "Skills modulaires SKILL.md",
      time: "5m",
    },
    {
      index: 4,
      titleEn: "Governed Flutter feature",
      titleFr: "Feature Flutter sous gouvernance",
      time: "6m",
    },
    {
      index: 5,
      titleEn: "Custom architecture MCP server",
      titleFr: "Serveur MCP d'architecture en Dart",
      time: "5m",
    },
    {
      index: 6,
      titleEn: "Automated verification loops",
      titleFr: "Boucles de vérification automatisées",
      time: "5m",
    },
    {
      index: 7,
      titleEn: "Checklist, takeaways & resources",
      titleFr: "Checklist, points clés et ressources",
      time: "4m",
    },
  ],
  steps: [
    {
      index: 0,
      duration: 5,
      stepMetaEn: "Step 1 of 8 | Context, learning goals & system requirements",
      stepMetaFr: "Étape 1 sur 8 | Contexte, objectifs et configuration système",
      titleEn: "Eliminating the AI verification tax with agentic engineering",
      titleFr: "Éliminer la taxe de vérification IA grâce à l'agentic engineering",
      lastUpdatedIso: "2026-12-22",
      lastUpdatedEn: "December 22, 2026",
      lastUpdatedFr: "22 décembre 2026",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step1,
    },
    {
      index: 1,
      duration: 5,
      stepMetaEn: "Step 2 of 8 | Model Context Protocol integration",
      stepMetaFr: "Étape 2 sur 8 | Intégration du Model Context Protocol",
      titleEn: "Connecting the official Dart & Flutter MCP server",
      titleFr: "Connecter le serveur MCP officiel Dart et Flutter",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step2,
    },
    {
      index: 2,
      duration: 5,
      stepMetaEn: "Step 3 of 8 | Project governance & system invariants",
      stepMetaFr: "Étape 3 sur 8 | Gouvernance projet et invariants système",
      titleEn: "Engineering a zero-drift AGENTS.md constitution",
      titleFr: "Concevoir une constitution AGENTS.md zéro-dérive",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step3,
    },
    {
      index: 3,
      duration: 5,
      stepMetaEn: "Step 4 of 8 | Progressive context disclosure",
      stepMetaFr: "Étape 4 sur 8 | Divulgation progressive du contexte",
      titleEn: "Creating on-demand procedural skills (SKILL.md)",
      titleFr: "Créer des skills procéduraux à la demande (SKILL.md)",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step4,
    },
    {
      index: 4,
      duration: 6,
      stepMetaEn: "Step 5 of 8 | Clean layered implementation",
      stepMetaFr: "Étape 5 sur 8 | Implémentation en couches propres",
      titleEn: "Building the reference Flutter feature under agent governance",
      titleFr: "Construire la feature Flutter de référence sous gouvernance agent",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step5,
    },
    {
      index: 5,
      duration: 5,
      stepMetaEn: "Step 6 of 8 | Custom tooling with genkit_mcp",
      stepMetaFr: "Étape 6 sur 8 | Outillage personnalisé avec genkit_mcp",
      titleEn: "Building a custom architecture-guard MCP server in Dart",
      titleFr: "Construire un serveur MCP garde-fou d'architecture en Dart",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step6,
    },
    {
      index: 6,
      duration: 5,
      stepMetaEn: "Step 7 of 8 | Deterministic quality gates",
      stepMetaFr: "Étape 7 sur 8 | Portes de qualité déterministes",
      titleEn: "Automated agent verification loops & deterministic widget tests",
      titleFr: "Boucles de vérification agent automatisées et tests de widgets déterministes",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step7,
    },
    {
      index: 7,
      duration: 4,
      stepMetaEn: "Step 8 of 8 | Verification, takeaways & official resources",
      stepMetaFr: "Étape 8 sur 8 | Vérification, points clés et ressources officielles",
      titleEn: "Verification checklist, key takeaways & official resources",
      titleFr: "Checklist de vérification, points clés et ressources officielles",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "/",
      finalCtaEn: "All codelabs",
      finalCtaFr: "Codelabs",
      render: Step8,
    },
  ],
};
