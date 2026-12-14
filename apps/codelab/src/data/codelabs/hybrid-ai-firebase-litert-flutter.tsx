import { FlutterFireCampWordmark, MusanTekWordmark } from "@repo/ui";
import { Callout } from "@/components/Callout";
import { CodeWindow } from "@/components/CodeWindow";
import type { CodelabDefinition } from "./types";

function Step1() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. Context &amp; the &quot;Why&quot;: the 2026 Flutter AI architectural dilemma</h3>
        <p>
          In 2026, Flutter engineers shipping generative AI in production operate across three distinct execution paradigms in the Google and Dart ecosystem:
        </p>
        <ul>
          <li>
            <strong>Tier 1 | Client-side Cloud AI (<code>firebase_ai</code>):</strong> Calling <code>gemini-flash-latest</code> directly from Flutter without running a custom backend, protected by Firebase App Check (<code>AndroidPlayIntegrityProvider</code> / <code>AppleAppAttestWithDeviceCheckFallbackProvider</code>) and limited-use App Check tokens.
          </li>
          <li>
            <strong>Tier 2 | Server-side Agentic AI (<code>genkit</code> + <code>genkit_shelf</code>):</strong> Running structured flows, authoritative tools, and privileged business logic (billing, quotas, database mutations) on a Dart backend with verified Firebase Auth Bearer tokens.
          </li>
          <li>
            <strong>Tier 3 | On-device Edge AI (<code>flutter_edge_ai</code> + <code>genkit_flutter_edge_ai</code>):</strong> Running quantized <code>.litertlm</code> models locally via LiteRT-LM with zero token cost, zero network egress for strict PII, and real OS memory diagnostics via <code>flutter_edge_ai_diagnostics</code>.
          </li>
        </ul>
        <p>
          Shipping a single paradigm for an entire product fails in real deployments: pure cloud breaks offline and exposes your quota if App Check is misconfigured; pure edge cannot enforce server-side billing invariants or fit heavy synthesis on constrained phones; and mixing ad-hoc <code>if/else</code> wrappers across widgets makes it trivial to accidentally leak private prompts to the cloud.
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Contexte et pourquoi : le dilemme architectural de l&apos;IA sur Flutter en 2026</h3>
        <p>
          En 2026, les ingénieurs Flutter qui déploient de l&apos;IA générative en production combinent trois paradigmes d&apos;exécution complémentaires dans l&apos;écosystème Google et Dart :
        </p>
        <ul>
          <li>
            <strong>Niveau 1 | IA Cloud côté client (<code>firebase_ai</code>) :</strong> Appeler <code>gemini-flash-latest</code> directement depuis Flutter sans gérer de serveur dédié, sous la protection de Firebase App Check (<code>AndroidPlayIntegrityProvider</code> / <code>AppleAppAttestWithDeviceCheckFallbackProvider</code>) et de jetons App Check à usage limité.
          </li>
          <li>
            <strong>Niveau 2 | IA agentique côté serveur (<code>genkit</code> + <code>genkit_shelf</code>) :</strong> Exécuter des flows typés, des outils autoritatifs et des mutations privilégiées (facturation, quotas, base de données) sur un backend Dart après vérification du jeton Firebase Auth.
          </li>
          <li>
            <strong>Niveau 3 | IA embarquée sur l&apos;appareil (<code>flutter_edge_ai</code> + <code>genkit_flutter_edge_ai</code>) :</strong> Exécuter des modèles quantifiés <code>.litertlm</code> en local via LiteRT-LM à coût nul par token, sans sortie réseau pour les données personnelles sensibles (PII), avec lecture réelle de la mémoire OS via <code>flutter_edge_ai_diagnostics</code>.
          </li>
        </ul>
        <p>
          Choisir un seul paradigme pour toute une application crée des failles en production : le 100 % Cloud échoue hors ligne et expose vos quotas si App Check est mal configuré ; le 100 % Edge ne peut pas garantir des transactions serveur privilégiées ; et bricoler des branchements <code>if/else</code> dispersés dans l&apos;interface expose à des fuites accidentelles de prompts privés vers le Cloud.
        </p>
      </div>
      <Callout
        variant={"info"}
        iconName={"info"}
        titleEn={"Official hybrid routing with genkit_hybrid"}
        titleFr={"Routage hybride officiel avec genkit_hybrid"}
      >
        <p className={"lang-en"}>
          Instead of writing fragile hand-rolled routing wrappers, we use <strong><code>genkit_hybrid</code></strong> alongside <strong><code>genkit_flutter_edge_ai</code></strong> (from the <code>flutter_edge_ai</code> ecosystem). Cloud plugins live strictly inside the router&apos;s isolated Genkit instance: any code that tries to call a cloud target directly without passing through the router fails with <code>PERMISSION_DENIED</code>, and <code>RouteDecision.only(kOnDevice)</code> guarantees mathematically that private prompts never leave the device.
        </p>
        <p className={"lang-fr"}>
          Plutôt que de bricoler un routeur maison fragile, nous utilisons <strong><code>genkit_hybrid</code></strong> avec <strong><code>genkit_flutter_edge_ai</code></strong> (issus de l&apos;écosystème <code>flutter_edge_ai</code>). Les plugins Cloud vivent uniquement dans l&apos;instance Genkit isolée du routeur : tout code qui tente d&apos;appeler le Cloud sans passer par le routeur échoue avec <code>PERMISSION_DENIED</code>, et <code>RouteDecision.only(kOnDevice)</code> garantit qu&apos;un prompt privé ne quitte jamais l&apos;appareil.
        </p>
      </Callout>
      <div className={"lang-en"}>
        <h3>2. Learning goals &amp; what you will build</h3>
        <p>By completing this 50-minute engineering codelab, you will build a real, compilable, unit-tested workspace (<code>hybrid_ai_workspace</code>) with zero fake stubs in <code>lib/</code>:</p>
        <ol>
          <li>
            <strong>Master the 3-tier decision matrix &amp; security invariants:</strong> Map latency, token economics, OS memory budgets, and server authority across <code>firebase_ai</code>, <code>genkit</code>, and <code>flutter_edge_ai</code>.
          </li>
          <li>
            <strong>Wrap <code>firebase_ai</code> as an isolated <code>GenkitPlugin</code>:</strong> Call <code>gemini-flash-latest</code> via Firebase AI Logic with App Check attestation and zero hardcoded Gemini API keys in the mobile binary.
          </li>
          <li>
            <strong>Enforce server-side invariants with <code>genkit_shelf</code>:</strong> Build a runnable Dart Shelf server with Bearer token checks and <code>ToolResult.response(...)</code>, plus a Flutter <code>PrivilegedServerGateway</code> that fails closed offline instead of falling back to local models.
          </li>
          <li>
            <strong>Wire <code>defineHybridRouter</code> (<code>genkit_hybrid</code>) + <code>genkit_flutter_edge_ai</code> + <code>flutter_edge_ai_diagnostics</code>:</strong> Combine <code>RouteRule.offline</code>, real OS memory headroom checks, <code>RouteRule.inputSize</code>, <code>confirmCloud</code> user consent, <code>trimContext()</code>, and automatic transient fallback.
          </li>
          <li>
            <strong>Prove every routing invariant with 6 deterministic unit tests:</strong> Inject test-only fake <code>GenkitPlugin</code>s inside <code>test/</code> to verify offline pinning, strict PII zero-egress, consent refusal, transient fallback, privileged offline fail-closed behavior, and cloud proxy bypass rejection.
          </li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Objectifs et ce que vous allez construire</h3>
        <p>Au terme de ce codelab de 50 minutes, vous disposerez d&apos;un espace de travail complet, compilable et testé (<code>hybrid_ai_workspace</code>), sans aucun mock factice dans <code>lib/</code> :</p>
        <ol>
          <li>
            <strong>Maîtriser la matrice de décision à 3 niveaux et les invariants de sécurité :</strong> Arbitrer latence, coût par token, mémoire OS disponible et autorité serveur entre <code>firebase_ai</code>, <code>genkit</code> et <code>flutter_edge_ai</code>.
          </li>
          <li>
            <strong>Encapsuler <code>firebase_ai</code> dans un <code>GenkitPlugin</code> isolé :</strong> Appeler <code>gemini-flash-latest</code> via Firebase AI Logic avec App Check, sans jamais embarquer de clé API Gemini dans le binaire mobile.
          </li>
          <li>
            <strong>Garantir les invariants serveur avec <code>genkit_shelf</code> :</strong> Construire un serveur Dart Shelf exécutable avec vérification du jeton Bearer et <code>ToolResult.response(...)</code>, ainsi qu&apos;un client <code>PrivilegedServerGateway</code> qui échoue explicitement hors ligne au lieu de basculer vers l&apos;Edge.
          </li>
          <li>
            <strong>Assembler <code>defineHybridRouter</code> (<code>genkit_hybrid</code>), <code>genkit_flutter_edge_ai</code> et <code>flutter_edge_ai_diagnostics</code> :</strong> Combiner <code>RouteRule.offline</code>, la mesure réelle de la mémoire disponible sur l&apos;OS, <code>RouteRule.inputSize</code>, le consentement <code>confirmCloud</code>, <code>trimContext()</code> et le repli automatique sur erreur transitoire.
          </li>
          <li>
            <strong>Prouver chaque invariant par 6 tests unitaires déterministes :</strong> Injecter des plugins de test uniquement dans <code>test/</code> pour vérifier le mode hors ligne, le zéro fuite PII, le refus de consentement, le repli transitoire, le blocage hors ligne des actions privilégiées et le rejet d&apos;accès direct au proxy Cloud.
          </li>
        </ol>
      </div>
      <div className={"lang-en"}>
        <h3>3. Prerequisites &amp; system requirements</h3>
        <ul>
          <li>
            <strong>Dart &amp; Flutter SDK:</strong> Dart <code>&gt;=3.12.0</code> (required by <code>genkit_hybrid ^0.5.1</code> and <code>genkit ^1.0.3</code>) bundled with a current stable Flutter SDK.
          </li>
          <li>
            <strong>Node.js &amp; Firebase CLI:</strong> Node.js <code>18+</code> and <code>npx firebase-tools@latest</code> to provision Firebase AI Logic.
          </li>
          <li>
            <strong>Mobile platform targets for LiteRT-LM:</strong> Android <strong><code>minSdk = 30</code></strong> (Android 11+, <code>arm64-v8a</code>) with at least 4 GB free storage for Gemma 4 E2B (the <code>gemma-4-E2B-it.litertlm</code> file is 2.59 GB / 2 468 MiB), or iOS <strong>15.0+</strong> with static frameworks.
          </li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Prérequis et configuration système</h3>
        <ul>
          <li>
            <strong>SDK Dart et Flutter :</strong> Dart <code>&gt;=3.12.0</code> (exigé par <code>genkit_hybrid ^0.5.1</code> et <code>genkit ^1.0.3</code>) avec un SDK Flutter stable récent.
          </li>
          <li>
            <strong>Node.js et Firebase CLI :</strong> Node.js <code>18+</code> et <code>npx firebase-tools@latest</code> pour provisionner Firebase AI Logic.
          </li>
          <li>
            <strong>Cibles mobiles pour LiteRT-LM :</strong> Android <strong><code>minSdk = 30</code></strong> (Android 11+, <code>arm64-v8a</code>) avec au moins 4 Go d&apos;espace disque libre pour Gemma 4 E2B (le fichier <code>gemma-4-E2B-it.litertlm</code> pèse 2,59 Go / 2 468 Mio), ou iOS <strong>15.0+</strong> avec liaison statique des frameworks.
          </li>
        </ul>
      </div>
      <CodeWindow
        filename={"Terminal | Pre-flight toolchain check (macOS / Linux / PowerShell)"}
        lang={"SHELL"}
        code={"flutter --version\ndart --version\nnode --version\nnpx -y firebase-tools@latest --version"}
      />
    </>
  );
}

function Step2() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          Before writing Dart code, map every feature to its proper execution tier. The matrix below compares all three stacks across seven production criteria:
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Avant d&apos;écrire la moindre ligne de Dart, chaque fonctionnalité doit être affectée au bon niveau d&apos;exécution. Le tableau ci-dessous compare les trois niveaux selon sept critères de production :
        </p>
      </div>
      <div className={"table-responsive lang-en"}>
        <table className={"codelab-table"}>
          <thead>
            <tr>
              <th>Engineering dimension</th>
              <th>Tier 1: Firebase AI Logic (<code>firebase_ai</code>)</th>
              <th>Tier 2: Genkit Dart server (<code>genkit_shelf</code>)</th>
              <th>Tier 3: On-device Edge (<code>flutter_edge_ai</code>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Primary model</strong></td>
              <td><code>gemini-flash-latest</code> (Gemini Developer API)</td>
              <td><code>gemini-2.5-flash</code> / <code>gemini-2.5-pro</code></td>
              <td><code>gemma-4-E2B-it.litertlm</code> (2.59 GB) or smaller SLMs</td>
            </tr>
            <tr>
              <td><strong>Connectivity requirement</strong></td>
              <td>Online required</td>
              <td>Online + HTTPS reachability to backend</td>
              <td><strong>100% offline capable (Airplane Mode)</strong></td>
            </tr>
            <tr>
              <td><strong>Token unit cost</strong></td>
              <td>Scales with prompt and media volume</td>
              <td>Scales with server compute + LLM tokens</td>
              <td><strong>$0.00 per token on device</strong></td>
            </tr>
            <tr>
              <td><strong>Security boundary</strong></td>
              <td>Firebase App Check (limited-use tokens) + Auth</td>
              <td><strong>Trusted server environment</strong> (IAM + DB rules)</td>
              <td><strong>Zero network egress</strong> via <code>RouteDecision.only(kOnDevice)</code></td>
            </tr>
            <tr>
              <td><strong>Tool calling authority</strong></td>
              <td>Read-only / UI helper tools</td>
              <td><strong>Privileged mutations</strong> (billing, quotas, roles)</td>
              <td>Local OS actions (SQLite, sensors, offline drafts)</td>
            </tr>
            <tr>
              <td><strong>Routing mechanism</strong></td>
              <td><code>HybridTarget.cloud</code> inside <code>genkit_hybrid</code></td>
              <td><code>defineRemoteAction</code> (never falls back to Edge)</td>
              <td><code>HybridTarget.onDevice</code> inside <code>genkit_hybrid</code></td>
            </tr>
            <tr>
              <td><strong>Device footprint</strong></td>
              <td>Small SDK footprint, 0 MB local weights</td>
              <td>0 MB local weights</td>
              <td>~2.59 GB disk for Gemma 4 E2B; check RAM via <code>flutter_edge_ai_diagnostics</code></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={"table-responsive lang-fr"}>
        <table className={"codelab-table"}>
          <thead>
            <tr>
              <th>Critère d&apos;ingénierie</th>
              <th>Niveau 1 : Firebase AI Logic (<code>firebase_ai</code>)</th>
              <th>Niveau 2 : Serveur Genkit Dart (<code>genkit_shelf</code>)</th>
              <th>Niveau 3 : Edge embarqué (<code>flutter_edge_ai</code>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Modèle principal</strong></td>
              <td><code>gemini-flash-latest</code> (Gemini Developer API)</td>
              <td><code>gemini-2.5-flash</code> / <code>gemini-2.5-pro</code></td>
              <td><code>gemma-4-E2B-it.litertlm</code> (2,59 Go) ou SLM plus léger</td>
            </tr>
            <tr>
              <td><strong>Connectivité requise</strong></td>
              <td>Connexion Internet obligatoire</td>
              <td>Connexion Internet + accès HTTPS au backend</td>
              <td><strong>100 % fonctionnel hors ligne (Mode Avion)</strong></td>
            </tr>
            <tr>
              <td><strong>Coût par token</strong></td>
              <td>Proportionnel au volume de prompts et médias</td>
              <td>Calcul serveur + tokens LLM</td>
              <td><strong>0,00 $ par token sur l&apos;appareil</strong></td>
            </tr>
            <tr>
              <td><strong>Frontière de sécurité</strong></td>
              <td>Firebase App Check (jetons à usage limité) + Auth</td>
              <td><strong>Environnement serveur de confiance</strong> (IAM + DB)</td>
              <td><strong>Zéro sortie réseau</strong> via <code>RouteDecision.only(kOnDevice)</code></td>
            </tr>
            <tr>
              <td><strong>Autorité de tool calling</strong></td>
              <td>Outils de lecture ou d&apos;interface côté client</td>
              <td><strong>Mutations privilégiées</strong> (facturation, quotas, rôles)</td>
              <td>Actions locales (SQLite, capteurs, brouillons hors ligne)</td>
            </tr>
            <tr>
              <td><strong>Mécanisme de routage</strong></td>
              <td><code>HybridTarget.cloud</code> dans <code>genkit_hybrid</code></td>
              <td><code>defineRemoteAction</code> (jamais de repli vers l&apos;Edge)</td>
              <td><code>HybridTarget.onDevice</code> dans <code>genkit_hybrid</code></td>
            </tr>
            <tr>
              <td><strong>Empreinte appareil</strong></td>
              <td>Faible empreinte SDK, 0 Mo de poids locaux</td>
              <td>0 Mo de poids locaux</td>
              <td>~2,59 Go disque pour Gemma 4 E2B ; RAM lue via <code>flutter_edge_ai_diagnostics</code></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={"lang-en"}>
        <h3>Three non-negotiable security invariants</h3>
        <ul>
          <li>
            <strong>Invariant 1 (Never fall back privileged mutations to Edge):</strong> A billing allocation, quota change, or role grant executes strictly on Tier 2 (Genkit Dart Server). If the network drops, it MUST fail closed (<code>PrivilegedOfflineException</code>) or queue an idempotent sync job; it must never silently fall back to an unprivileged on-device LLM.
          </li>
          <li>
            <strong>Invariant 2 (Cloud isolation via <code>genkit_hybrid</code>):</strong> Register <code>FirebaseAiGenkitPlugin</code> strictly in <code>defineHybridRouter(..., cloudPlugins: [...])</code>, never on the app&apos;s root <code>Genkit</code> instance, and pass no default <code>model:</code> to <code>Genkit()</code>. Any accidental direct call to the cloud proxy fails with <code>PERMISSION_DENIED</code>.
          </li>
          <li>
            <strong>Invariant 3 (Zero-egress PII + telemetry hygiene):</strong> Route strict PII with <code>RouteDecision.only(kOnDevice)</code> so a local failure raises an error instead of leaking data to the cloud. In production telemetry, keep prompt content capture disabled (otherwise an OpenTelemetry exporter ships on-device prompts off the device).
          </li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>Trois invariants de sécurité non négociables</h3>
        <ul>
          <li>
            <strong>Invariant 1 (Jamais de repli Edge pour une mutation privilégiée) :</strong> Une allocation de quota, une facturation ou un changement de rôle s&apos;exécute uniquement sur le Niveau 2 (serveur Genkit Dart). Si le réseau coupe, l&apos;appel doit échouer explicitement (<code>PrivilegedOfflineException</code>) ou être mis en file d&apos;attente idempotente, jamais basculé sur un LLM local non autorisé.
          </li>
          <li>
            <strong>Invariant 2 (Isolation Cloud par <code>genkit_hybrid</code>) :</strong> Enregistrez <code>FirebaseAiGenkitPlugin</code> uniquement dans <code>defineHybridRouter(..., cloudPlugins: [...])</code>, jamais sur l&apos;instance <code>Genkit</code> principale de l&apos;application, et ne définissez aucun modèle par défaut sur <code>Genkit()</code>. Tout appel direct au proxy Cloud échoue avec <code>PERMISSION_DENIED</code>.
          </li>
          <li>
            <strong>Invariant 3 (Zéro sortie réseau PII et hygiène télémétrique) :</strong> Routez les données PII strictes avec <code>RouteDecision.only(kOnDevice)</code> afin qu&apos;une indisponibilité locale remonte une erreur au lieu de fuiter vers le Cloud. En production, gardez la capture du contenu des prompts désactivée dans les exporteurs de traces pour ne pas expédier les prompts locaux hors de l&apos;appareil.
          </li>
        </ul>
      </div>
    </>
  );
}

function Step3() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          We separate the Flutter client (<code>apps/flutter_app</code>) and the Dart Shelf server (<code>packages/agent_server</code>) into two sibling packages inside <code>hybrid_ai_workspace</code> so each package resolves its own dependencies and passes <code>dart analyze</code> cleanly.
        </p>
        <h4>1. Create the workspace structure</h4>
      </div>
      <div className={"lang-fr"}>
        <p>
          Nous séparons le client Flutter (<code>apps/flutter_app</code>) et le serveur Dart Shelf (<code>packages/agent_server</code>) en deux paquets frères dans <code>hybrid_ai_workspace</code> afin que chaque paquet résolve ses propres dépendances et passe <code>dart analyze</code> proprement.
        </p>
        <h4>1. Créer l&apos;arborescence du workspace</h4>
      </div>
      <CodeWindow
        filename={"Terminal | Create workspace folders (Bash & PowerShell)"}
        lang={"SHELL"}
        code={"# macOS / Linux / Git Bash\nmkdir -p hybrid_ai_workspace/apps hybrid_ai_workspace/packages/agent_server/bin\ncd hybrid_ai_workspace/apps\nflutter create flutter_app\nmkdir -p flutter_app/lib/data flutter_app/lib/application flutter_app/test\n\n# Windows PowerShell\nNew-Item -ItemType Directory -Force -Path hybrid_ai_workspace\\apps, hybrid_ai_workspace\\packages\\agent_server\\bin\nSet-Location hybrid_ai_workspace\\apps\nflutter create flutter_app\nNew-Item -ItemType Directory -Force -Path flutter_app\\lib\\data, flutter_app\\lib\\application, flutter_app\\test"}
      />
      <div className={"lang-en"}>
        <h4>2. Configure <code>apps/flutter_app/pubspec.yaml</code></h4>
        <p>
          Every SDK below is a real dependency compiled and tested together on Dart 3.12+: <code>firebase_ai</code>, <code>firebase_app_check</code>, <code>flutter_edge_ai</code>, <code>flutter_edge_ai_litertlm</code>, <code>flutter_edge_ai_diagnostics</code>, <code>genkit</code>, <code>genkit_flutter_edge_ai</code>, and <code>genkit_hybrid</code>.
        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>2. Configurer <code>apps/flutter_app/pubspec.yaml</code></h4>
        <p>
          Chaque SDK ci-dessous est une dépendance réelle compilée et testée conjointement sous Dart 3.12+ : <code>firebase_ai</code>, <code>firebase_app_check</code>, <code>flutter_edge_ai</code>, <code>flutter_edge_ai_litertlm</code>, <code>flutter_edge_ai_diagnostics</code>, <code>genkit</code>, <code>genkit_flutter_edge_ai</code> et <code>genkit_hybrid</code>.
        </p>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/pubspec.yaml"}
        lang={"YAML"}
        code={"name: hybrid_ai_router_codelab\ndescription: Hybrid AI Architecture & Smart Routing in Flutter with genkit_hybrid, Firebase AI Logic, Genkit Dart, and flutter_edge_ai (LiteRT-LM).\npublish_to: 'none'\nversion: 1.0.0+1\n\nenvironment:\n  sdk: ^3.12.0\n\ndependencies:\n  flutter:\n    sdk: flutter\n  firebase_core: ^5.2.0\n  firebase_auth: ^7.1.0\n  firebase_app_check: ^0.5.2\n  firebase_ai: ^5.2.0\n  flutter_edge_ai: ^2.8.0\n  flutter_edge_ai_litertlm: ^1.22.2\n  flutter_edge_ai_diagnostics: ^0.6.1\n  genkit: ^1.0.3\n  genkit_flutter_edge_ai: ^0.12.2+1\n  genkit_hybrid: ^0.5.1\n  schemantic: ^1.0.0\n\ndev_dependencies:\n  flutter_test:\n    sdk: flutter\n  flutter_lints: ^6.0.0\n  test: ^1.25.0\n\nflutter:\n  uses-material-design: true"}
      />
      <div className={"lang-en"}>
        <h4>3. Platform setup for Android (<code>minSdk = 30</code>) &amp; iOS</h4>
        <p>
          LiteRT-LM native libraries in <code>flutter_edge_ai_litertlm</code> require <strong>Android API 30+</strong> (<code>arm64-v8a</code>) and <strong>iOS 15.0+</strong> with static framework linkage. Also ensure <code>android.permission.INTERNET</code> is present in <code>android/app/src/main/AndroidManifest.xml</code> for release builds.
        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>3. Configuration Android (<code>minSdk = 30</code>) et iOS</h4>
        <p>
          Les bibliothèques natives LiteRT-LM de <code>flutter_edge_ai_litertlm</code> exigent <strong>Android API 30+</strong> (<code>arm64-v8a</code>) et <strong>iOS 15.0+</strong> avec liaison statique des frameworks. Vérifiez également la présence de <code>android.permission.INTERNET</code> dans <code>android/app/src/main/AndroidManifest.xml</code> pour les builds release.
        </p>
      </div>
      <CodeWindow
        filename={"Android Gradle (Kotlin DSL) & iOS Podfile"}
        lang={"KOTLIN / RUBY"}
        code={"// apps/flutter_app/android/app/build.gradle.kts (defaultConfig)\ndefaultConfig {\n    applicationId = \"com.example.hybrid_ai_router_codelab\"\n    // LiteRT-LM (.litertlm) requires Android API 30+ (Android 11) and arm64-v8a\n    minSdk = 30\n    targetSdk = flutter.targetSdkVersion\n    versionCode = flutter.versionCode\n    versionName = flutter.versionName\n}\n\n# apps/flutter_app/ios/Podfile\nplatform :ios, '15.0'\nuse_frameworks! :linkage => :static"}
      />
    </>
  );
}

function Step4() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          <strong>Firebase AI Logic</strong> (<code>package:firebase_ai ^5.2.0</code>) proxies Gemini calls through your Firebase project so zero Gemini API key ever sits inside the APK or IPA.
        </p>
        <h3>1. Provision Firebase AI Logic via CLI (avoiding PERMISSION_DENIED)</h3>
        <p>
          Running <code>flutterfire configure</code> only generates <code>firebase_options.dart</code>; it does <strong>not</strong> enable the Gemini Developer API backend proxy on your Firebase project. Run <code>init ailogic</code> first:
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          <strong>Firebase AI Logic</strong> (<code>package:firebase_ai ^5.2.0</code>) relaie les requêtes Gemini via votre projet Firebase afin qu&apos;aucune clé API Gemini ne soit jamais intégrée dans l&apos;APK ou l&apos;IPA.
        </p>
        <h3>1. Provisionner Firebase AI Logic via la CLI (éviter PERMISSION_DENIED)</h3>
        <p>
          La commande <code>flutterfire configure</code> génère uniquement <code>firebase_options.dart</code> ; elle n&apos;active <strong>pas</strong> le proxy backend Gemini Developer API sur votre projet Firebase. Exécutez d&apos;abord <code>init ailogic</code> :
        </p>
      </div>
      <CodeWindow
        filename={"Terminal | Provision Firebase AI Logic & FlutterFire options"}
        lang={"SHELL"}
        code={"# 1. Verify active Firebase project and registered apps\nnpx -y firebase-tools@latest projects:list\nnpx -y firebase-tools@latest apps:list\n\n# 2. Mandatory: enable Firebase AI Logic backend proxy (Gemini Developer API)\nnpx -y firebase-tools@latest init ailogic\n\n# 3. Generate apps/flutter_app/lib/firebase_options.dart\ncd apps/flutter_app\nflutterfire configure"}
      />
      <Callout
        variant={"warning"}
        iconName={"warning"}
        titleEn={"Updated 2026 API: firebase_app_check 0.5+ & firebase_ai 5.2+"}
        titleFr={"API 2026 à jour : firebase_app_check 0.5+ et firebase_ai 5.2+"}
      >
        <p className={"lang-en"}>
          In <code>firebase_app_check ^0.5.2</code>, the old <code>androidProvider</code> / <code>appleProvider</code> parameters were replaced by <code>providerAndroid: const AndroidPlayIntegrityProvider()</code> and <code>providerApple: const AppleAppAttestWithDeviceCheckFallbackProvider()</code>. In <code>firebase_ai ^5.2.0</code>, <code>FirebaseAI.googleAI(useLimitedUseAppCheckTokens: true)</code> resolves Firebase Auth and App Check automatically from the active <code>FirebaseApp</code> (there is no <code>auth:</code> parameter).
        </p>
        <p className={"lang-fr"}>
          Dans <code>firebase_app_check ^0.5.2</code>, les anciens paramètres <code>androidProvider</code> / <code>appleProvider</code> sont remplacés par <code>providerAndroid: const AndroidPlayIntegrityProvider()</code> et <code>providerApple: const AppleAppAttestWithDeviceCheckFallbackProvider()</code>. Dans <code>firebase_ai ^5.2.0</code>, <code>FirebaseAI.googleAI(useLimitedUseAppCheckTokens: true)</code> résout automatiquement Firebase Auth et App Check via le <code>FirebaseApp</code> actif (il n&apos;y a plus de paramètre <code>auth:</code>).
        </p>
      </Callout>
      <div className={"lang-en"}>
        <h3>2. Wrap Firebase AI Logic as a Genkit cloud plugin (<code>lib/data/firebase_ai_genkit_plugin.dart</code>)</h3>
        <p>
          Wrapping <code>firebase_ai</code> in a <code>GenkitPlugin</code> lets us pass it straight into <code>defineHybridRouter(..., cloudPlugins: [FirebaseAiGenkitPlugin()])</code> without putting a raw Gemini API key on the mobile client. Notice how transient cloud errors are mapped to <code>StatusCode.unavailable</code> so <code>genkit_hybrid</code> can fall back automatically to LiteRT-LM on <code>prefer</code> routes:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Encapsuler Firebase AI Logic en plugin Genkit (<code>lib/data/firebase_ai_genkit_plugin.dart</code>)</h3>
        <p>
          Encapsuler <code>firebase_ai</code> dans un <code>GenkitPlugin</code> permet de le passer directement à <code>defineHybridRouter(..., cloudPlugins: [FirebaseAiGenkitPlugin()])</code> sans jamais stocker de clé API Gemini sur le mobile. Notez la traduction des erreurs réseau transitoires en <code>StatusCode.unavailable</code> afin que <code>genkit_hybrid</code> déclenche le repli automatique vers LiteRT-LM sur les décisions <code>prefer</code> :
        </p>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/lib/data/firebase_ai_genkit_plugin.dart"}
        lang={"DART"}
        code={"// lib/data/firebase_ai_genkit_plugin.dart\nimport 'dart:async';\nimport 'package:firebase_ai/firebase_ai.dart' as fai;\nimport 'package:firebase_app_check/firebase_app_check.dart';\nimport 'package:firebase_core/firebase_core.dart';\nimport 'package:flutter/foundation.dart';\nimport 'package:genkit/plugin.dart';\n\n/// Activates Firebase App Check before any Firebase AI Logic request runs.\n/// Uses debug providers in debug builds and Play Integrity / App Attest in release.\nFuture<void> activateFirebaseAppCheck({String? webRecaptchaSiteKey}) async {\n  await FirebaseAppCheck.instance.activate(\n    providerAndroid: kDebugMode\n        ? const AndroidDebugProvider()\n        : const AndroidPlayIntegrityProvider(),\n    providerApple: kDebugMode\n        ? const AppleDebugProvider()\n        : const AppleAppAttestWithDeviceCheckFallbackProvider(),\n    providerWeb: kDebugMode\n        ? WebDebugProvider()\n        : (webRecaptchaSiteKey != null\n            ? ReCaptchaEnterpriseProvider(webRecaptchaSiteKey)\n            : null),\n  );\n}\n\n/// Genkit plugin wrapping Firebase AI Logic (`package:firebase_ai`).\n///\n/// Pass this plugin ONLY to `defineHybridRouter(..., cloudPlugins: [...])`,\n/// never to the app's root `Genkit(plugins: [...])`, so no code can reach\n/// the cloud without passing through the router's policies and consent gates.\nclass FirebaseAiGenkitPlugin extends GenkitPlugin {\n  FirebaseAiGenkitPlugin({\n    this.app,\n    this.useLimitedUseAppCheckTokens = true,\n  });\n\n  final FirebaseApp? app;\n  final bool useLimitedUseAppCheckTokens;\n\n  static const String pluginName = 'firebase-ai';\n\n  /// Builds a Genkit [ModelRef] handled by [FirebaseAiGenkitPlugin].\n  static ModelRef<void> modelRefFor(String modelName) =>\n      modelRef<void>('$pluginName/$modelName');\n\n  @override\n  String get name => pluginName;\n\n  @override\n  Action? resolve(ActionType actionType, String name) {\n    if (actionType != ActionType.model) return null;\n    final modelId = name.startsWith('$pluginName/')\n        ? name.substring(pluginName.length + 1)\n        : name;\n\n    return Model<void>(\n      name: '$pluginName/$modelId',\n      fn: (ModelRequest request, ActionFnArg ctx) async {\n        final systemText = _extractSystemInstruction(request.messages);\n        final contents = _toFirebaseContents(request.messages);\n\n        final googleAI = fai.FirebaseAI.googleAI(\n          app: app,\n          useLimitedUseAppCheckTokens: useLimitedUseAppCheckTokens,\n        );\n        final model = googleAI.generativeModel(\n          model: modelId,\n          systemInstruction:\n              systemText.isEmpty ? null : fai.Content.system(systemText),\n        );\n\n        try {\n          if (ctx.streamingRequested) {\n            final buffer = StringBuffer();\n            await for (final chunk in model.generateContentStream(contents)) {\n              final text = chunk.text ?? '';\n              if (text.isNotEmpty) {\n                buffer.write(text);\n                ctx.sendChunk(\n                  ModelResponseChunk(content: [TextPart(text: text)]),\n                );\n              }\n            }\n            return ModelResponse(\n              finishReason: FinishReason.stop,\n              message: Message(\n                role: Role.model,\n                content: [TextPart(text: buffer.toString())],\n              ),\n            );\n          }\n\n          final response = await model.generateContent(contents);\n          return ModelResponse(\n            finishReason: FinishReason.stop,\n            message: Message(\n              role: Role.model,\n              content: [TextPart(text: response.text ?? '')],\n            ),\n          );\n        } on TimeoutException catch (e, st) {\n          throw GenkitException(\n            'Firebase AI Logic request timed out.',\n            status: StatusCode.deadlineExceeded,\n            cause: e,\n            stackTrace: st,\n          );\n        } catch (e, st) {\n          // Surface transient cloud/network errors as UNAVAILABLE so\n          // `genkit_hybrid` can fall back to on-device LiteRT-LM on `prefer` routes.\n          throw GenkitException(\n            'Firebase AI Logic call failed: $e',\n            status: StatusCode.unavailable,\n            cause: e,\n            stackTrace: st,\n          );\n        }\n      },\n    );\n  }\n\n  static String _extractSystemInstruction(List<Message> messages) {\n    return messages\n        .where((m) => m.role == Role.system)\n        .expand((m) => m.content)\n        .where((p) => p.isText)\n        .map((p) => p.text ?? '')\n        .where((t) => t.isNotEmpty)\n        .join('\\n');\n  }\n\n  static List<fai.Content> _toFirebaseContents(List<Message> messages) {\n    final result = <fai.Content>[];\n    for (final message in messages) {\n      if (message.role == Role.system) continue;\n      final text = message.content\n          .where((p) => p.isText)\n          .map((p) => p.text ?? '')\n          .join();\n      if (text.isEmpty) continue;\n      if (message.role == Role.model) {\n        result.add(fai.Content.model([fai.TextPart(text)]));\n      } else {\n        result.add(fai.Content.text(text));\n      }\n    }\n    return result;\n  }\n}"}
      />
    </>
  );
}

function Step5() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          Any workflow touching billing ledgers, organization quotas, or cross-tenant data belongs strictly on <strong>Tier 2: Genkit Dart + Shelf</strong>. Below is the complete, compilable server package and its matching Flutter gateway.
        </p>
        <h3>1. Server manifest (<code>packages/agent_server/pubspec.yaml</code>)</h3>
      </div>
      <div className={"lang-fr"}>
        <p>
          Tout workflow manipulant la facturation, les quotas d&apos;organisation ou des données inter-comptes appartient exclusivement au <strong>Niveau 2 : serveur Genkit Dart + Shelf</strong>. Voici le paquet serveur complet et compilable ainsi que sa passerelle cliente Flutter alignée sur le même contrat JSON.
        </p>
        <h3>1. Manifeste serveur (<code>packages/agent_server/pubspec.yaml</code>)</h3>
      </div>
      <CodeWindow
        filename={"packages/agent_server/pubspec.yaml"}
        lang={"YAML"}
        code={"name: hybrid_ai_server\ndescription: Tier 2 Privileged Genkit Dart + Shelf Server for Hybrid AI Codelab.\npublish_to: 'none'\nversion: 1.0.0\n\nenvironment:\n  sdk: ^3.12.0\n\ndependencies:\n  genkit: ^1.0.3\n  genkit_google_genai: ^1.2.0\n  genkit_shelf: ^1.0.3\n  schemantic: ^1.0.0\n  shelf: ^1.4.3\n  shelf_router: ^1.1.5\n\ndev_dependencies:\n  lints: ^6.0.0"}
      />
      <div className={"lang-en"}>
        <h3>2. Runnable Shelf server (<code>packages/agent_server/bin/server.dart</code>)</h3>
        <p>
          Notice three production details verified against <code>genkit ^1.0.3</code> and <code>genkit_shelf ^1.0.3</code>: tools return <code>ToolResult.response(...)</code>, <code>shelfHandler</code> extracts the <code>Authorization: Bearer</code> header via <code>contextProvider</code>, and the flow&apos;s <code>inputSchema</code> is a map (<code>prompt</code> + <code>orgId</code>) matching the Flutter client contract exactly:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Serveur Shelf exécutable (<code>packages/agent_server/bin/server.dart</code>)</h3>
        <p>
          Trois points clés vérifiés sur <code>genkit ^1.0.3</code> et <code>genkit_shelf ^1.0.3</code> : les outils retournent <code>ToolResult.response(...)</code>, <code>shelfHandler</code> vérifie l&apos;en-tête <code>Authorization: Bearer</code> via <code>contextProvider</code>, et le schéma <code>inputSchema</code> du flow est une map (<code>prompt</code> + <code>orgId</code>) exactement alignée avec le client Flutter :
        </p>
      </div>
      <CodeWindow
        filename={"packages/agent_server/bin/server.dart"}
        lang={"DART"}
        code={"// server/bin/server.dart\nimport 'dart:io';\nimport 'package:genkit/genkit.dart';\nimport 'package:genkit_google_genai/genkit_google_genai.dart';\nimport 'package:genkit_shelf/genkit_shelf.dart';\nimport 'package:schemantic/schemantic.dart';\nimport 'package:shelf/shelf.dart';\nimport 'package:shelf/shelf_io.dart' as io;\nimport 'package:shelf_router/shelf_router.dart';\n\nFuture<void> main() async {\n  final apiKey = Platform.environment['GEMINI_API_KEY'];\n  if (apiKey == null || apiKey.isEmpty) {\n    stderr.writeln('ERROR: GEMINI_API_KEY environment variable is not set.');\n    exit(1);\n  }\n\n  final ai = Genkit(plugins: [googleAI()]);\n\n  // Privileged server-only tool: never exposed to direct client manipulation.\n  ai.defineTool(\n    name: 'verifyAndAllocateOrganizationQuota',\n    description:\n        'Verifies billing ledger state and allocates monthly AI compute quota.',\n    inputSchema: SchemanticType.map(\n      SchemanticType.string(),\n      SchemanticType.string(),\n    ),\n    fn: (Map<String, String> input, _) async {\n      final orgId = input['orgId'] ?? 'unknown';\n      // In production, query your authoritative Postgres / Firestore Admin ledger here.\n      return ToolResult.response({\n        'orgId': orgId,\n        'allocatedTokens': 50000,\n        'status': 'APPROVED',\n      });\n    },\n  );\n\n  // Flow input contract matches `PrivilegedServerGateway` (`prompt` + `orgId`).\n  final privilegedQuotaFlow = ai.defineFlow(\n    name: 'privilegedQuotaAgentFlow',\n    inputSchema: SchemanticType.map(\n      SchemanticType.string(),\n      SchemanticType.dynamicSchema(),\n    ),\n    outputSchema: SchemanticType.string(),\n    fn: (Map<String, dynamic> input, context) async {\n      final callerToken = context.context?['authToken'] as String?;\n      if (callerToken == null || callerToken.isEmpty) {\n        throw GenkitException(\n          'Missing verified Firebase ID token.',\n          status: StatusCode.unauthenticated,\n        );\n      }\n\n      final prompt = (input['prompt'] as String?) ?? '';\n      final orgId = (input['orgId'] as String?) ?? 'unknown';\n\n      final response = await ai.generate(\n        model: googleAI.gemini('gemini-2.5-flash'),\n        prompt: 'Organization ID: $orgId\\nRequest: $prompt\\n'\n            'Always call `verifyAndAllocateOrganizationQuota` before confirming.',\n        toolNames: ['verifyAndAllocateOrganizationQuota'],\n      );\n      return response.text;\n    },\n  );\n\n  final router = Router()\n    ..get('/healthz', (Request _) => Response.ok('{\"status\":\"ok\"}'))\n    ..post(\n      '/privilegedQuotaAgentFlow',\n      shelfHandler(\n        privilegedQuotaFlow,\n        contextProvider: (requestData) async {\n          final authHeader = requestData.headers['authorization'] ?? '';\n          if (!authHeader.startsWith('Bearer ')) {\n            throw GenkitException(\n              'Authorization Bearer token required.',\n              status: StatusCode.unauthenticated,\n            );\n          }\n          // In production, verify the JWT signature against Firebase Auth JWKS.\n          return {'authToken': authHeader.substring('Bearer '.length).trim()};\n        },\n      ),\n    );\n\n  final handler = const Pipeline()\n      .addMiddleware(logRequests())\n      .addHandler(router.call);\n\n  final port = int.parse(Platform.environment['PORT'] ?? '3400');\n  final server = await io.serve(handler, InternetAddress.anyIPv4, port);\n  stdout.writeln(\n    'Genkit Privileged Server listening on http://${server.address.host}:${server.port}',\n  );\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Fail-closed Flutter client (<code>apps/flutter_app/lib/data/privileged_server_gateway.dart</code>)</h3>
        <p>
          Using <code>defineRemoteAction</code> from <code>package:genkit/client.dart</code>, this gateway attaches the Firebase Auth ID token on every call and throws <code>PrivilegedOfflineException</code> immediately when offline so privileged mutations never fall back to local models:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Client Flutter fail-closed (<code>apps/flutter_app/lib/data/privileged_server_gateway.dart</code>)</h3>
        <p>
          Appuyée sur <code>defineRemoteAction</code> de <code>package:genkit/client.dart</code>, cette passerelle joint le jeton Firebase Auth à chaque appel et lève immédiatement <code>PrivilegedOfflineException</code> hors ligne afin qu&apos;aucune mutation privilégiée ne bascule sur un modèle local :
        </p>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/lib/data/privileged_server_gateway.dart"}
        lang={"DART"}
        code={"// lib/data/privileged_server_gateway.dart\nimport 'package:firebase_auth/firebase_auth.dart';\nimport 'package:genkit/client.dart';\nimport 'package:schemantic/schemantic.dart';\n\n/// Thrown when a privileged server-only operation is requested while offline.\n///\n/// Enforces the Absolute Server-Side Security Invariant: privileged billing,\n/// quota, or role mutations MUST fail closed rather than falling back to an\n/// unprivileged on-device model.\nclass PrivilegedOfflineException implements Exception {\n  const PrivilegedOfflineException(this.message);\n  final String message;\n\n  @override\n  String toString() => 'PrivilegedOfflineException: $message';\n}\n\n/// Client gateway for Tier 2 privileged workflows hosted on Genkit Dart + Shelf.\nclass PrivilegedServerGateway {\n  PrivilegedServerGateway({\n    required Uri flowEndpoint,\n    Future<String?> Function()? idTokenProvider,\n    Future<String> Function(Map<String, dynamic> input, Map<String, String> headers)?\n        customInvoker,\n  })  : _idTokenProvider = idTokenProvider ?? _defaultFirebaseIdTokenProvider,\n        _customInvoker = customInvoker,\n        _remoteAction = customInvoker == null\n            ? defineRemoteAction<Map<String, dynamic>, String, void, void>(\n                url: flowEndpoint.toString(),\n                inputSchema: SchemanticType.map(\n                  SchemanticType.string(),\n                  SchemanticType.dynamicSchema(),\n                ),\n                outputSchema: SchemanticType.string(),\n              )\n            : null;\n\n  final Future<String?> Function() _idTokenProvider;\n  final Future<String> Function(\n    Map<String, dynamic> input,\n    Map<String, String> headers,\n  )? _customInvoker;\n  final RemoteAction<Map<String, dynamic>, String, void, void>? _remoteAction;\n\n  static Future<String?> _defaultFirebaseIdTokenProvider() async {\n    return FirebaseAuth.instance.currentUser?.getIdToken();\n  }\n\n  /// Executes a privileged server-side Genkit flow with Firebase Auth Bearer token.\n  /// Never falls back to on-device inference.\n  Future<String> executePrivilegedFlow({\n    required String prompt,\n    required String orgId,\n    required bool isOnline,\n  }) async {\n    if (!isOnline) {\n      throw const PrivilegedOfflineException(\n        'Privileged server workflows require an active internet connection. '\n        'Local on-device fallback is forbidden for billing and quota mutations.',\n      );\n    }\n\n    final idToken = await _idTokenProvider();\n    if (idToken == null || idToken.isEmpty) {\n      throw StateError(\n        'User must be authenticated with Firebase Auth before calling '\n        'privileged server flows.',\n      );\n    }\n\n    final payload = <String, dynamic>{\n      'prompt': prompt.trim(),\n      'orgId': orgId,\n    };\n    final headers = <String, String>{\n      'Authorization': 'Bearer $idToken',\n    };\n\n    if (_customInvoker != null) {\n      return _customInvoker(payload, headers);\n    }\n\n    return _remoteAction!(input: payload, headers: headers);\n  }\n\n  void close() {\n    _remoteAction?.close();\n  }\n}"}
      />
    </>
  );
}

function Step6() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          Now we assemble Tier 1 (<code>FirebaseAiGenkitPlugin</code>), Tier 2 (<code>PrivilegedServerGateway</code>), and Tier 3 (<code>GenkitFlutterEdgeAiPlugin</code> + <code>flutter_edge_ai_diagnostics</code>) inside a single <code>HybridAiOrchestrator</code> powered by <code>defineHybridRouter</code> from <strong><code>genkit_hybrid</code></strong>.
        </p>
        <h3>Key architectural guarantees of <code>defineHybridRouter</code></h3>
        <ol>
          <li>
            <strong>No default model on <code>ai</code>:</strong> <code>Genkit(plugins: [onDevicePlugin])</code> has no default model and no cloud plugin; cloud plugins exist only inside the router&apos;s private Genkit instance.
          </li>
          <li>
            <strong>Decision once per tool loop:</strong> Deterministic <code>RouteRule</code>s run in order (<code>RouteRule.offline</code>, OS memory headroom via <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code>, <code>RouteRule.inputSize</code>) before any optional classifier (such as <code>DeciderRouteClassifier.load</code> from <code>genkit_flutter_edge_ai</code>).
          </li>
          <li>
            <strong>Strict <code>only</code> vs. flexible <code>prefer</code>:</strong> The <code>private</code> policy returns <code>RouteDecision.only(kOnDevice)</code> (zero fallback, zero cloud egress). The <code>smart</code> policy uses <code>prefer</code> with <code>fallback: const [kOnDevice]</code> so transient cloud errors degrade smoothly to local LiteRT-LM.
          </li>
          <li>
            <strong>Explicit user consent (<code>confirmCloud</code>) &amp; KV-cache protection:</strong> Refusing <code>confirmCloud</code> keeps <code>prefer(kCloud)</code> requests on-device (<code>RouteSource.consentRefused</code>), while <code>trimContext(maxInputTokens: 1024)</code> protects the on-device KV cache on long conversations.
          </li>
        </ol>
        <h3>Complete file: <code>apps/flutter_app/lib/application/hybrid_ai_orchestrator.dart</code></h3>
      </div>
      <div className={"lang-fr"}>
        <p>
          Nous unifions maintenant le Niveau 1 (<code>FirebaseAiGenkitPlugin</code>), le Niveau 2 (<code>PrivilegedServerGateway</code>) et le Niveau 3 (<code>GenkitFlutterEdgeAiPlugin</code> + <code>flutter_edge_ai_diagnostics</code>) dans un unique <code>HybridAiOrchestrator</code> propulsé par <code>defineHybridRouter</code> de <strong><code>genkit_hybrid</code></strong>.
        </p>
        <h3>Garanties architecturales de <code>defineHybridRouter</code></h3>
        <ol>
          <li>
            <strong>Aucun modèle par défaut sur <code>ai</code> :</strong> <code>Genkit(plugins: [onDevicePlugin])</code> ne reçoit ni modèle par défaut ni plugin Cloud ; les plugins Cloud vivent uniquement dans l&apos;instance Genkit privée du routeur.
          </li>
          <li>
            <strong>Décision unique par boucle d&apos;outils :</strong> Les règles déterministes <code>RouteRule</code> s&apos;évaluent dans l&apos;ordre (<code>RouteRule.offline</code>, mémoire OS disponible via <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code>, <code>RouteRule.inputSize</code>) avant tout classifieur optionnel (tel que <code>DeciderRouteClassifier.load</code> dans <code>genkit_flutter_edge_ai</code>).
          </li>
          <li>
            <strong>Distinction stricte <code>only</code> vs <code>prefer</code> :</strong> La politique <code>private</code> renvoie <code>RouteDecision.only(kOnDevice)</code> (zéro repli, zéro sortie Cloud). La politique <code>smart</code> utilise <code>prefer</code> avec <code>fallback: const [kOnDevice]</code> afin que les pannes réseau transitoires basculent proprement vers LiteRT-LM.
          </li>
          <li>
            <strong>Consentement explicite (<code>confirmCloud</code>) et protection du cache KV :</strong> Un refus dans <code>confirmCloud</code> maintient un appel <code>prefer(kCloud)</code> sur l&apos;appareil (<code>RouteSource.consentRefused</code>), tandis que <code>trimContext(maxInputTokens: 1024)</code> évite les débordements de contexte sur le modèle local.
          </li>
        </ol>
        <h3>Fichier complet : <code>apps/flutter_app/lib/application/hybrid_ai_orchestrator.dart</code></h3>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/lib/application/hybrid_ai_orchestrator.dart"}
        lang={"DART"}
        code={"// lib/application/hybrid_ai_orchestrator.dart\nimport 'dart:async';\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart' show ModelType;\nimport 'package:flutter_edge_ai_diagnostics/flutter_edge_ai_diagnostics.dart';\nimport 'package:genkit/genkit.dart';\nimport 'package:genkit_flutter_edge_ai/genkit_flutter_edge_ai.dart';\nimport 'package:genkit_hybrid/genkit_hybrid.dart';\n\nimport '../data/firebase_ai_genkit_plugin.dart';\nimport '../data/privileged_server_gateway.dart';\n\n/// Unified execution result returned to the Flutter UI with full routing audit data.\nfinal class HybridExecutionOutcome {\n  const HybridExecutionOutcome({\n    required this.text,\n    required this.tierLabel,\n    required this.latencyMs,\n    this.route,\n  });\n\n  final String text;\n  final String tierLabel;\n  final int latencyMs;\n  final RouteInfo? route;\n}\n\n/// Three-tier Hybrid AI orchestrator built on `genkit_hybrid`,\n/// `genkit_flutter_edge_ai`, `firebase_ai`, and `flutter_edge_ai_diagnostics`.\nclass HybridAiOrchestrator {\n  HybridAiOrchestrator({\n    required GenkitPlugin onDevicePlugin,\n    required ModelRef onDeviceModel,\n    required GenkitPlugin cloudPlugin,\n    required ModelRef cloudModel,\n    required this.privilegedServer,\n    required bool Function() isOnline,\n    int? Function()? availableMemoryBytesProvider,\n    Future<void> Function(ModelRef model)? onDeviceWarmUp,\n    CloudConsent? confirmCloud,\n    List<GenerateMiddlewareRef> generateMiddleware = const [],\n    int shortPromptMaxChars = 1600,\n    int minDeviceHeadroomBytes = 1500 * 1024 * 1024,\n  })  : _isOnline = isOnline,\n        _generateMiddleware = generateMiddleware,\n        // Critical `genkit_hybrid` security invariant:\n        // No default `model:` and NO cloud plugin on the app's `Genkit` instance.\n        ai = Genkit(plugins: [onDevicePlugin], isDevEnv: false) {\n    router = defineHybridRouter(\n      ai,\n      targets: {\n        kOnDevice: HybridTarget.onDevice(\n          onDeviceModel,\n          warmUp: onDeviceWarmUp,\n          supports: const {\n            ModelCapability.vision,\n            ModelCapability.tools,\n            ModelCapability.json,\n          },\n        ),\n        kCloud: HybridTarget.cloud(\n          cloudModel,\n          supports: const {\n            ModelCapability.vision,\n            ModelCapability.audio,\n            ModelCapability.tools,\n            ModelCapability.json,\n          },\n        ),\n      },\n      // Cloud plugins live strictly inside the router's isolated Genkit instance.\n      cloudPlugins: [cloudPlugin],\n      confirmCloud: confirmCloud,\n      policies: {\n        'smart': RoutePolicy(\n          rules: [\n            // Rule 1: Offline -> strictly on-device (`only` prevents any cloud call).\n            RouteRule.offline(isOnline: isOnline, to: kOnDevice),\n            // Rule 2: Low OS memory headroom -> prefer cloud while online.\n            RouteRule.custom('os-memory-headroom', (RouteRequest req) {\n              final freeBytes = availableMemoryBytesProvider?.call();\n              if (freeBytes != null && freeBytes < minDeviceHeadroomBytes) {\n                return RouteDecision.prefer(\n                  kCloud,\n                  reason:\n                      'Low OS memory headroom (${freeBytes ~/ (1024 * 1024)} MiB available)',\n                );\n              }\n              return null;\n            }),\n            // Rule 3: Short prompts stay on-device ($0.00); long synthesis goes to cloud.\n            RouteRule.inputSize(\n              maxChars: shortPromptMaxChars,\n              small: kOnDevice,\n              large: kCloud,\n            ),\n          ],\n          // Only `prefer` decisions may fall back to on-device on transient errors.\n          fallback: const [kOnDevice],\n        ),\n        'private': RoutePolicy(\n          rules: [\n            // Strict PII policy: `only(kOnDevice)` mathematically forbids cloud egress.\n            RouteRule.custom(\n              'strict-pii',\n              (_) => RouteDecision.only(\n                kOnDevice,\n                reason: 'Strict PII policy: zero network egress enforced',\n              ),\n            ),\n          ],\n        ),\n      },\n      defaultPolicy: 'smart',\n    );\n  }\n\n  /// Production factory wiring real LiteRT-LM (`flutter_edge_ai`),\n  /// real Firebase AI Logic (`firebase_ai` + App Check), and real Genkit Shelf.\n  factory HybridAiOrchestrator.production({\n    required Uri privilegedServerEndpoint,\n    required bool Function() isOnline,\n    int? Function()? availableMemoryBytesProvider,\n    CloudConsent? confirmCloud,\n    String edgeModelName = 'gemma-4-e2b',\n    String cloudModelName = 'gemini-flash-latest',\n  }) {\n    return HybridAiOrchestrator(\n      onDevicePlugin: GenkitFlutterEdgeAiPlugin(\n        models: [\n          FlutterEdgeAiModelConfig(\n            name: edgeModelName,\n            modelType: ModelType.gemma4,\n          ),\n        ],\n      ),\n      onDeviceModel: flutterEdgeAi.model(edgeModelName),\n      onDeviceWarmUp: flutterEdgeAi.warmUp,\n      cloudPlugin: FirebaseAiGenkitPlugin(useLimitedUseAppCheckTokens: true),\n      cloudModel: FirebaseAiGenkitPlugin.modelRefFor(cloudModelName),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: privilegedServerEndpoint,\n      ),\n      isOnline: isOnline,\n      availableMemoryBytesProvider: availableMemoryBytesProvider,\n      confirmCloud: confirmCloud,\n      generateMiddleware: [trimContext(maxInputTokens: 1024)],\n    );\n  }\n\n  final Genkit ai;\n  late final HybridRouter router;\n  final PrivilegedServerGateway privilegedServer;\n  final bool Function() _isOnline;\n  final List<GenerateMiddlewareRef> _generateMiddleware;\n\n  /// Reads real OS memory diagnostics via `flutter_edge_ai_diagnostics`.\n  /// Returns null on web or unsupported OS platforms.\n  static Future<MemorySnapshot?> readOsMemorySnapshot() async {\n    if (!FlutterEdgeAiDiagnostics.isSupported) return null;\n    try {\n      return await FlutterEdgeAiDiagnostics.memorySnapshot();\n    } on MemoryReadException {\n      return null;\n    }\n  }\n\n  /// Warms up the on-device target ahead of the first prompt.\n  Future<void> warmUp() => router.warmUp();\n\n  /// Dispatches a prompt across Tier 1 (Firebase AI Logic), Tier 2 (Genkit Server),\n  /// or Tier 3 (On-Device LiteRT-LM).\n  Future<HybridExecutionOutcome> execute({\n    required String prompt,\n    bool containsStrictPii = false,\n    bool requiresPrivilegedServer = false,\n    String orgId = 'org-default',\n  }) async {\n    final stopwatch = Stopwatch()..start();\n\n    // Tier 2: Privileged billing/quota/DB mutations bypass HybridRouter entirely\n    // so they NEVER fall back to an unprivileged local model on network failure.\n    if (requiresPrivilegedServer) {\n      final serverText = await privilegedServer.executePrivilegedFlow(\n        prompt: prompt,\n        orgId: orgId,\n        isOnline: _isOnline(),\n      );\n      stopwatch.stop();\n      return HybridExecutionOutcome(\n        text: serverText,\n        tierLabel: 'Tier 2 | Genkit Dart Server (Privileged)',\n        latencyMs: stopwatch.elapsedMilliseconds,\n      );\n    }\n\n    // Tier 1 / Tier 3: Routed atomically by `genkit_hybrid`.\n    final policy = containsStrictPii ? 'private' : 'smart';\n    final result = await router.generate(\n      prompt: prompt,\n      policy: policy,\n      use: _generateMiddleware,\n    );\n    stopwatch.stop();\n\n    final reason = result.finishReason;\n    if (reason != FinishReason.stop &&\n        reason != FinishReason.length &&\n        reason != FinishReason.unknown) {\n      throw result.cause ??\n          StateError(result.finishMessage ?? 'Generation stopped: $reason');\n    }\n\n    final route = result.route;\n    final tierLabel = route?.target == kCloud\n        ? 'Tier 1 | Firebase AI Logic (${route?.model ?? 'cloud'})'\n        : 'Tier 3 | On-Device LiteRT-LM (${route?.model ?? 'onDevice'})';\n\n    return HybridExecutionOutcome(\n      text: result.text,\n      tierLabel: tierLabel,\n      latencyMs: stopwatch.elapsedMilliseconds,\n      route: route,\n    );\n  }\n\n  void dispose() {\n    privilegedServer.close();\n  }\n}"}
      />
      <Callout
        variant={"info"}
        iconName={"info"}
        titleEn={"Deep dive into on-device LiteRT-LM & SQLite FTS5 RAG"}
        titleFr={"Approfondir LiteRT-LM embarqué et le RAG SQLite FTS5"}
      >
        <p className={"lang-en"}>
          For vision downsampling (512px), native session lifecycle management, and zero-RAM SQLite FTS5 BM25 retrieval on budget Android phones, see our companion codelab: <a href={"/flutter-gemma-droidcon-ug-2026"}>On-Device AI with Flutter &amp; Gemma (droidCon Uganda 2026)</a>.
        </p>
        <p className={"lang-fr"}>
          Pour le redimensionnement vision (512px), la gestion du cycle de vie des sessions natives et le RAG SQLite FTS5 BM25 sur téléphones Android économiques, consultez notre codelab dédié : <a href={"/flutter-gemma-droidcon-ug-2026"}>IA embarquée avec Flutter &amp; Gemma (droidCon Uganda 2026)</a>.
        </p>
      </Callout>
    </>
  );
}

function Step7() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          Now wire the production Flutter app in <code>apps/flutter_app/lib/main.dart</code>. It initializes Firebase + App Check, registers <code>LiteRtLmEngine()</code>, reads real OS memory via <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code>, downloads and warms up Gemma 4 E2B via <code>FlutterEdgeAi.installModel(...).fromNetwork(...)</code>, and renders the live <code>RouteInfo</code> telemetry (<code>policy</code>, <code>source</code>, <code>attempts</code>, <code>reason</code>) returned by <code>genkit_hybrid</code>.
        </p>
        <h3>Complete file: <code>apps/flutter_app/lib/main.dart</code></h3>
      </div>
      <div className={"lang-fr"}>
        <p>
          Assemblons à présent l&apos;application Flutter de production dans <code>apps/flutter_app/lib/main.dart</code>. Elle initialise Firebase et App Check, enregistre <code>LiteRtLmEngine()</code>, lit la mémoire OS réelle via <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code>, installe et préchauffe Gemma 4 E2B avec <code>FlutterEdgeAi.installModel(...).fromNetwork(...)</code>, puis affiche la télémétrie <code>RouteInfo</code> (<code>policy</code>, <code>source</code>, <code>attempts</code>, <code>reason</code>) produite par <code>genkit_hybrid</code>.
        </p>
        <h3>Fichier complet : <code>apps/flutter_app/lib/main.dart</code></h3>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/lib/main.dart"}
        lang={"DART"}
        code={"// lib/main.dart\nimport 'package:firebase_core/firebase_core.dart';\nimport 'package:flutter/material.dart';\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:flutter_edge_ai_diagnostics/flutter_edge_ai_diagnostics.dart';\nimport 'package:flutter_edge_ai_litertlm/flutter_edge_ai_litertlm.dart';\nimport 'package:genkit_hybrid/genkit_hybrid.dart';\n\nimport 'application/hybrid_ai_orchestrator.dart';\nimport 'data/firebase_ai_genkit_plugin.dart';\n\n// Generated by `flutterfire configure` in your workspace:\n// import 'firebase_options.dart';\n\nFuture<void> main() async {\n  WidgetsFlutterBinding.ensureInitialized();\n\n  // 1. Initialize Firebase & activate App Check before any cloud AI call.\n  // In your app, pass `options: DefaultFirebaseOptions.currentPlatform`.\n  await Firebase.initializeApp();\n  await activateFirebaseAppCheck();\n\n  // 2. Register the opt-in LiteRT-LM engine for on-device `.litertlm` models.\n  await FlutterEdgeAi.initialize(\n    inferenceEngines: const [LiteRtLmEngine()],\n  );\n\n  runApp(const HybridAiCodelabApp());\n}\n\nclass HybridAiCodelabApp extends StatelessWidget {\n  const HybridAiCodelabApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      title: 'Hybrid AI Router | genkit_hybrid',\n      debugShowCheckedModeBanner: false,\n      theme: ThemeData.dark(useMaterial3: true).copyWith(\n        scaffoldBackgroundColor: const Color(0xFF070A13),\n        colorScheme: const ColorScheme.dark(\n          primary: Color(0xFF00B0FF),\n          secondary: Color(0xFF02569B),\n          surface: Color(0xFF0F1424),\n        ),\n      ),\n      home: const HybridRouterConsoleScreen(),\n    );\n  }\n}\n\nclass HybridRouterConsoleScreen extends StatefulWidget {\n  const HybridRouterConsoleScreen({super.key});\n\n  @override\n  State<HybridRouterConsoleScreen> createState() =>\n      _HybridRouterConsoleScreenState();\n}\n\nclass _HybridRouterConsoleScreenState extends State<HybridRouterConsoleScreen> {\n  static const String _serverUrl = String.fromEnvironment(\n    'GENKIT_SERVER_URL',\n    defaultValue: 'http://10.0.2.2:3400/privilegedQuotaAgentFlow',\n  );\n\n  static const String _edgeModelUrl =\n      'https://huggingface.co/litert-community/'\n      'gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it.litertlm';\n\n  late final HybridAiOrchestrator _orchestrator;\n  final TextEditingController _promptController = TextEditingController(\n    text: 'Summarize field inspection metrics and recommend next steps.',\n  );\n\n  bool _isOnline = true;\n  bool _allowCloudConsent = true;\n  bool _containsStrictPii = false;\n  bool _requiresPrivilegedServer = false;\n  bool _isBusy = false;\n  int? _downloadPct;\n  MemorySnapshot? _memorySnapshot;\n  HybridExecutionOutcome? _lastOutcome;\n  String? _errorMessage;\n\n  @override\n  void initState() {\n    super.initState();\n    _orchestrator = HybridAiOrchestrator.production(\n      privilegedServerEndpoint: Uri.parse(_serverUrl),\n      isOnline: () => _isOnline,\n      availableMemoryBytesProvider: () => _memorySnapshot?.availableBytes,\n      confirmCloud: (CloudConsentRequest req) => _allowCloudConsent,\n    );\n    _refreshMemorySnapshot();\n  }\n\n  @override\n  void dispose() {\n    _promptController.dispose();\n    _orchestrator.dispose();\n    super.dispose();\n  }\n\n  Future<void> _refreshMemorySnapshot() async {\n    final snapshot = await HybridAiOrchestrator.readOsMemorySnapshot();\n    if (!mounted) return;\n    setState(() => _memorySnapshot = snapshot);\n  }\n\n  Future<void> _installOnDeviceModel() async {\n    setState(() {\n      _isBusy = true;\n      _downloadPct = 0;\n      _errorMessage = null;\n    });\n    try {\n      await FlutterEdgeAi.installModel(\n        modelType: ModelType.gemma4,\n        fileType: ModelFileType.litertlm,\n      )\n          .fromNetwork(_edgeModelUrl)\n          .withProgress((int pct) {\n            if (mounted) setState(() => _downloadPct = pct);\n          })\n          .install();\n      await _orchestrator.warmUp();\n      await _refreshMemorySnapshot();\n    } catch (e) {\n      if (mounted) setState(() => _errorMessage = e.toString());\n    } finally {\n      if (mounted) {\n        setState(() {\n          _isBusy = false;\n          _downloadPct = null;\n        });\n      }\n    }\n  }\n\n  Future<void> _dispatchPrompt() async {\n    setState(() {\n      _isBusy = true;\n      _errorMessage = null;\n    });\n    try {\n      await _refreshMemorySnapshot();\n      final outcome = await _orchestrator.execute(\n        prompt: _promptController.text,\n        containsStrictPii: _containsStrictPii,\n        requiresPrivilegedServer: _requiresPrivilegedServer,\n      );\n      if (!mounted) return;\n      setState(() => _lastOutcome = outcome);\n    } catch (e) {\n      if (!mounted) return;\n      setState(() => _errorMessage = e.toString());\n    } finally {\n      if (mounted) setState(() => _isBusy = false);\n    }\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    final freeMb = _memorySnapshot?.availableBytes != null\n        ? (_memorySnapshot!.availableBytes! ~/ (1024 * 1024))\n        : null;\n    final procMb = _memorySnapshot?.anonymousBytes != null\n        ? (_memorySnapshot!.anonymousBytes! ~/ (1024 * 1024))\n        : null;\n\n    return Scaffold(\n      appBar: AppBar(\n        title: const Text('Hybrid AI Router | genkit_hybrid'),\n        backgroundColor: const Color(0xFF0F1424),\n        actions: [\n          IconButton(\n            tooltip: 'Refresh OS memory diagnostics',\n            icon: const Icon(Icons.memory),\n            onPressed: _isBusy ? null : _refreshMemorySnapshot,\n          ),\n        ],\n      ),\n      body: ListView(\n        padding: const EdgeInsets.all(16),\n        children: [\n          Container(\n            padding: const EdgeInsets.all(12),\n            decoration: BoxDecoration(\n              color: const Color(0xFF0F1424),\n              border: Border.all(color: const Color(0xFF202B46)),\n              borderRadius: BorderRadius.circular(10),\n            ),\n            child: Text(\n              freeMb != null\n                  ? 'OS Diagnostics: $freeMb MiB available | Process footprint: ${procMb ?? 0} MiB'\n                  : 'OS Diagnostics: unavailable on this platform',\n            ),\n          ),\n          const SizedBox(height: 12),\n          OutlinedButton(\n            onPressed: _isBusy ? null : _installOnDeviceModel,\n            child: Text(\n              _downloadPct != null\n                  ? 'Installing Gemma 4 E2B (.litertlm): $_downloadPct%'\n                  : 'Install & Warm Up On-Device Gemma 4 E2B (.litertlm)',\n            ),\n          ),\n          const SizedBox(height: 8),\n          SwitchListTile(\n            title: const Text('Network connectivity (online)'),\n            subtitle: const Text('Disable to trigger RouteRule.offline'),\n            value: _isOnline,\n            onChanged: (v) => setState(() => _isOnline = v),\n          ),\n          SwitchListTile(\n            title: const Text('Allow cloud consent (confirmCloud)'),\n            subtitle: const Text('Refusing keeps prefer(cloud) calls on-device'),\n            value: _allowCloudConsent,\n            onChanged: (v) => setState(() => _allowCloudConsent = v),\n          ),\n          SwitchListTile(\n            title: const Text('Strict local PII (policy: private)'),\n            subtitle: const Text('Enforces RouteDecision.only(kOnDevice)'),\n            value: _containsStrictPii,\n            onChanged: (v) => setState(() => _containsStrictPii = v),\n          ),\n          SwitchListTile(\n            title: const Text('Privileged server workflow (Tier 2)'),\n            subtitle: const Text('Routes to Genkit Shelf with no edge fallback'),\n            value: _requiresPrivilegedServer,\n            onChanged: (v) => setState(() => _requiresPrivilegedServer = v),\n          ),\n          const SizedBox(height: 8),\n          TextField(\n            controller: _promptController,\n            maxLines: 3,\n            decoration: const InputDecoration(\n              labelText: 'Prompt payload',\n              border: OutlineInputBorder(),\n            ),\n          ),\n          const SizedBox(height: 12),\n          FilledButton(\n            onPressed: _isBusy ? null : _dispatchPrompt,\n            child: Text(_isBusy ? 'Routing & Executing...' : 'Route & Execute Prompt'),\n          ),\n          if (_errorMessage != null) ...[\n            const SizedBox(height: 16),\n            Container(\n              padding: const EdgeInsets.all(14),\n              decoration: BoxDecoration(\n                color: const Color(0xFF2B1216),\n                border: Border.all(color: const Color(0xFFEF4444)),\n                borderRadius: BorderRadius.circular(10),\n              ),\n              child: SelectableText(_errorMessage!),\n            ),\n          ],\n          if (_lastOutcome != null) ...[\n            const SizedBox(height: 16),\n            Container(\n              padding: const EdgeInsets.all(16),\n              decoration: BoxDecoration(\n                color: const Color(0xFF171D32),\n                border: Border.all(color: const Color(0xFF00B0FF)),\n                borderRadius: BorderRadius.circular(12),\n              ),\n              child: Column(\n                crossAxisAlignment: CrossAxisAlignment.start,\n                children: [\n                  Text(\n                    _lastOutcome!.tierLabel,\n                    style: const TextStyle(\n                      fontWeight: FontWeight.bold,\n                      fontSize: 16,\n                      color: Color(0xFF00B0FF),\n                    ),\n                  ),\n                  const SizedBox(height: 6),\n                  Text('Latency: ${_lastOutcome!.latencyMs} ms'),\n                  if (_lastOutcome!.route != null) ...[\n                    Text('Policy: ${_lastOutcome!.route!.policy}'),\n                    Text('Source: ${_lastOutcome!.route!.source.name}'),\n                    Text('Attempts: ${_lastOutcome!.route!.attempts.join(\" -> \")}'),\n                    if (_lastOutcome!.route!.reason != null)\n                      Text('Reason: ${_lastOutcome!.route!.reason}'),\n                  ],\n                  const Divider(height: 24),\n                  SelectableText(_lastOutcome!.text),\n                ],\n              ),\n            ),\n          ],\n        ],\n      ),\n    );\n  }\n}"}
      />
    </>
  );
}

function Step8() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. End-to-end verification &amp; deterministic unit tests</h3>
        <p>
          Production code in <code>lib/</code> contains zero mock fallbacks. Instead, <code>test/hybrid_ai_orchestrator_test.dart</code> injects lightweight test-only <code>GenkitPlugin</code> doubles directly into the real <code>defineHybridRouter</code> to prove all 6 routing and security invariants without hitting live network quotas:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Vérification de bout en bout et tests unitaires déterministes</h3>
        <p>
          Le code de production dans <code>lib/</code> ne contient aucun bouchon simulé. À la place, <code>test/hybrid_ai_orchestrator_test.dart</code> injecte des doubles <code>GenkitPlugin</code> réservés aux tests directement dans le vrai <code>defineHybridRouter</code> afin de prouver les 6 invariants de routage et de sécurité sans consommer de quota réseau :
        </p>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/test/hybrid_ai_orchestrator_test.dart"}
        lang={"DART"}
        code={"// test/hybrid_ai_orchestrator_test.dart\nimport 'package:genkit/plugin.dart';\nimport 'package:genkit_hybrid/genkit_hybrid.dart';\nimport 'package:test/test.dart';\nimport 'package:hybrid_ai_router_codelab/application/hybrid_ai_orchestrator.dart';\nimport 'package:hybrid_ai_router_codelab/data/privileged_server_gateway.dart';\n\n/// Test-only fake Genkit plugin so `lib/` stays 100% free of mock stubs.\nclass _FakeModelPlugin extends GenkitPlugin {\n  _FakeModelPlugin({\n    required this.name,\n    required this.handler,\n  });\n\n  @override\n  final String name;\n  final Future<String> Function(String prompt) handler;\n  int callCount = 0;\n\n  ModelRef<void> ref(String modelName) => modelRef<void>('$name/$modelName');\n\n  @override\n  Action? resolve(ActionType actionType, String actionName) {\n    if (actionType != ActionType.model) return null;\n    final fullName =\n        actionName.startsWith('$name/') ? actionName : '$name/$actionName';\n    return Model<void>(\n      name: fullName,\n      fn: (ModelRequest request, _) async {\n        callCount++;\n        final text = request.messages\n            .where((m) => m.role == Role.user)\n            .expand((m) => m.content)\n            .where((p) => p.isText)\n            .map((p) => p.text ?? '')\n            .join();\n        final reply = await handler(text);\n        return ModelResponse(\n          finishReason: FinishReason.stop,\n          message: Message(\n            role: Role.model,\n            content: [TextPart(text: reply)],\n          ),\n        );\n      },\n    );\n  }\n}\n\nvoid main() {\n  test('Routes offline requests strictly to on-device target via RouteRule.offline',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge:$p',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('gemma-4-e2b'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/privilegedQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => false,\n    );\n\n    final res = await orchestrator.execute(prompt: 'Diagnose cassava leaf.');\n    expect(res.text, equals('edge:Diagnose cassava leaf.'));\n    expect(res.route?.target, equals(kOnDevice));\n    expect(res.route?.rule, equals('offline'));\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Strict PII policy never falls back to cloud even if on-device fails',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (_) async => throw GenkitException(\n        'Model not installed',\n        status: StatusCode.unavailable,\n      ),\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud-leaked:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('gemma-4-e2b'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/privilegedQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n    );\n\n    await expectLater(\n      () => orchestrator.execute(\n        prompt: 'Patient ID #9482 medical notes',\n        containsStrictPii: true,\n      ),\n      throwsA(\n        isA<GenkitException>().having(\n          (e) => e.status,\n          'status',\n          equals(StatusCode.unavailable),\n        ),\n      ),\n    );\n    expect(edge.callCount, equals(1));\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Falls back from cloud to on-device on transient UNAVAILABLE error',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge-fallback',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (_) async => throw GenkitException(\n        'Transient network failure',\n        status: StatusCode.unavailable,\n      ),\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('gemma-4-e2b'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/privilegedQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n      shortPromptMaxChars: 20,\n    );\n\n    final res = await orchestrator.execute(\n      prompt: 'A detailed multi-sentence architectural analysis exceeding 20 chars.',\n    );\n    expect(res.text, equals('edge-fallback'));\n    expect(res.route?.target, equals(kOnDevice));\n    expect(res.route?.attempts, equals([kCloud, kOnDevice]));\n  });\n\n  test('Refusing confirmCloud keeps prefer(cloud) request on-device', () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge-after-refusal',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('gemma-4-e2b'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/privilegedQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n      shortPromptMaxChars: 10,\n      confirmCloud: (_) => false,\n    );\n\n    final res = await orchestrator.execute(\n      prompt: 'Long prompt that would normally prefer cloud.',\n    );\n    expect(res.text, equals('edge-after-refusal'));\n    expect(res.route?.target, equals(kOnDevice));\n    expect(res.route?.source, equals(RouteSource.consentRefused));\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Privileged server workflow fails closed when offline (never hits edge)',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge:$p',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('gemma-4-e2b'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/privilegedQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => false,\n    );\n\n    await expectLater(\n      () => orchestrator.execute(\n        prompt: 'Allocate 50,000 enterprise tokens.',\n        requiresPrivilegedServer: true,\n        orgId: 'org-kampala-01',\n      ),\n      throwsA(isA<PrivilegedOfflineException>()),\n    );\n    expect(edge.callCount, equals(0));\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Direct call to cloud proxy bypassing HybridRouter fails with PERMISSION_DENIED',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge:$p',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('gemma-4-e2b'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/privilegedQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n    );\n\n    final bypassed = await orchestrator.ai.generate(\n      model: modelRef<void>('hybrid-router/$kCloud'),\n      prompt: 'Attempt direct cloud bypass',\n    );\n    expect(bypassed.finishReason, equals(FinishReason.failed));\n    expect(\n      (bypassed.cause as GenkitException).status,\n      equals(StatusCode.permissionDenied),\n    );\n    expect(cloud.callCount, equals(0));\n  });\n}"}
      />
      <div className={"lang-en"}>
        <p>Run static analysis on both packages and execute all 6 tests:</p>
      </div>
      <div className={"lang-fr"}>
        <p>Lancez l&apos;analyse statique sur les deux paquets et exécutez les 6 tests :</p>
      </div>
      <CodeWindow
        filename={"Terminal | Analyze server & client + run all 6 unit tests"}
        lang={"SHELL"}
        code={"# 1. Verify the Tier 2 Genkit Dart + Shelf server\ncd hybrid_ai_workspace/packages/agent_server\ndart pub get\ndart analyze\n# Launch locally with Genkit Dev UI (set GEMINI_API_KEY first):\n# export GEMINI_API_KEY=\"YOUR_GEMINI_API_KEY\"\n# genkit start -- dart run bin/server.dart\n\n# 2. Verify the Flutter app and run all 6 genkit_hybrid unit tests\ncd ../../apps/flutter_app\nflutter pub get\ndart analyze lib test\nflutter test --reporter expanded"}
      />
      <div className={"lang-en"}>
        <h3>2. Key engineering takeaways</h3>
        <ol>
          <li>
            <strong>Isolate cloud plugins inside <code>genkit_hybrid</code>:</strong> Never attach cloud plugins or a default model to your app&apos;s root <code>Genkit</code> instance; let <code>defineHybridRouter</code> enforce routing and fail closed on bypass attempts (<code>PERMISSION_DENIED</code>).
          </li>
          <li>
            <strong>Use current Firebase AI Logic &amp; App Check APIs:</strong> Provision with <code>npx firebase-tools@latest init ailogic</code>, activate <code>providerAndroid</code> / <code>providerApple</code>, and enable <code>useLimitedUseAppCheckTokens: true</code> on <code>FirebaseAI.googleAI(...)</code>.
          </li>
          <li>
            <strong>Never fall back privileged mutations to Edge:</strong> Keep billing, quotas, and role mutations on Tier 2 (<code>genkit_shelf</code> + verified Bearer auth) and fail closed offline with <code>PrivilegedOfflineException</code>.
          </li>
          <li>
            <strong>Measure real OS memory instead of guessing:</strong> Use <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code> inside a custom <code>RouteRule</code> and pair on-device turns with <code>trimContext()</code>.
          </li>
          <li>
            <strong>Keep mocks strictly inside <code>test/</code>:</strong> Validate real router behavior with fake <code>GenkitPlugin</code> doubles in unit tests while keeping <code>lib/</code> 100% production-ready.
          </li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Points clés à retenir</h3>
        <ol>
          <li>
            <strong>Isoler les plugins Cloud dans <code>genkit_hybrid</code> :</strong> N&apos;attachez jamais de plugin Cloud ni de modèle par défaut à l&apos;instance <code>Genkit</code> principale ; laissez <code>defineHybridRouter</code> imposer la politique et rejeter tout contournement (<code>PERMISSION_DENIED</code>).
          </li>
          <li>
            <strong>Utiliser les APIs actuelles de Firebase AI Logic et App Check :</strong> Provisionnez avec <code>npx firebase-tools@latest init ailogic</code>, configurez <code>providerAndroid</code> / <code>providerApple</code> et activez <code>useLimitedUseAppCheckTokens: true</code> sur <code>FirebaseAI.googleAI(...)</code>.
          </li>
          <li>
            <strong>Ne jamais replier une mutation privilégiée vers l&apos;Edge :</strong> Conservez facturation, quotas et rôles sur le Niveau 2 (<code>genkit_shelf</code> + jeton Bearer vérifié) et bloquez proprement hors ligne avec <code>PrivilegedOfflineException</code>.
          </li>
          <li>
            <strong>Mesurer la vraie mémoire OS au lieu de la deviner :</strong> Exploitez <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code> dans une règle <code>RouteRule.custom</code> et protégez le cache KV local avec <code>trimContext()</code>.
          </li>
          <li>
            <strong>Confiner les doubles de test dans <code>test/</code> :</strong> Validez le vrai routeur avec des <code>GenkitPlugin</code> de test tout en gardant <code>lib/</code> 100 % prêt pour la production.
          </li>
        </ol>
      </div>
      <div className={"lang-en"}>
        <h3>3. Official documentation &amp; further resources</h3>
        <ul>
          <li>
            <a href={"https://pub.dev/packages/genkit_hybrid"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_hybrid</code> on pub.dev</a>: Provider-agnostic hybrid routing for Genkit Dart.
          </li>
          <li>
            <a href={"https://pub.dev/packages/genkit_flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_flutter_edge_ai</code> on pub.dev</a>: On-device Genkit provider, <code>trimContext</code>, and <code>DeciderRouteClassifier</code>.
          </li>
          <li>
            <a href={"https://pub.dev/packages/flutter_edge_ai_diagnostics"} target={"_blank"} rel={"noopener noreferrer"}><code>package:flutter_edge_ai_diagnostics</code> on pub.dev</a>: Cross-platform OS memory snapshots for local model budgeting.
          </li>
          <li>
            <a href={"https://flutteredge.ai/docs/genkit"} target={"_blank"} rel={"noopener noreferrer"}>Flutter Edge AI Genkit &amp; Hybrid Routing Documentation</a>: Architecture reference and classifiers.
          </li>
          <li>
            <a href={"https://firebase.google.com/docs/ai-logic/get-started"} target={"_blank"} rel={"noopener noreferrer"}>Firebase AI Logic Official Documentation</a>: Flutter integration and Gemini Developer API provisioning.
          </li>
          <li>
            <a href={"https://firebase.google.com/docs/app-check"} target={"_blank"} rel={"noopener noreferrer"}>Firebase App Check Documentation</a>: Play Integrity and App Attest setup.
          </li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Ressources officielles et pour aller plus loin</h3>
        <ul>
          <li>
            <a href={"https://pub.dev/packages/genkit_hybrid"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_hybrid</code> sur pub.dev</a> : Routage hybride agnostique pour Genkit Dart.
          </li>
          <li>
            <a href={"https://pub.dev/packages/genkit_flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_flutter_edge_ai</code> sur pub.dev</a> : Fournisseur Genkit embarqué, <code>trimContext</code> et <code>DeciderRouteClassifier</code>.
          </li>
          <li>
            <a href={"https://pub.dev/packages/flutter_edge_ai_diagnostics"} target={"_blank"} rel={"noopener noreferrer"}><code>package:flutter_edge_ai_diagnostics</code> sur pub.dev</a> : Lecture OS de la mémoire pour dimensionner les modèles locaux.
          </li>
          <li>
            <a href={"https://flutteredge.ai/docs/genkit"} target={"_blank"} rel={"noopener noreferrer"}>Documentation Flutter Edge AI | Genkit et routage hybride</a> : Référence architecturale et classifieurs.
          </li>
          <li>
            <a href={"https://firebase.google.com/docs/ai-logic/get-started"} target={"_blank"} rel={"noopener noreferrer"}>Documentation officielle Firebase AI Logic</a> : Intégration Flutter et provisionnement Gemini Developer API.
          </li>
          <li>
            <a href={"https://firebase.google.com/docs/app-check"} target={"_blank"} rel={"noopener noreferrer"}>Documentation Firebase App Check</a> : Configuration Play Integrity et App Attest.
          </li>
        </ul>
      </div>
      <Callout
        variant={"success"}
        iconName={"success"}
        titleEn={"Codelab complete | Production hybrid AI with genkit_hybrid"}
        titleFr={"Codelab terminé | IA hybride de production avec genkit_hybrid"}
      >
        <p className={"lang-en"}>
          Built by <strong>Georges Byona</strong> (<a href={"https://glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Founder @ <MusanTekWordmark /> &amp; Founder of <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
        </p>
        <p className={"lang-fr"}>
          Conçu par <strong>Georges Byona</strong> (<a href={"https://glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Fondateur @ <MusanTekWordmark /> et Fondateur de <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
        </p>
      </Callout>
    </>
  );
}

export const codelabData: CodelabDefinition = {
  slug: "hybrid-ai-firebase-litert-flutter",
  navItems: [
    {
      index: 0,
      titleEn: "Context, goals & prerequisites",
      titleFr: "Contexte, objectifs et prérequis",
      time: "5m",
    },
    {
      index: 1,
      titleEn: "Decision matrix & invariants",
      titleFr: "Matrice de décision et sécurité",
      time: "6m",
    },
    {
      index: 2,
      titleEn: "Workspace & platform setup",
      titleFr: "Workspace et configuration mobile",
      time: "6m",
    },
    {
      index: 3,
      titleEn: "Tier 1: Firebase AI Logic plugin",
      titleFr: "Niveau 1 : Plugin Firebase AI Logic",
      time: "7m",
    },
    {
      index: 4,
      titleEn: "Tier 2: Genkit Shelf server",
      titleFr: "Niveau 2 : Serveur Genkit Shelf",
      time: "7m",
    },
    {
      index: 5,
      titleEn: "genkit_hybrid orchestrator",
      titleFr: "Orchestrateur genkit_hybrid",
      time: "7m",
    },
    {
      index: 6,
      titleEn: "Production Flutter console",
      titleFr: "Console Flutter de production",
      time: "6m",
    },
    {
      index: 7,
      titleEn: "Unit tests & takeaways",
      titleFr: "Tests unitaires et points clés",
      time: "6m",
    },
  ],
  steps: [
    {
      index: 0,
      duration: 5,
      stepMetaEn: "Step 1 of 8 | Architectural context & prerequisites",
      stepMetaFr: "Étape 1 sur 8 | Contexte architectural et prérequis",
      titleEn: "Hybrid AI in Flutter with genkit_hybrid, Firebase AI Logic & LiteRT-LM",
      titleFr: "IA hybride sur Flutter avec genkit_hybrid, Firebase AI Logic et LiteRT-LM",
      lastUpdatedIso: "2026-12-03",
      lastUpdatedEn: "December 03, 2026",
      lastUpdatedFr: "03 décembre 2026",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step1,
    },
    {
      index: 1,
      duration: 6,
      stepMetaEn: "Step 2 of 8 | Architecture & security boundaries",
      stepMetaFr: "Étape 2 sur 8 | Architecture et frontières de sécurité",
      titleEn: "3-tier decision matrix & non-negotiable security invariants",
      titleFr: "Matrice de décision à 3 niveaux et invariants de sécurité",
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
      duration: 6,
      stepMetaEn: "Step 3 of 8 | Multi-package workspace & SDKs",
      stepMetaFr: "Étape 3 sur 8 | Workspace multi-paquets et SDKs",
      titleEn: "Project setup, real dependencies & Android minSdk 30 / iOS config",
      titleFr: "Initialisation du projet, dépendances réelles et configuration Android minSdk 30 / iOS",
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
      duration: 7,
      stepMetaEn: "Step 4 of 8 | Tier 1: Client-side Cloud AI",
      stepMetaFr: "Étape 4 sur 8 | Niveau 1 : IA Cloud côté client",
      titleEn: "Tier 1 | Wrapping firebase_ai & App Check in a GenkitPlugin",
      titleFr: "Niveau 1 | Encapsuler firebase_ai et App Check dans un GenkitPlugin",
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
      duration: 7,
      stepMetaEn: "Step 5 of 8 | Tier 2: Privileged server agent",
      stepMetaFr: "Étape 5 sur 8 | Niveau 2 : Agent serveur privilégié",
      titleEn: "Tier 2 | Genkit Dart + Shelf server & fail-closed client gateway",
      titleFr: "Niveau 2 | Serveur Genkit Dart + Shelf et passerelle cliente fail-closed",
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
      duration: 7,
      stepMetaEn: "Step 6 of 8 | Official hybrid routing engine",
      stepMetaFr: "Étape 6 sur 8 | Moteur officiel de routage hybride",
      titleEn: "Orchestrating Cloud, Edge & OS diagnostics with genkit_hybrid",
      titleFr: "Orchestrer Cloud, Edge et diagnostics OS avec genkit_hybrid",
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
      duration: 6,
      stepMetaEn: "Step 7 of 8 | Production Flutter UI",
      stepMetaFr: "Étape 7 sur 8 | Interface Flutter de production",
      titleEn: "Wiring Firebase, LiteRT-LM warm-up & live RouteInfo console",
      titleFr: "Câbler Firebase, le préchauffage LiteRT-LM et la console RouteInfo",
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
      duration: 6,
      stepMetaEn: "Step 8 of 8 | Verification, unit tests & resources",
      stepMetaFr: "Étape 8 sur 8 | Vérification, tests unitaires et ressources",
      titleEn: "Proving every routing invariant with 6 unit tests & takeaways",
      titleFr: "Prouver chaque invariant par 6 tests unitaires et points clés",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "/",
      finalCtaEn: "Back to Codelabs Hub",
      finalCtaFr: "Retour au hub Codelabs",
      render: Step8,
    },
  ],
};
