import { FlutterFireCampWordmark, MusanTekWordmark } from "@repo/ui";
import { Callout } from "@/codelab/components/Callout";
import { CodeWindow } from "@/codelab/components/CodeWindow";
import type { CodelabDefinition } from "./types";

function Step1() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. Context &amp; the &quot;Why&quot;: why client-embedded cloud LLM calls fail in production</h3>
        <p>
          When mobile teams prototype their first cloud-powered AI feature in Flutter, the most common shortcut is calling the Gemini REST SDK directly from the mobile binary. While convenient for a hackathon, shipping direct cloud LLM calls inside a production APK or IPA creates three critical engineering failures:
        </p>
        <ol>
          <li>
            <strong>Credential extraction &amp; billing abuse:</strong> Any API key compiled into a mobile binary or passed via <code>--dart-define</code> can be extracted via static decompilation (<code>strings</code>, <code>jadx</code>) or TLS proxy inspection (<code>mitmproxy</code>), exposing your cloud billing quota to unlimited abuse.
          </li>
          <li>
            <strong>Prompt tampering &amp; bypassed business rules:</strong> If the mobile app constructs the system prompt or executes tool callbacks locally, a modified client can spoof tool outputs, bypass regional order quotas, or inject unauthorized discounts.
          </li>
          <li>
            <strong>Schema drift between backend &amp; mobile:</strong> Historically, moving AI orchestration to the backend forced Flutter teams to maintain a Python or Node.js microservice, duplicating JSON serialization logic and breaking compile-time type safety across the wire.
          </li>
        </ol>
        <p>
          <strong>Genkit Dart</strong> eliminates this trade-off. You write your AI flows, server-side tools, human-in-the-loop guardrails, and HTTP endpoints in <strong>100% pure Dart</strong> on the server, and share the exact same <code>schemantic</code> data contracts with your Flutter client.
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Contexte et pourquoi : pourquoi les appels LLM Cloud embarqués côté client échouent en production</h3>
        <p>
          Lorsqu&apos;une équipe mobile prototype sa première fonctionnalité IA Cloud dans Flutter, le raccourci le plus fréquent consiste à appeler l&apos;API Gemini directement depuis le binaire mobile. Pratique pour une démonstration rapide, embarquer des appels LLM Cloud dans un APK ou IPA de production entraîne trois failles majeures :
        </p>
        <ol>
          <li>
            <strong>Extraction de clés API et abus de facturation :</strong> Toute clé API compilée dans un binaire mobile ou injectée via <code>--dart-define</code> peut être extraite par décompilation statique (<code>strings</code>, <code>jadx</code>) ou interception réseau (<code>mitmproxy</code>), exposant votre quota Cloud à des abus illimités.
          </li>
          <li>
            <strong>Altération des prompts et contournement des règles métier :</strong> Si l&apos;application mobile construit le prompt système ou exécute les outils localement, un client modifié peut falsifier les réponses d&apos;outils, contourner les quotas régionaux ou s&apos;attribuer des remises non autorisées.
          </li>
          <li>
            <strong>Divergence de schémas entre backend et mobile :</strong> Historiquement, déporter l&apos;orchestration IA côté serveur obligeait les équipes Flutter à maintenir un microservice Python ou Node.js, dupliquant la sérialisation JSON et brisant le typage fort de bout en bout.
          </li>
        </ol>
        <p>
          <strong>Genkit Dart</strong> supprime ce compromis. Vous développez vos flows IA, vos outils serveur, vos garde-fous avec validation humaine et vos endpoints HTTP en <strong>100 % pur Dart</strong> côté serveur, tout en partageant exactement les mêmes contrats <code>schemantic</code> avec votre client Flutter.
        </p>
      </div>
      <Callout
        variant={"info"}
        iconName={"info"}
        titleEn={"One language, shared schemas, zero drift"}
        titleFr={"Un seul langage, des schémas partagés, zéro divergence"}
      >
        <div className={"lang-en"}>
          <p>
            With <code>schemantic</code> + <code>genkit</code> + <code>genkit_shelf</code> on the backend and <code>package:genkit/client.dart</code> in Flutter, a single <code>@Schema()</code> definition validates LLM structured outputs on the server and deserializes streaming responses on the phone.
          </p>
        </div>
        <div className={"lang-fr"}>
          <p>
            Avec <code>schemantic</code>, <code>genkit</code> et <code>genkit_shelf</code> côté serveur et <code>package:genkit/client.dart</code> dans Flutter, une seule définition <code>@Schema()</code> valide la sortie structurée du LLM sur le serveur et désérialise les réponses en temps réel sur le téléphone.
          </p>
        </div>
      </Callout>
      <div className={"lang-en"}>
        <h3>2. Learning goals &amp; what you will build</h3>
        <p>
          In this 45-minute engineering codelab, you will build a complete B2B solar equipment wholesale compliance &amp; order audit workspace (<code>agentic_commerce_workspace</code>) serving East, Central, and West Africa logistics corridors as a pure Dart &amp; Flutter monorepo:
        </p>
        <ul>
          <li>
            <strong>Shared typed contracts (<code>packages/shared_contracts</code>):</strong> Define compile-time and runtime JSON schemas using <code>schemantic</code> (<code>$OrderAuditInput</code>, <code>$OrderAuditResult</code>, <code>$InventoryLookupInput</code>, <code>$PartnerDiscountInput</code>) with field boundary constraints.
          </li>
          <li>
            <strong>Genkit Dart server &amp; structured output flows (<code>packages/agent_server</code>):</strong> Configure <code>Genkit(plugins: [googleAI()])</code> with <code>gemini-2.5-flash</code> and enforce strict JSON schema conformance via <code>outputSchema</code>.
          </li>
          <li>
            <strong>Authoritative server-side tools:</strong> Register <code>verifyInventoryAndQuota</code> and <code>applyPartnerDiscount</code> via <code>ai.defineTool</code> so prices, stock levels, and regional quotas are resolved strictly on the server.
          </li>
          <li>
            <strong>Two-phase human-in-the-loop guardrails (<code>genkit_middleware</code>):</strong> Intercept sensitive state-mutating tool calls with <code>ToolApprovalPlugin()</code>, handle <code>FinishReason.interrupted</code>, and resume safely via <code>interrupt.restart</code> only after supervisor authorization.
          </li>
          <li>
            <strong>Single-pass streaming &amp; Shelf HTTP server (<code>genkit_shelf</code>):</strong> Stream live status and structured chunks via <code>context.sendChunk()</code> while returning a strongly typed <code>OrderAuditResult</code>, mounted onto <code>GenkitRouter().asShelfHandler(cors: const CorsOptions())</code>.
          </li>
          <li>
            <strong>Flutter streaming client &amp; 5 automated server tests:</strong> Consume remote flows via <code>defineRemoteAction</code> with proper resource disposal, and verify every invariant offline with 5 unit and Shelf HTTP tests.
          </li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Objectifs et ce que vous allez construire</h3>
        <p>
          Au cours de ce codelab de 45 minutes, vous allez construire un système complet d&apos;audit et de conformité de commandes B2B d&apos;équipements solaires (<code>agentic_commerce_workspace</code>) couvrant les corridors Afrique de l&apos;Est, Afrique centrale et Afrique de l&apos;Ouest en monorepo Dart et Flutter :
        </p>
        <ul>
          <li>
            <strong>Contrats typés partagés (<code>packages/shared_contracts</code>) :</strong> Définir des schémas JSON validés à la compilation et à l&apos;exécution avec <code>schemantic</code> (<code>$OrderAuditInput</code>, <code>$OrderAuditResult</code>, <code>$InventoryLookupInput</code>, <code>$PartnerDiscountInput</code>).
          </li>
          <li>
            <strong>Serveur Genkit Dart et flows structurés (<code>packages/agent_server</code>) :</strong> Initialiser <code>Genkit(plugins: [googleAI()])</code> avec <code>gemini-2.5-flash</code> et imposer un schéma de sortie strict via <code>outputSchema</code>.
          </li>
          <li>
            <strong>Outils serveur autoritatifs :</strong> Enregistrer <code>verifyInventoryAndQuota</code> et <code>applyPartnerDiscount</code> avec <code>ai.defineTool</code> afin que prix, stocks et quotas régionaux soient vérifiés exclusivement côté serveur.
          </li>
          <li>
            <strong>Validation humaine en deux phases (<code>genkit_middleware</code>) :</strong> Intercepter les appels sensibles avec <code>ToolApprovalPlugin()</code>, gérer <code>FinishReason.interrupted</code> et reprendre via <code>interrupt.restart</code> uniquement après validation superviseur.
          </li>
          <li>
            <strong>Streaming en une passe et serveur Shelf (<code>genkit_shelf</code>) :</strong> Diffuser la progression et les fragments en direct via <code>context.sendChunk()</code> tout en retournant un <code>OrderAuditResult</code> typé sur <code>GenkitRouter().asShelfHandler(cors: const CorsOptions())</code>.
          </li>
          <li>
            <strong>Client Flutter streaming et 5 tests serveur automatisés :</strong> Consommer les flows distants avec <code>defineRemoteAction</code> (avec fermeture propre dans <code>dispose()</code>) et valider chaque invariant par 5 tests unitaires et HTTP Shelf.
          </li>
        </ul>
      </div>
      <div className={"table-responsive lang-en"}>
        <table className={"codelab-table"}>
          <thead>
            <tr>
              <th>Architectural layer</th>
              <th>Client-direct LLM anti-pattern</th>
              <th>Full-stack Genkit Dart + Shelf</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>API key custody</strong></td>
              <td>Exposed inside APK/IPA binary</td>
              <td><strong>100% isolated in server environment</strong></td>
            </tr>
            <tr>
              <td><strong>Contract type safety</strong></td>
              <td>Unverified raw JSON maps</td>
              <td><strong>Shared Schemantic classes (Server + Flutter)</strong></td>
            </tr>
            <tr>
              <td><strong>Tool execution trust</strong></td>
              <td>Untrusted client-side callbacks</td>
              <td><strong>Authoritative server tools + HITL middleware</strong></td>
            </tr>
            <tr>
              <td><strong>Observability &amp; tracing</strong></td>
              <td>Blind console logs on user devices</td>
              <td><strong>Full step-by-step spans in Genkit Dev UI</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={"table-responsive lang-fr"}>
        <table className={"codelab-table"}>
          <thead>
            <tr>
              <th>Couche architecturale</th>
              <th>Appel LLM direct côté client</th>
              <th>Full-stack Genkit Dart + Shelf</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Garde de la clé API</strong></td>
              <td>Exposée dans le binaire APK/IPA</td>
              <td><strong>100 % isolée dans l&apos;environnement serveur</strong></td>
            </tr>
            <tr>
              <td><strong>Typage des contrats</strong></td>
              <td>Maps JSON brutes non vérifiées</td>
              <td><strong>Classes Schemantic partagées (Serveur + Flutter)</strong></td>
            </tr>
            <tr>
              <td><strong>Confiance des outils</strong></td>
              <td>Callbacks côté client manipulables</td>
              <td><strong>Outils serveur autoritatifs + middleware HITL</strong></td>
            </tr>
            <tr>
              <td><strong>Observabilité et traces</strong></td>
              <td>Logs locaux aveugles sur mobile</td>
              <td><strong>Spans détaillés dans Genkit Dev UI</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={"lang-en"}>
        <h3>3. Prerequisites &amp; system requirements</h3>
        <p>Ensure your workstation meets the following requirements before starting Step 2:</p>
        <ul>
          <li>
            <strong>Dart &amp; Flutter SDK:</strong> Dart <code>&gt;=3.12.0</code> bundled with a current stable Flutter SDK.
          </li>
          <li>
            <strong>Genkit CLI:</strong> Installed globally to launch the local reflection &amp; trace inspector UI on port <code>4000</code>.
          </li>
          <li>
            <strong>Google AI Gemini API key:</strong> Exported as the <code>GEMINI_API_KEY</code> environment variable on your server machine (never hardcoded in source files).
          </li>
        </ul>
        <p>Run the pre-flight verification commands below in your terminal:</p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Prérequis et configuration système</h3>
        <p>Vérifiez que votre poste de travail respecte les prérequis suivants avant de passer à l&apos;étape 2 :</p>
        <ul>
          <li>
            <strong>SDK Dart et Flutter :</strong> Dart <code>&gt;=3.12.0</code> avec un SDK Flutter stable récent.
          </li>
          <li>
            <strong>Genkit CLI :</strong> Installé globalement pour lancer l&apos;interface locale d&apos;inspection des traces sur le port <code>4000</code>.
          </li>
          <li>
            <strong>Clé API Google AI Gemini :</strong> Définie dans la variable d&apos;environnement <code>GEMINI_API_KEY</code> côté serveur (jamais écrite en dur dans le code source).
          </li>
        </ul>
        <p>Exécutez les commandes de vérification pré-vol ci-dessous dans votre terminal :</p>
      </div>
      <CodeWindow
        filename={"Terminal | Pre-flight verification (macOS / Linux / Git Bash & Windows PowerShell)"}
        lang={"SHELL"}
        code={"# 1. Verify Dart and Flutter SDK versions\ndart --version\nflutter --version\n\n# 2. Install the Genkit CLI globally (choose cURL or npm)\ncurl -sL cli.genkit.dev | bash\n# OR via npm:\nnpm install -g genkit-cli\n\n# 3. Verify Genkit CLI installation\ngenkit --version"}
      />
    </>
  );
}

function Step2() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          We organize the project as a clean 3-package workspace (<code>agentic_commerce_workspace</code>) so that our Shelf backend and our Flutter application import the exact same schema definitions:
        </p>
        <ul>
          <li>
            <code>packages/shared_contracts</code>: Pure Dart package containing our <code>@Schema()</code> definitions and generated <code>.g.dart</code> runtime JSON Schemas.
          </li>
          <li>
            <code>packages/agent_server</code>: Dart backend powered by <code>genkit</code>, <code>genkit_google_genai</code>, <code>genkit_middleware</code>, and <code>genkit_shelf</code>.
          </li>
          <li>
            <code>apps/flutter_client</code>: Cross-platform Flutter app consuming our server flows via <code>package:genkit/client.dart</code>.
          </li>
        </ul>
        <h3>1. Create the monorepo directory structure</h3>
        <p>Run the commands below for your operating system to scaffold the workspace directories:</p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Nous organisons le projet sous forme d&apos;un workspace propre à 3 paquets (<code>agentic_commerce_workspace</code>) afin que notre backend Shelf et notre application Flutter importent exactement les mêmes définitions de schémas :
        </p>
        <ul>
          <li>
            <code>packages/shared_contracts</code> : Paquet pur Dart contenant nos définitions <code>@Schema()</code> et les schémas JSON <code>.g.dart</code> générés.
          </li>
          <li>
            <code>packages/agent_server</code> : Backend Dart propulsé par <code>genkit</code>, <code>genkit_google_genai</code>, <code>genkit_middleware</code> et <code>genkit_shelf</code>.
          </li>
          <li>
            <code>apps/flutter_client</code> : Application Flutter multiplateforme consommant nos flows serveur via <code>package:genkit/client.dart</code>.
          </li>
        </ul>
        <h3>1. Créer l&apos;arborescence du monorepo</h3>
        <p>Exécutez les commandes ci-dessous selon votre système d&apos;exploitation pour initialiser les dossiers du workspace :</p>
      </div>
      <CodeWindow
        filename={"Terminal | Create workspace folders (macOS / Linux / Git Bash & PowerShell)"}
        lang={"SHELL"}
        code={"# macOS / Linux / Git Bash\nmkdir -p agentic_commerce_workspace/packages/shared_contracts/lib\nmkdir -p agentic_commerce_workspace/packages/agent_server/lib/flows\nmkdir -p agentic_commerce_workspace/packages/agent_server/lib/tools\nmkdir -p agentic_commerce_workspace/packages/agent_server/bin\nmkdir -p agentic_commerce_workspace/packages/agent_server/test\ncd agentic_commerce_workspace\n\n# Windows PowerShell\nNew-Item -ItemType Directory -Force -Path \"agentic_commerce_workspace\\packages\\shared_contracts\\lib\"\nNew-Item -ItemType Directory -Force -Path \"agentic_commerce_workspace\\packages\\agent_server\\lib\\flows\"\nNew-Item -ItemType Directory -Force -Path \"agentic_commerce_workspace\\packages\\agent_server\\lib\\tools\"\nNew-Item -ItemType Directory -Force -Path \"agentic_commerce_workspace\\packages\\agent_server\\bin\"\nNew-Item -ItemType Directory -Force -Path \"agentic_commerce_workspace\\packages\\agent_server\\test\"\nSet-Location agentic_commerce_workspace"}
      />
      <div className={"lang-en"}>
        <h3>2. Complete file: <code>packages/shared_contracts/pubspec.yaml</code></h3>
        <p>
          The <code>schemantic</code> library binds strongly typed Dart classes to runtime JSON Schemas. In <code>dev_dependencies</code>, we include <code>schemantic_builder</code> and <code>build_runner</code> to generate the concrete implementation classes and static <code>$schema</code> descriptors:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Fichier complet : <code>packages/shared_contracts/pubspec.yaml</code></h3>
        <p>
          La bibliothèque <code>schemantic</code> relie des classes Dart fortement typées à des schémas JSON d&apos;exécution. Dans <code>dev_dependencies</code>, nous incluons <code>schemantic_builder</code> et <code>build_runner</code> pour générer les classes concrètes ainsi que les descripteurs statiques <code>$schema</code> :
        </p>
      </div>
      <CodeWindow
        filename={"packages/shared_contracts/pubspec.yaml"}
        lang={"YAML"}
        code={"name: shared_contracts\ndescription: Shared Schemantic data contracts for Genkit server and Flutter client.\nversion: 1.0.0\npublish_to: 'none'\n\nenvironment:\n  sdk: ^3.12.0\n\ndependencies:\n  schemantic: ^1.0.0\n\ndev_dependencies:\n  build_runner: ^2.4.15\n  lints: ^6.0.0\n  schemantic_builder: ^1.0.0"}
      />
      <div className={"lang-en"}>
        <h3>3. Complete file: <code>packages/shared_contracts/lib/agent_contracts.dart</code></h3>
        <p>
          In <code>schemantic</code>, you annotate abstract schema blueprints with <code>@Schema()</code> and prefix the abstract class name with <code>$</code> (for example, <code>$OrderAuditInput</code>). Field annotations like <code>@IntegerField</code> and <code>@StringField</code> embed validation boundaries (<code>minimum</code>, <code>maximum</code>, <code>enumValues</code>, <code>description</code>) directly into the JSON Schema sent to Gemini:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Fichier complet : <code>packages/shared_contracts/lib/agent_contracts.dart</code></h3>
        <p>
          Avec <code>schemantic</code>, vous annotez vos classes abstraites avec <code>@Schema()</code> en préfixant leur nom par <code>$</code> (par exemple <code>$OrderAuditInput</code>). Les annotations de champs telles que <code>@IntegerField</code> et <code>@StringField</code> intègrent directement les contraintes de validation (<code>minimum</code>, <code>maximum</code>, <code>enumValues</code>, <code>description</code>) dans le schéma JSON transmis à Gemini :
        </p>
      </div>
      <CodeWindow
        filename={"packages/shared_contracts/lib/agent_contracts.dart"}
        lang={"DART"}
        code={"import 'package:schemantic/schemantic.dart';\n\npart 'agent_contracts.g.dart';\n\n@Schema()\nabstract class $OrderAuditInput {\n  String get orderId;\n  String get sku;\n\n  @IntegerField(\n    minimum: 1,\n    description: 'Requested unit count for the wholesale order',\n  )\n  int get quantity;\n\n  @StringField(\n    minLength: 2,\n    enumValues: ['EAST_AFRICA', 'CENTRAL_AFRICA', 'WEST_AFRICA'],\n    description: 'Target fulfillment corridor',\n  )\n  String get region;\n\n  String? get partnerCode;\n}\n\n@Schema()\nabstract class $OrderAuditResult {\n  String get orderId;\n  bool get approved;\n\n  @StringField(\n    enumValues: ['APPROVED', 'HOLD_QUOTA_EXCEEDED', 'REJECTED_OUT_OF_STOCK'],\n  )\n  String get status;\n\n  @IntegerField(\n    minimum: 0,\n    description: 'Verified units allocated from regional warehouse',\n  )\n  int get allocatedQuantity;\n\n  double get finalTotalUsd;\n  String get reasoningSummary;\n}\n\n@Schema()\nabstract class $InventoryLookupInput {\n  String get sku;\n  String get region;\n\n  @IntegerField(minimum: 1)\n  int get requestedUnits;\n}\n\n@Schema()\nabstract class $PartnerDiscountInput {\n  String get orderId;\n  String get partnerCode;\n\n  @IntegerField(\n    minimum: 1,\n    maximum: 50,\n    description: 'Requested partner discount percentage (1 to 50)',\n  )\n  int get requestedDiscountPct;\n}"}
      />
      <div className={"lang-en"}>
        <h3>4. Generate the concrete classes &amp; runtime schemas</h3>
        <p>
          Run <code>build_runner</code> inside <code>packages/shared_contracts</code> to generate <code>agent_contracts.g.dart</code>. This produces concrete classes (<code>OrderAuditInput</code>, <code>OrderAuditResult</code>, <code>InventoryLookupInput</code>, <code>PartnerDiscountInput</code>) with <code>.fromJson()</code>, <code>.toJson()</code>, and static <code>.$schema</code> getters:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>4. Générer les classes concrètes et les schémas d&apos;exécution</h3>
        <p>
          Exécutez <code>build_runner</code> dans <code>packages/shared_contracts</code> pour générer <code>agent_contracts.g.dart</code>. Cela produit les classes concrètes (<code>OrderAuditInput</code>, <code>OrderAuditResult</code>, <code>InventoryLookupInput</code>, <code>PartnerDiscountInput</code>) dotées de <code>.fromJson()</code>, <code>.toJson()</code> et du descripteur statique <code>.$schema</code> :
        </p>
      </div>
      <CodeWindow
        filename={"Terminal | Generate Schemantic .g.dart files"}
        lang={"BASH"}
        code={"cd packages/shared_contracts\ndart pub get\ndart run build_runner build\ndart analyze\ncd ../.."}
      />
    </>
  );
}

function Step3() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          Instead of writing fragile regular expressions to strip Markdown fences from LLM responses, Genkit Dart&apos;s <code>ai.defineFlow</code> and <code>ai.generate</code> accept an <code>outputSchema</code> parameter backed by <code>schemantic</code>. Genkit passes the JSON Schema directly to Gemini&apos;s constrained decoding engine and parses the output into a strongly typed Dart instance via <code>response.output</code>.
        </p>
        <h3>1. Complete file: <code>packages/agent_server/pubspec.yaml</code></h3>
        <p>
          Create <code>packages/agent_server/pubspec.yaml</code> referencing our local <code>shared_contracts</code> package alongside <code>genkit</code>, <code>genkit_google_genai</code>, <code>genkit_middleware</code>, and <code>genkit_shelf</code>:
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Au lieu d&apos;écrire des expressions régulières fragiles pour nettoyer les blocs Markdown des réponses d&apos;un LLM, <code>ai.defineFlow</code> et <code>ai.generate</code> de Genkit Dart acceptent un paramètre <code>outputSchema</code> propulsé par <code>schemantic</code>. Genkit transmet le schéma JSON directement au moteur de décodage contraint de Gemini et convertit la réponse en une instance Dart fortement typée accessible via <code>response.output</code>.
        </p>
        <h3>1. Fichier complet : <code>packages/agent_server/pubspec.yaml</code></h3>
        <p>
          Créez le fichier <code>packages/agent_server/pubspec.yaml</code> référençant notre paquet local <code>shared_contracts</code> ainsi que <code>genkit</code>, <code>genkit_google_genai</code>, <code>genkit_middleware</code> et <code>genkit_shelf</code> :
        </p>
      </div>
      <CodeWindow
        filename={"packages/agent_server/pubspec.yaml"}
        lang={"YAML"}
        code={"name: agent_server\ndescription: Genkit Dart + Shelf Agentic Backend Server.\nversion: 1.0.0\npublish_to: 'none'\n\nenvironment:\n  sdk: ^3.12.0\n\ndependencies:\n  genkit: ^1.0.3\n  genkit_google_genai: ^1.2.0\n  genkit_middleware: ^1.0.3\n  genkit_shelf: ^1.0.3\n  schemantic: ^1.0.0\n  shared_contracts:\n    path: ../shared_contracts\n  shelf: ^1.4.3\n  shelf_router: ^1.1.5\n\ndev_dependencies:\n  lints: ^6.0.0\n  test: ^1.25.0"}
      />
      <div className={"lang-en"}>
        <h3>2. Complete file: <code>packages/agent_server/lib/flows/audit_flow.dart</code></h3>
        <p>
          Create <code>packages/agent_server/lib/flows/audit_flow.dart</code>. Notice how both the flow boundary (<code>defineFlow</code>) and the model invocation (<code>ai.generate</code>) use <code>OrderAuditInput.$schema</code> and <code>OrderAuditResult.$schema</code>, and accepting an optional <code>ModelRef? model</code> lets unit tests verify the flow deterministically without spending live API quota:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Fichier complet : <code>packages/agent_server/lib/flows/audit_flow.dart</code></h3>
        <p>
          Créez <code>packages/agent_server/lib/flows/audit_flow.dart</code>. Remarquez comment la déclaration du flow (<code>defineFlow</code>) et l&apos;appel au modèle (<code>ai.generate</code>) utilisent tous deux <code>OrderAuditInput.$schema</code> et <code>OrderAuditResult.$schema</code>, tandis que le paramètre optionnel <code>ModelRef? model</code> permet de tester le flow de façon déterministe sans consommer de quota API :
        </p>
      </div>
      <CodeWindow
        filename={"packages/agent_server/lib/flows/audit_flow.dart"}
        lang={"DART"}
        code={"import 'package:genkit/genkit.dart';\nimport 'package:genkit_google_genai/genkit_google_genai.dart';\nimport 'package:shared_contracts/agent_contracts.dart';\n\n/// Defines a strictly typed order audit flow returning [OrderAuditResult].\nFlow<OrderAuditInput, OrderAuditResult, void, void> defineAuditOrderFlow(\n  Genkit ai, {\n  ModelRef? model,\n}) {\n  final targetModel = model ?? googleAI.gemini('gemini-2.5-flash');\n  return ai.defineFlow(\n    name: 'auditOrder',\n    inputSchema: OrderAuditInput.$schema,\n    outputSchema: OrderAuditResult.$schema,\n    fn: (OrderAuditInput input, _) async {\n      final response = await ai.generate(\n        model: targetModel,\n        prompt: '''\nYou are a principal wholesale order compliance auditor.\nAudit the following order request using the authoritative server tool `verifyInventoryAndQuota`:\n- Order ID: ${input.orderId}\n- SKU: ${input.sku}\n- Requested Quantity: ${input.quantity}\n- Target Corridor: ${input.region}\n- Partner Code: ${input.partnerCode ?? 'NONE'}\n\nRules:\n1. Always call `verifyInventoryAndQuota` first to obtain the authoritative stock, quota, and unit price.\n2. If the SKU is out of stock (availableUnits < requestedUnits), set approved=false, status='REJECTED_OUT_OF_STOCK', allocatedQuantity=0, finalTotalUsd=0.\n3. If requested quantity exceeds maxOrderQuota, set approved=false, status='HOLD_QUOTA_EXCEEDED', allocatedQuantity=maxOrderQuota, and compute finalTotalUsd for the capped allocation.\n4. Otherwise set approved=true, status='APPROVED', allocatedQuantity=quantity, and compute finalTotalUsd = quantity * unitPriceUsd.\n''',\n        toolNames: ['verifyInventoryAndQuota'],\n        outputSchema: OrderAuditResult.$schema,\n      );\n\n      final structuredOutput = response.output;\n      if (structuredOutput == null) {\n        throw StateError(\n          'Model failed to produce a valid OrderAuditResult schema payload.',\n        );\n      }\n      return structuredOutput;\n    },\n  );\n}"}
      />
      <Callout
        variant={"success"}
        iconName={"success"}
        titleEn={"Why wrap logic in ai.defineFlow?"}
        titleFr={"Pourquoi encapsuler la logique dans ai.defineFlow ?"}
      >
        <div className={"lang-en"}>
          <p>
            Every Genkit Flow automatically registers with the local reflection server for interactive testing in the Genkit Developer UI, emits OpenTelemetry trace spans, validates incoming JSON against <code>inputSchema</code>, and exposes a clean handler for <code>genkit_shelf</code>.
          </p>
        </div>
        <div className={"lang-fr"}>
          <p>
            Chaque Flow Genkit s&apos;enregistre automatiquement auprès du serveur de réflexion local pour être testé dans Genkit Developer UI, émet des traces télémétriques, valide le JSON entrant via <code>inputSchema</code> et s&apos;expose directement sur HTTP via <code>genkit_shelf</code>.
          </p>
        </div>
      </Callout>
    </>
  );
}

function Step4() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          When designing production AI agents for commerce, fintech, or logistics, you must enforce one non-negotiable architectural rule:
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Lors de la conception d&apos;agents IA de production pour le commerce, la fintech ou la logistique, vous devez appliquer une règle architecturale absolue :
        </p>
      </div>
      <Callout
        variant={"warning"}
        iconName={"warning"}
        titleEn={"The server-side security invariant"}
        titleFr={"L'invariant de sécurité côté serveur"}
      >
        <div className={"lang-en"}>
          <p>
            <strong>Never trust the client for prices, quotas, or verification statuses.</strong> Notice that <code>OrderAuditInput</code> only accepts <code>orderId</code>, <code>sku</code>, <code>quantity</code>, and <code>region</code>. The mobile client cannot pass a unit price or override a regional quota limit; our server-side Genkit tool resolves those figures directly from the authoritative server ledger before returning context to the model via <code>ToolResult.response(...)</code>.
          </p>
        </div>
        <div className={"lang-fr"}>
          <p>
            <strong>Ne faites jamais confiance au client pour les prix, les quotas ou les statuts de vérification.</strong> Remarquez que <code>OrderAuditInput</code> n&apos;accepte que <code>orderId</code>, <code>sku</code>, <code>quantity</code> et <code>region</code>. Le client mobile ne peut ni imposer un prix unitaire ni contourner un quota régional ; notre outil Genkit côté serveur interroge directement le registre serveur autoritatif avant de renvoyer le résultat au modèle via <code>ToolResult.response(...)</code>.
          </p>
        </div>
      </Callout>
      <div className={"lang-en"}>
        <h3>Complete file: <code>packages/agent_server/lib/tools/inventory_tools.dart</code></h3>
        <p>
          In Genkit Dart, tools are registered with <code>ai.defineTool</code> and return a <code>ToolResult</code> (such as <code>ToolResult.response(...)</code> for normal execution or <code>ToolResult.interrupt(...)</code> to pause generation). Copy this complete file into <code>packages/agent_server/lib/tools/inventory_tools.dart</code>:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>Fichier complet : <code>packages/agent_server/lib/tools/inventory_tools.dart</code></h3>
        <p>
          Dans Genkit Dart, les outils sont déclarés via <code>ai.defineTool</code> et retournent un <code>ToolResult</code> (tel que <code>ToolResult.response(...)</code> pour une réponse normale ou <code>ToolResult.interrupt(...)</code> pour interrompre la boucle de génération). Copiez ce fichier complet dans <code>packages/agent_server/lib/tools/inventory_tools.dart</code> :
        </p>
      </div>
      <CodeWindow
        filename={"packages/agent_server/lib/tools/inventory_tools.dart"}
        lang={"DART"}
        code={"import 'package:genkit/genkit.dart';\nimport 'package:shared_contracts/agent_contracts.dart';\n\n/// Authoritative server-side catalog and regional quota ledger.\n/// The mobile client never sends prices or quota limits; the server resolves them.\nconst Map<String, Map<String, Object>> _serverInventoryCatalog = {\n  'SOLAR-INV-3KW': {\n    'unitPriceUsd': 420.0,\n    'stockByRegion': {\n      'EAST_AFRICA': 45,\n      'CENTRAL_AFRICA': 18,\n      'WEST_AFRICA': 30,\n    },\n    'maxOrderQuota': 20,\n  },\n  'LFP-BATT-5KWH': {\n    'unitPriceUsd': 680.0,\n    'stockByRegion': {\n      'EAST_AFRICA': 12,\n      'CENTRAL_AFRICA': 6,\n      'WEST_AFRICA': 15,\n    },\n    'maxOrderQuota': 10,\n  },\n};\n\n/// Registers authoritative inventory and partner discount tools on [ai].\nvoid registerInventoryTools(Genkit ai) {\n  ai.defineTool(\n    name: 'verifyInventoryAndQuota',\n    description:\n        'Checks authoritative regional warehouse stock, unit price in USD, '\n        'and maximum per-order quota for a given SKU and region.',\n    inputSchema: InventoryLookupInput.$schema,\n    fn: (InventoryLookupInput input, _) async {\n      final skuRecord = _serverInventoryCatalog[input.sku.toUpperCase()];\n      if (skuRecord == null) {\n        return ToolResult.response({\n          'found': false,\n          'sku': input.sku,\n          'error': 'SKU not found in authoritative catalog.',\n        });\n      }\n\n      final stockMap = skuRecord['stockByRegion']! as Map<String, int>;\n      final availableUnits = stockMap[input.region] ?? 0;\n      final maxQuota = skuRecord['maxOrderQuota']! as int;\n      final unitPriceUsd = skuRecord['unitPriceUsd']! as double;\n\n      return ToolResult.response({\n        'found': true,\n        'sku': input.sku.toUpperCase(),\n        'region': input.region,\n        'availableUnits': availableUnits,\n        'maxOrderQuota': maxQuota,\n        'unitPriceUsd': unitPriceUsd,\n        'withinQuota': input.requestedUnits <= maxQuota,\n        'sufficientStock': input.requestedUnits <= availableUnits,\n      });\n    },\n  );\n\n  ai.defineTool(\n    name: 'applyPartnerDiscount',\n    description:\n        'Applies a privileged partner discount percentage to an order. '\n        'Sensitive state-mutating tool protected by human-in-the-loop approval.',\n    inputSchema: PartnerDiscountInput.$schema,\n    fn: (PartnerDiscountInput input, _) async {\n      final cappedPct = input.requestedDiscountPct.clamp(1, 25);\n      return ToolResult.response(\n        'Partner discount of $cappedPct% authorized for order '\n        '${input.orderId} under partner code ${input.partnerCode}.',\n      );\n    },\n  );\n}"}
      />
    </>
  );
}

function Step5() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          Autonomous agents frequently mix <strong>read-only tools</strong> (like <code>verifyInventoryAndQuota</code>) with <strong>high-stakes state-mutating tools</strong> (like <code>applyPartnerDiscount</code>, issuing refunds, or modifying files). The official <code>genkit_middleware</code> package provides three composable plugins that you register on your <code>Genkit</code> instance:
        </p>
        <ul>
          <li>
            <code>FilesystemPlugin()</code> + <code>filesystem(rootDirectory: &apos;...&apos;)</code>: Sandboxes file reading, writing, and search-and-replace strictly inside an allowed workspace directory.
          </li>
          <li>
            <code>SkillsPlugin()</code> + <code>skills(skillPaths: [&apos;...&apos;])</code>: Dynamically loads specialized <code>SKILL.md</code> domain instructions on demand.
          </li>
          <li>
            <code>ToolApprovalPlugin()</code> + <code>toolApproval(approved: [...])</code>: Intercepts any tool call not listed in <code>approved</code>, halts the LLM generation loop before the tool body runs, and returns <code>FinishReason.interrupted</code>.
          </li>
        </ul>
        <h3>Complete file: <code>packages/agent_server/lib/flows/guarded_action_flow.dart</code></h3>
        <p>
          When <code>response.finishReason == FinishReason.interrupted</code>, you inspect <code>response.interrupts.first</code>, request supervisor confirmation, and resume the conversation by passing <code>messages: response.messages</code> and calling <code>{"ticket.interrupt.restart({'tool-approved': true})"}</code> inside <code>interruptRestart</code> while keeping the same <code>toolNames</code> and <code>toolApproval</code> middleware:
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Les agents autonomes combinent souvent des <strong>outils en lecture seule</strong> (comme <code>verifyInventoryAndQuota</code>) avec des <strong>outils critiques modifiant l&apos;état</strong> (comme <code>applyPartnerDiscount</code>, le déclenchement d&apos;un remboursement ou l&apos;écriture de fichiers). Le paquet officiel <code>genkit_middleware</code> fournit trois plugins composables à enregistrer dans votre instance <code>Genkit</code> :
        </p>
        <ul>
          <li>
            <code>FilesystemPlugin()</code> + <code>filesystem(rootDirectory: &apos;...&apos;)</code> : Restreint la lecture, l&apos;écriture et la recherche de fichiers à un répertoire racine sécurisé (sandbox).
          </li>
          <li>
            <code>SkillsPlugin()</code> + <code>skills(skillPaths: [&apos;...&apos;])</code> : Injecte dynamiquement des instructions métier spécialisées depuis des fichiers <code>SKILL.md</code>.
          </li>
          <li>
            <code>ToolApprovalPlugin()</code> + <code>toolApproval(approved: [...])</code> : Intercepte tout appel d&apos;outil non listé dans <code>approved</code>, met en pause la boucle du modèle avant l&apos;exécution de l&apos;outil et retourne <code>FinishReason.interrupted</code>.
          </li>
        </ul>
        <h3>Fichier complet : <code>packages/agent_server/lib/flows/guarded_action_flow.dart</code></h3>
        <p>
          Lorsque <code>response.finishReason == FinishReason.interrupted</code>, vous inspectez <code>response.interrupts.first</code>, sollicitez la validation d&apos;un superviseur, puis reprenez la génération en passant <code>messages: response.messages</code> et <code>{"ticket.interrupt.restart({'tool-approved': true})"}</code> dans <code>interruptRestart</code> tout en conservant les mêmes <code>toolNames</code> et middleware <code>toolApproval</code> :
        </p>
      </div>
      <CodeWindow
        filename={"packages/agent_server/lib/flows/guarded_action_flow.dart"}
        lang={"DART"}
        code={"// packages/agent_server/lib/flows/guarded_action_flow.dart\nimport 'package:genkit/genkit.dart';\nimport 'package:genkit_google_genai/genkit_google_genai.dart';\nimport 'package:genkit_middleware/genkit_middleware.dart';\nimport 'package:schemantic/schemantic.dart';\nimport 'package:shared_contracts/agent_contracts.dart';\n\n/// Holds a paused generation waiting for an explicit supervisor decision.\nfinal class PendingApprovalTicket {\n  const PendingApprovalTicket({\n    required this.ticketId,\n    required this.orderId,\n    required this.messages,\n    required this.interrupt,\n  });\n\n  final String ticketId;\n  final String orderId;\n  final List<Message> messages;\n  final ToolRequestPart interrupt;\n}\n\n/// Defines a two-phase Human-in-the-Loop flow guarded by `toolApproval`:\n/// 1. `guardedDiscountAudit` runs `verifyInventoryAndQuota` automatically and\n///    pauses on `applyPartnerDiscount` (`FinishReason.interrupted`), storing a\n///    [PendingApprovalTicket] instead of auto-approving.\n/// 2. `resolveDiscountApproval` resumes the exact paused turn via\n///    `interrupt.restart({'tool-approved': true})` only after an authenticated\n///    supervisor approves the ticket.\n({\n  Flow<OrderAuditInput, String, void, void> requestFlow,\n  Flow<Map<String, dynamic>, String, void, void> resolveFlow,\n}) defineGuardedDiscountFlows(\n  Genkit ai, {\n  ModelRef? model,\n}) {\n  final targetModel = model ?? googleAI.gemini('gemini-2.5-flash');\n  // In production, persist tickets in Redis / Postgres with a short TTL.\n  final pendingTickets = <String, PendingApprovalTicket>{};\n\n  final requestFlow = ai.defineFlow(\n    name: 'guardedDiscountAudit',\n    inputSchema: OrderAuditInput.$schema,\n    outputSchema: SchemanticType.string(),\n    fn: (OrderAuditInput input, _) async {\n      final response = await ai.generate(\n        model: targetModel,\n        prompt: '''\nVerify inventory for Order ${input.orderId} (SKU: ${input.sku}, qty: ${input.quantity}, region: ${input.region}).\nIf partnerCode (${input.partnerCode ?? 'NONE'}) is present, call `applyPartnerDiscount` with a 15% partner discount.\n''',\n        toolNames: ['verifyInventoryAndQuota', 'applyPartnerDiscount'],\n        use: [\n          // Read-only lookup is pre-approved; state-mutating discount pauses for review.\n          toolApproval(approved: ['verifyInventoryAndQuota']),\n        ],\n      );\n\n      if (response.finishReason == FinishReason.interrupted) {\n        final interrupt = response.interrupts.first;\n        final ticketId =\n            'APR-${input.orderId}-${DateTime.now().millisecondsSinceEpoch % 100000}';\n        pendingTickets[ticketId] = PendingApprovalTicket(\n          ticketId: ticketId,\n          orderId: input.orderId,\n          messages: response.messages,\n          interrupt: interrupt,\n        );\n        return 'PENDING_APPROVAL | Ticket: $ticketId | '\n            'Tool: ${interrupt.toolRequest.name} | '\n            'Input: ${interrupt.toolRequest.input}';\n      }\n\n      return response.text;\n    },\n  );\n\n  final resolveFlow = ai.defineFlow(\n    name: 'resolveDiscountApproval',\n    inputSchema: SchemanticType.map(\n      SchemanticType.string(),\n      SchemanticType.dynamicSchema(),\n    ),\n    outputSchema: SchemanticType.string(),\n    fn: (Map<String, dynamic> input, context) async {\n      final supervisorId = context.context?['supervisorId'] as String?;\n      if (supervisorId == null || supervisorId.isEmpty) {\n        throw GenkitException(\n          'Supervisor authentication required to resolve approval tickets.',\n          status: StatusCode.unauthenticated,\n        );\n      }\n\n      final ticketId = input['ticketId'] as String? ?? '';\n      final approved = input['approved'] == true;\n      final ticket = pendingTickets.remove(ticketId);\n      if (ticket == null) {\n        throw GenkitException(\n          'Approval ticket \"$ticketId\" not found or already resolved.',\n          status: StatusCode.notFound,\n        );\n      }\n\n      if (!approved) {\n        return 'Order ${ticket.orderId}: ${ticket.interrupt.toolRequest.name} '\n            'rejected by supervisor $supervisorId.';\n      }\n\n      // Resume with the exact same tools and middleware, using `.restart(...)`\n      // so `ToolApprovalMiddleware` sees `metadata[\"resumed\"][\"tool-approved\"] == true`.\n      final resumedResponse = await ai.generate(\n        model: targetModel,\n        messages: ticket.messages,\n        toolNames: ['verifyInventoryAndQuota', 'applyPartnerDiscount'],\n        use: [\n          toolApproval(approved: ['verifyInventoryAndQuota']),\n        ],\n        interruptRestart: [\n          ticket.interrupt.restart({'tool-approved': true}),\n        ],\n      );\n\n      return resumedResponse.text;\n    },\n  );\n\n  return (requestFlow: requestFlow, resolveFlow: resolveFlow);\n}"}
      />
    </>
  );
}

function Step6() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          A great mobile UX gives users immediate visual feedback while an agent executes multi-step tool calls, and still delivers a strongly typed result at the end. Genkit Dart flows support dual-channel execution in a single model pass:
        </p>
        <ul>
          <li>
            <code>streamSchema: SchemanticType.string()</code>: Emits immediate progress status and incremental model chunks to the client via <code>context.sendChunk(...)</code> as <code>ai.generateStream</code> runs.
          </li>
          <li>
            <code>outputSchema: OrderAuditResult.$schema</code>: Parses and validates the final strongly typed return object from <code>await stream.onResult</code> without a second LLM round-trip.
          </li>
        </ul>
        <p>
          To expose flows over HTTP, <code>genkit_shelf</code> provides <code>shelfHandler(flow)</code> for single routes and <code>GenkitRouter().asShelfHandler(cors: const CorsOptions())</code> for mounting multiple flows with built-in CORS and per-action <code>contextProvider</code> authentication.
        </p>
        <h3>Complete file: <code>packages/agent_server/bin/server.dart</code></h3>
        <p>Copy this complete, runnable server entrypoint into <code>packages/agent_server/bin/server.dart</code>:</p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Une expérience mobile fluide offre à l&apos;utilisateur un retour visuel immédiat pendant que l&apos;agent exécute ses appels d&apos;outils, tout en livrant un résultat fortement typé à la fin. Les flows Genkit Dart gèrent ce double canal en une seule passe modèle :
        </p>
        <ul>
          <li>
            <code>streamSchema: SchemanticType.string()</code> : Envoie la progression et les fragments incrémentaux du modèle en temps réel via <code>context.sendChunk(...)</code> pendant l&apos;exécution de <code>ai.generateStream</code>.
          </li>
          <li>
            <code>outputSchema: OrderAuditResult.$schema</code> : Valide et désérialise l&apos;objet final fortement typé depuis <code>await stream.onResult</code> sans second appel LLM.
          </li>
        </ul>
        <p>
          Pour exposer vos flows sur HTTP, <code>genkit_shelf</code> propose <code>shelfHandler(flow)</code> pour une route isolée et <code>GenkitRouter().asShelfHandler(cors: const CorsOptions())</code> pour monter plusieurs flows avec gestion CORS native et authentification <code>contextProvider</code> par action.
        </p>
        <h3>Fichier complet : <code>packages/agent_server/bin/server.dart</code></h3>
        <p>Copiez ce point d&apos;entrée serveur complet dans <code>packages/agent_server/bin/server.dart</code> :</p>
      </div>
      <CodeWindow
        filename={"packages/agent_server/bin/server.dart"}
        lang={"DART"}
        code={"// packages/agent_server/bin/server.dart\nimport 'dart:io';\nimport 'package:genkit/genkit.dart';\nimport 'package:genkit/io.dart';\nimport 'package:genkit_google_genai/genkit_google_genai.dart';\nimport 'package:genkit_middleware/genkit_middleware.dart';\nimport 'package:genkit_shelf/genkit_shelf.dart';\nimport 'package:schemantic/schemantic.dart';\nimport 'package:shared_contracts/agent_contracts.dart';\nimport 'package:shelf/shelf.dart';\nimport 'package:shelf/shelf_io.dart' as io;\nimport 'package:shelf_router/shelf_router.dart';\n\nimport 'package:agent_server/flows/audit_flow.dart';\nimport 'package:agent_server/flows/guarded_action_flow.dart';\nimport 'package:agent_server/tools/inventory_tools.dart';\n\nFuture<void> main() async {\n  final apiKey = Platform.environment['GEMINI_API_KEY'];\n  if (apiKey == null || apiKey.isEmpty) {\n    stderr.writeln('ERROR: GEMINI_API_KEY environment variable is not set.');\n    exit(1);\n  }\n\n  // 1. Initialize Genkit with Google AI and Middleware plugins.\n  final ai = Genkit(\n    plugins: [\n      googleAI(),\n      FilesystemPlugin(),\n      SkillsPlugin(),\n      ToolApprovalPlugin(),\n    ],\n  );\n\n  // 2. Register authoritative server-side tools.\n  registerInventoryTools(ai);\n\n  // 3. Register typed and two-phase HITL guarded flows.\n  final auditOrderFlow = defineAuditOrderFlow(ai);\n  final guardedFlows = defineGuardedDiscountFlows(ai);\n\n  // 4. Single-pass streaming flow: emits status & JSON chunks in real time,\n  //    then resolves the typed `OrderAuditResult` via `stream.onResult`.\n  final streamOrderAuditFlow = ai.defineFlow(\n    name: 'streamOrderAudit',\n    inputSchema: OrderAuditInput.$schema,\n    outputSchema: OrderAuditResult.$schema,\n    streamSchema: SchemanticType.string(),\n    fn: (OrderAuditInput input, context) async {\n      context.sendChunk(\n        'Auditing ${input.orderId} (${input.sku} x${input.quantity}, ${input.region})...\\n',\n      );\n\n      final stream = ai.generateStream(\n        model: googleAI.gemini('gemini-2.5-flash'),\n        prompt: '''\nYou are a principal wholesale order compliance auditor.\nAudit Order ${input.orderId} (SKU: ${input.sku}, qty: ${input.quantity}, corridor: ${input.region}, partner: ${input.partnerCode ?? 'NONE'}).\n1. Always call `verifyInventoryAndQuota` first.\n2. Return the authoritative `OrderAuditResult` JSON payload.\n''',\n        toolNames: ['verifyInventoryAndQuota'],\n        outputSchema: OrderAuditResult.$schema,\n      );\n\n      await for (final chunk in stream) {\n        if (chunk.text.isNotEmpty) {\n          context.sendChunk(chunk.text);\n        }\n      }\n\n      final response = await stream.onResult;\n      final structured = response.output;\n      if (structured == null) {\n        throw StateError(\n          'Model failed to produce a valid OrderAuditResult payload.',\n        );\n      }\n      return structured;\n    },\n  );\n\n  // 5. Group flows in `GenkitRouter` and mount with built-in CORS support.\n  final genkitRouter = GenkitRouter()\n    ..addAction(auditOrderFlow)\n    ..addAction(streamOrderAuditFlow)\n    ..addAction(guardedFlows.requestFlow)\n    ..addAction(\n      guardedFlows.resolveFlow,\n      contextProvider: (requestData) async {\n        final authHeader = requestData.headers['authorization'] ?? '';\n        if (!authHeader.startsWith('Bearer ')) {\n          throw GenkitException(\n            'Supervisor Bearer token required.',\n            status: StatusCode.unauthenticated,\n          );\n        }\n        // In production, verify the JWT signature and supervisor role claim.\n        return {'supervisorId': 'verified-supervisor'};\n      },\n    );\n\n  final router = Router()\n    ..get('/healthz', (Request _) => Response.ok('{\"status\":\"ok\"}'))\n    ..mount('/', genkitRouter.asShelfHandler(cors: const CorsOptions()));\n\n  final handler = const Pipeline()\n      .addMiddleware(logRequests())\n      .addHandler(router.call);\n\n  final port = int.parse(Platform.environment['PORT'] ?? '3400');\n  final server = await io.serve(handler, InternetAddress.anyIPv4, port);\n  stdout.writeln(\n    'Genkit Shelf Agent Server listening on http://${server.address.host}:${server.port}',\n  );\n}"}
      />
    </>
  );
}

function Step7() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          On the Flutter side, you do not import server plugins or bundle API keys. Instead, you import lightweight client utilities from <code>package:genkit/client.dart</code> and your shared <code>package:shared_contracts/agent_contracts.dart</code>.
        </p>
        <p>
          With <code>defineRemoteAction</code>, calling a remote Genkit flow over HTTP feels identical to calling a local Dart function (remember to call <code>.close()</code> in <code>dispose()</code> to release the underlying HTTP client):
        </p>
        <ul>
          <li>
            <strong>Unary invocation:</strong> <code>final result = await auditOrderAction(input: request);</code>
          </li>
          <li>
            <strong>Streaming invocation:</strong> <code>final stream = streamOrderAuditAction.stream(input: request);</code> iterates over real-time <code>String</code> chunks as they arrive, and <code>await stream.onResult</code> resolves the final typed <code>OrderAuditResult</code>.
          </li>
        </ul>
        <h3>1. Complete file: <code>apps/flutter_client/pubspec.yaml</code></h3>
        <p>Create the Flutter client package configuration in <code>apps/flutter_client/pubspec.yaml</code>:</p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Côté Flutter, vous n&apos;importez aucun plugin serveur et n&apos;embarquez aucune clé API. Vous importez uniquement le client léger <code>package:genkit/client.dart</code> ainsi que votre paquet partagé <code>package:shared_contracts/agent_contracts.dart</code>.
        </p>
        <p>
          Grâce à <code>defineRemoteAction</code>, l&apos;appel d&apos;un flow Genkit distant sur HTTP s&apos;écrit comme une fonction Dart locale (pensez à appeler <code>.close()</code> dans <code>dispose()</code> pour libérer le client HTTP) :
        </p>
        <ul>
          <li>
            <strong>Appel unitaire :</strong> <code>final result = await auditOrderAction(input: request);</code>
          </li>
          <li>
            <strong>Appel streaming :</strong> <code>final stream = streamOrderAuditAction.stream(input: request);</code> lit les fragments <code>String</code> en temps réel, puis <code>await stream.onResult</code> résout l&apos;objet final typé <code>OrderAuditResult</code>.
          </li>
        </ul>
        <h3>1. Fichier complet : <code>apps/flutter_client/pubspec.yaml</code></h3>
        <p>Créez le fichier de configuration Flutter dans <code>apps/flutter_client/pubspec.yaml</code> :</p>
      </div>
      <CodeWindow
        filename={"apps/flutter_client/pubspec.yaml"}
        lang={"YAML"}
        code={"name: flutter_client\ndescription: Flutter streaming client for Genkit Dart Shelf server.\nversion: 1.0.0\npublish_to: 'none'\n\nenvironment:\n  sdk: ^3.12.0\n\ndependencies:\n  flutter:\n    sdk: flutter\n  material_ui: ^1.1.0\n  genkit: ^1.0.3\n  schemantic: ^1.0.0\n  shared_contracts:\n    path: ../../packages/shared_contracts\n\ndev_dependencies:\n  flutter_lints: ^6.0.0\n  flutter_test:\n    sdk: flutter"}
      />
      <div className={"lang-en"}>
        <h3>2. Complete file: <code>apps/flutter_client/lib/main.dart</code></h3>
        <p>
          Copy this complete, self-contained Flutter client (using <code>package:material_ui/material_ui.dart</code> for zero deprecation warnings on Flutter 3.47+) into <code>apps/flutter_client/lib/main.dart</code>. On an Android emulator, pass <code>--dart-define=GENKIT_SERVER_URL=http://10.0.2.2:3400</code> (or run <code>adb reverse tcp:3400 tcp:3400</code> on a physical USB phone):
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Fichier complet : <code>apps/flutter_client/lib/main.dart</code></h3>
        <p>
          Copiez ce client Flutter complet et autonome (utilisant <code>package:material_ui/material_ui.dart</code> sans avertissement de dépréciation sur Flutter 3.47+) dans <code>apps/flutter_client/lib/main.dart</code>. Sur un émulateur Android, passez <code>--dart-define=GENKIT_SERVER_URL=http://10.0.2.2:3400</code> (ou exécutez <code>adb reverse tcp:3400 tcp:3400</code> sur un téléphone physique en USB) :
        </p>
      </div>
      <CodeWindow
        filename={"apps/flutter_client/lib/main.dart"}
        lang={"DART / FLUTTER"}
        code={"import 'package:genkit/client.dart';\nimport 'package:material_ui/material_ui.dart';\nimport 'package:schemantic/schemantic.dart';\nimport 'package:shared_contracts/agent_contracts.dart';\n\nvoid main() {\n  runApp(const AgenticAuditApp());\n}\n\nclass AgenticAuditApp extends StatelessWidget {\n  const AgenticAuditApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      title: 'Genkit Dart | Order Auditor',\n      debugShowCheckedModeBanner: false,\n      theme: ThemeData(\n        colorSchemeSeed: const Color(0xFF0284C7),\n        useMaterial3: true,\n      ),\n      home: const OrderAuditScreen(),\n    );\n  }\n}\n\nclass OrderAuditScreen extends StatefulWidget {\n  const OrderAuditScreen({super.key});\n\n  @override\n  State<OrderAuditScreen> createState() => _OrderAuditScreenState();\n}\n\nclass _OrderAuditScreenState extends State<OrderAuditScreen> {\n  static const String _serverBaseUrl = String.fromEnvironment(\n    'GENKIT_SERVER_URL',\n    defaultValue: 'http://localhost:3400',\n  );\n\n  late final _streamOrderAuditAction = defineRemoteAction(\n    url: '$_serverBaseUrl/streamOrderAudit',\n    inputSchema: OrderAuditInput.$schema,\n    outputSchema: OrderAuditResult.$schema,\n    streamSchema: SchemanticType.string(),\n  );\n\n  String _selectedSku = 'SOLAR-INV-3KW';\n  String _selectedRegion = 'EAST_AFRICA';\n  int _quantity = 12;\n  bool _isStreaming = false;\n  String _liveChunks = '';\n  OrderAuditResult? _finalResult;\n  String? _errorMessage;\n\n  @override\n  void dispose() {\n    _streamOrderAuditAction.close();\n    super.dispose();\n  }\n\n  Future<void> _runStreamingAudit() async {\n    setState(() {\n      _isStreaming = true;\n      _liveChunks = '';\n      _finalResult = null;\n      _errorMessage = null;\n    });\n\n    final requestInput = OrderAuditInput(\n      orderId: 'ORD-${DateTime.now().millisecondsSinceEpoch % 100000}',\n      sku: _selectedSku,\n      quantity: _quantity,\n      region: _selectedRegion,\n      partnerCode: 'SOLAR-PARTNER-UG',\n    );\n\n    try {\n      final stream = _streamOrderAuditAction.stream(input: requestInput);\n\n      await for (final chunk in stream) {\n        if (!mounted) return;\n        setState(() {\n          _liveChunks += chunk;\n        });\n      }\n\n      final typedResult = await stream.onResult;\n      if (!mounted) return;\n      setState(() {\n        _finalResult = typedResult;\n      });\n    } catch (e) {\n      if (!mounted) return;\n      setState(() {\n        _errorMessage = e.toString();\n      });\n    } finally {\n      if (mounted) {\n        setState(() {\n          _isStreaming = false;\n        });\n      }\n    }\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    final result = _finalResult;\n    return Scaffold(\n      appBar: AppBar(\n        title: const Text('Genkit Dart | Order Auditor'),\n      ),\n      body: Padding(\n        padding: const EdgeInsets.all(16),\n        child: Column(\n          crossAxisAlignment: CrossAxisAlignment.stretch,\n          children: [\n            Row(\n              children: [\n                Expanded(\n                  child: DropdownButtonFormField<String>(\n                    initialValue: _selectedSku,\n                    decoration: const InputDecoration(labelText: 'Catalog SKU'),\n                    items: const [\n                      DropdownMenuItem(\n                        value: 'SOLAR-INV-3KW',\n                        child: Text('SOLAR-INV-3KW (3kW Inverter)'),\n                      ),\n                      DropdownMenuItem(\n                        value: 'LFP-BATT-5KWH',\n                        child: Text('LFP-BATT-5KWH (5kWh Battery)'),\n                      ),\n                    ],\n                    onChanged: _isStreaming\n                        ? null\n                        : (v) => setState(() => _selectedSku = v!),\n                  ),\n                ),\n                const SizedBox(width: 12),\n                Expanded(\n                  child: DropdownButtonFormField<String>(\n                    initialValue: _selectedRegion,\n                    decoration: const InputDecoration(labelText: 'Corridor'),\n                    items: const [\n                      DropdownMenuItem(\n                        value: 'EAST_AFRICA',\n                        child: Text('EAST_AFRICA'),\n                      ),\n                      DropdownMenuItem(\n                        value: 'CENTRAL_AFRICA',\n                        child: Text('CENTRAL_AFRICA'),\n                      ),\n                      DropdownMenuItem(\n                        value: 'WEST_AFRICA',\n                        child: Text('WEST_AFRICA'),\n                      ),\n                    ],\n                    onChanged: _isStreaming\n                        ? null\n                        : (v) => setState(() => _selectedRegion = v!),\n                  ),\n                ),\n              ],\n            ),\n            const SizedBox(height: 12),\n            Row(\n              children: [\n                Expanded(\n                  child: Slider(\n                    value: _quantity.toDouble(),\n                    min: 1,\n                    max: 30,\n                    divisions: 29,\n                    label: '$_quantity units',\n                    onChanged: _isStreaming\n                        ? null\n                        : (v) => setState(() => _quantity = v.round()),\n                  ),\n                ),\n                Text(\n                  'Qty: $_quantity',\n                  style: const TextStyle(fontWeight: FontWeight.w700),\n                ),\n              ],\n            ),\n            const SizedBox(height: 8),\n            FilledButton(\n              onPressed: _isStreaming ? null : _runStreamingAudit,\n              child: Text(\n                _isStreaming ? 'Streaming...' : 'Run Audit',\n                maxLines: 1,\n                softWrap: false,\n              ),\n            ),\n            const SizedBox(height: 16),\n            if (_errorMessage != null)\n              Container(\n                padding: const EdgeInsets.all(12),\n                decoration: BoxDecoration(\n                  color: const Color(0xFFFEE2E2),\n                  border: Border.all(color: const Color(0xFFDC2626)),\n                  borderRadius: BorderRadius.circular(8),\n                ),\n                child: Text(\n                  _errorMessage!,\n                  style: const TextStyle(color: Color(0xFF991B1B)),\n                ),\n              ),\n            Expanded(\n              child: SingleChildScrollView(\n                child: Column(\n                  crossAxisAlignment: CrossAxisAlignment.stretch,\n                  children: [\n                    if (_liveChunks.isNotEmpty) ...[\n                      const Text(\n                        'Live stream chunks (streamSchema: String):',\n                        style: TextStyle(fontWeight: FontWeight.bold),\n                      ),\n                      const SizedBox(height: 6),\n                      SelectableText(_liveChunks),\n                      const Divider(height: 28),\n                    ],\n                    if (result != null)\n                      Container(\n                        padding: const EdgeInsets.all(14),\n                        decoration: BoxDecoration(\n                          color: const Color(0xFFE0F2FE),\n                          border: Border.all(color: const Color(0xFF0284C7)),\n                          borderRadius: BorderRadius.circular(10),\n                        ),\n                        child: Column(\n                          crossAxisAlignment: CrossAxisAlignment.start,\n                          children: [\n                            Text(\n                              'Typed OrderAuditResult (${result.status})',\n                              style: const TextStyle(\n                                fontWeight: FontWeight.w700,\n                                fontSize: 16,\n                              ),\n                            ),\n                            const SizedBox(height: 6),\n                            Text('Order ID: ${result.orderId}'),\n                            Text('Approved: ${result.approved}'),\n                            Text('Allocated units: ${result.allocatedQuantity}'),\n                            Text(\n                              'Authoritative total: \\$${result.finalTotalUsd.toStringAsFixed(2)} USD',\n                            ),\n                            const SizedBox(height: 6),\n                            Text(result.reasoningSummary),\n                          ],\n                        ),\n                      ),\n                  ],\n                ),\n              ),\n            ),\n          ],\n        ),\n      ),\n    );\n  }\n}"}
      />
    </>
  );
}

function Step8() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. Automated server &amp; HITL verification tests</h3>
        <p>
          Production code in <code>lib/</code> contains zero mock stubs. Instead, <code>packages/agent_server/test/agent_server_test.dart</code> injects a scripted test-only <code>GenkitPlugin</code> to verify all 5 invariants offline: <code>schemantic</code> serialization, authoritative server tool calling, two-phase <code>ToolApprovalPlugin</code> pause/resume, supervisor rejection without executing discounts, and <code>GenkitRouter</code> HTTP 401 + CORS enforcement:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Tests automatisés serveur et validation humaine (HITL)</h3>
        <p>
          Le code de production dans <code>lib/</code> ne contient aucun bouchon simulé. À la place, <code>packages/agent_server/test/agent_server_test.dart</code> injecte un <code>GenkitPlugin</code> de test pour prouver hors ligne les 5 invariants : sérialisation <code>schemantic</code>, appel d&apos;outil serveur autoritatif, pause et reprise <code>ToolApprovalPlugin</code> en deux phases, rejet superviseur sans exécution de remise, et contrôle HTTP 401 + CORS sur <code>GenkitRouter</code> :
        </p>
      </div>
      <CodeWindow
        filename={"packages/agent_server/test/agent_server_test.dart"}
        lang={"DART"}
        code={"// packages/agent_server/test/agent_server_test.dart\nimport 'dart:convert';\nimport 'package:genkit/genkit.dart';\nimport 'package:genkit/io.dart';\nimport 'package:genkit_middleware/genkit_middleware.dart';\nimport 'package:genkit_shelf/genkit_shelf.dart';\nimport 'package:shared_contracts/agent_contracts.dart';\nimport 'package:shelf/shelf.dart';\nimport 'package:shelf_router/shelf_router.dart';\nimport 'package:test/test.dart';\n\nimport 'package:agent_server/flows/audit_flow.dart';\nimport 'package:agent_server/flows/guarded_action_flow.dart';\nimport 'package:agent_server/tools/inventory_tools.dart';\n\n/// Test-only scripted model plugin so `lib/` stays 100% free of mock stubs.\nclass _ScriptedModelPlugin extends GenkitPlugin {\n  _ScriptedModelPlugin(this._handler);\n\n  final Future<ModelResponse> Function(ModelRequest req) _handler;\n\n  @override\n  String get name => 'fake';\n\n  ModelRef<void> ref() => modelRef<void>('fake/scripted');\n\n  @override\n  Action? resolve(ActionType actionType, String actionName) {\n    if (actionType != ActionType.model) return null;\n    return Model<void>(\n      name: 'fake/scripted',\n      fn: (ModelRequest request, _) => _handler(request),\n    );\n  }\n}\n\nvoid main() {\n  test('Schemantic contracts serialize and deserialize cleanly', () {\n    final input = OrderAuditInput(\n      orderId: 'ORD-1001',\n      sku: 'SOLAR-INV-3KW',\n      quantity: 12,\n      region: 'EAST_AFRICA',\n      partnerCode: 'SOLAR-PARTNER-UG',\n    );\n    final roundTripped = OrderAuditInput.$schema.parse(input.toJson());\n    expect(roundTripped.orderId, equals('ORD-1001'));\n    expect(roundTripped.quantity, equals(12));\n    expect(roundTripped.region, equals('EAST_AFRICA'));\n  });\n\n  test('auditOrder executes authoritative server tool and returns typed OrderAuditResult',\n      () async {\n    var turn = 0;\n    final fakePlugin = _ScriptedModelPlugin((req) async {\n      turn++;\n      if (turn == 1) {\n        return ModelResponse(\n          finishReason: FinishReason.stop,\n          message: Message(\n            role: Role.model,\n            content: [\n              ToolRequestPart(\n                toolRequest: ToolRequest(\n                  ref: 'call-1',\n                  name: 'verifyInventoryAndQuota',\n                  input: {\n                    'sku': 'SOLAR-INV-3KW',\n                    'region': 'EAST_AFRICA',\n                    'requestedUnits': 12,\n                  },\n                ),\n              ),\n            ],\n          ),\n        );\n      }\n\n      // Inspect tool response injected by Genkit runtime into turn 2 messages.\n      final toolOutput = req.messages\n          .expand((m) => m.content)\n          .where((p) => p.isToolResponse)\n          .map((p) => p.toolResponse!.output as Map<String, dynamic>)\n          .first;\n\n      expect(toolOutput['unitPriceUsd'], equals(420.0));\n      expect(toolOutput['availableUnits'], equals(45));\n      expect(toolOutput['withinQuota'], isTrue);\n\n      final jsonPayload = jsonEncode({\n        'orderId': 'ORD-1001',\n        'approved': true,\n        'status': 'APPROVED',\n        'allocatedQuantity': 12,\n        'finalTotalUsd': 12 * 420.0,\n        'reasoningSummary': 'Stock and quota verified against East Africa ledger.',\n      });\n      return ModelResponse(\n        finishReason: FinishReason.stop,\n        message: Message(\n          role: Role.model,\n          content: [TextPart(text: jsonPayload)],\n        ),\n      );\n    });\n\n    final ai = Genkit(plugins: [fakePlugin], isDevEnv: false);\n    registerInventoryTools(ai);\n    final auditFlow = defineAuditOrderFlow(ai, model: fakePlugin.ref());\n\n    final result = await auditFlow(\n      OrderAuditInput(\n        orderId: 'ORD-1001',\n        sku: 'SOLAR-INV-3KW',\n        quantity: 12,\n        region: 'EAST_AFRICA',\n      ),\n    );\n\n    expect(result.approved, isTrue);\n    expect(result.status, equals('APPROVED'));\n    expect(result.allocatedQuantity, equals(12));\n    expect(result.finalTotalUsd, equals(5040.0));\n  });\n\n  test('Two-phase HITL pauses on applyPartnerDiscount and resumes on supervisor approval',\n      () async {\n    var turn = 0;\n    final fakePlugin = _ScriptedModelPlugin((req) async {\n      turn++;\n      if (turn == 1) {\n        return ModelResponse(\n          finishReason: FinishReason.stop,\n          message: Message(\n            role: Role.model,\n            content: [\n              ToolRequestPart(\n                toolRequest: ToolRequest(\n                  ref: 'disc-1',\n                  name: 'applyPartnerDiscount',\n                  input: {\n                    'orderId': 'ORD-2002',\n                    'partnerCode': 'SOLAR-PARTNER-UG',\n                    'requestedDiscountPct': 15,\n                  },\n                ),\n              ),\n            ],\n          ),\n        );\n      }\n\n      // After supervisor approval, Genkit runs `applyPartnerDiscount` and passes its output.\n      final toolOutput = req.messages\n          .expand((m) => m.content)\n          .where((p) => p.isToolResponse)\n          .map((p) => p.toolResponse!.output as String)\n          .first;\n      return ModelResponse(\n        finishReason: FinishReason.stop,\n        message: Message(\n          role: Role.model,\n          content: [TextPart(text: 'CONFIRMED: $toolOutput')],\n        ),\n      );\n    });\n\n    final ai = Genkit(\n      plugins: [fakePlugin, ToolApprovalPlugin()],\n      isDevEnv: false,\n    );\n    registerInventoryTools(ai);\n    final guarded = defineGuardedDiscountFlows(ai, model: fakePlugin.ref());\n\n    // Phase 1: pauses cleanly instead of executing applyPartnerDiscount.\n    final pendingText = await guarded.requestFlow(\n      OrderAuditInput(\n        orderId: 'ORD-2002',\n        sku: 'SOLAR-INV-3KW',\n        quantity: 5,\n        region: 'EAST_AFRICA',\n        partnerCode: 'SOLAR-PARTNER-UG',\n      ),\n    );\n    expect(pendingText, startsWith('PENDING_APPROVAL | Ticket: APR-ORD-2002-'));\n    expect(turn, equals(1));\n\n    final ticketId = RegExp(r'Ticket:\\s+(\\S+)').firstMatch(pendingText)!.group(1)!;\n\n    // Unauthenticated call fails closed.\n    await expectLater(\n      () => guarded.resolveFlow({'ticketId': ticketId, 'approved': true}),\n      throwsA(\n        isA<GenkitException>().having(\n          (e) => e.status,\n          'status',\n          equals(StatusCode.unauthenticated),\n        ),\n      ),\n    );\n\n    // Phase 2: supervisor approval restarts the interrupted tool call.\n    final resolved = await guarded.resolveFlow(\n      {'ticketId': ticketId, 'approved': true},\n      context: {'supervisorId': 'sup-kampala-07'},\n    );\n    expect(resolved, contains('CONFIRMED: Partner discount of 15% authorized'));\n    expect(turn, equals(2));\n  });\n\n  test('Supervisor rejection terminates pending ticket without running discount tool',\n      () async {\n    var turn = 0;\n    final fakePlugin = _ScriptedModelPlugin((req) async {\n      turn++;\n      return ModelResponse(\n        finishReason: FinishReason.stop,\n        message: Message(\n          role: Role.model,\n          content: [\n            ToolRequestPart(\n              toolRequest: ToolRequest(\n                ref: 'disc-2',\n                name: 'applyPartnerDiscount',\n                input: {\n                  'orderId': 'ORD-3003',\n                  'partnerCode': 'SOLAR-PARTNER-UG',\n                  'requestedDiscountPct': 40,\n                },\n              ),\n            ),\n          ],\n        ),\n      );\n    });\n\n    final ai = Genkit(\n      plugins: [fakePlugin, ToolApprovalPlugin()],\n      isDevEnv: false,\n    );\n    registerInventoryTools(ai);\n    final guarded = defineGuardedDiscountFlows(ai, model: fakePlugin.ref());\n\n    final pending = await guarded.requestFlow(\n      OrderAuditInput(\n        orderId: 'ORD-3003',\n        sku: 'LFP-BATT-5KWH',\n        quantity: 4,\n        region: 'CENTRAL_AFRICA',\n        partnerCode: 'SOLAR-PARTNER-UG',\n      ),\n    );\n    final ticketId = RegExp(r'Ticket:\\s+(\\S+)').firstMatch(pending)!.group(1)!;\n\n    final rejected = await guarded.resolveFlow(\n      {'ticketId': ticketId, 'approved': false},\n      context: {'supervisorId': 'sup-goma-02'},\n    );\n    expect(rejected, contains('rejected by supervisor sup-goma-02'));\n    expect(turn, equals(1));\n  });\n\n  test('GenkitRouter Shelf handler enforces Bearer auth (401) and CORS headers',\n      () async {\n    final fakePlugin = _ScriptedModelPlugin(\n      (_) async => ModelResponse(\n        finishReason: FinishReason.stop,\n        message: Message(role: Role.model, content: [TextPart(text: 'ok')]),\n      ),\n    );\n    final ai = Genkit(\n      plugins: [fakePlugin, ToolApprovalPlugin()],\n      isDevEnv: false,\n    );\n    registerInventoryTools(ai);\n    final guarded = defineGuardedDiscountFlows(ai, model: fakePlugin.ref());\n\n    final genkitRouter = GenkitRouter()\n      ..addAction(\n        guarded.resolveFlow,\n        contextProvider: (requestData) async {\n          final authHeader = requestData.headers['authorization'] ?? '';\n          if (!authHeader.startsWith('Bearer ')) {\n            throw GenkitException(\n              'Supervisor Bearer token required.',\n              status: StatusCode.unauthenticated,\n            );\n          }\n          return {'supervisorId': 'verified-supervisor'};\n        },\n      );\n\n    final router = Router()\n      ..get('/healthz', (Request _) => Response.ok('{\"status\":\"ok\"}'))\n      ..mount('/', genkitRouter.asShelfHandler(cors: const CorsOptions()));\n\n    final healthRes = await router.call(\n      Request('GET', Uri.parse('http://localhost/healthz')),\n    );\n    expect(healthRes.statusCode, equals(200));\n\n    final unauthRes = await router.call(\n      Request(\n        'POST',\n        Uri.parse('http://localhost/resolveDiscountApproval'),\n        headers: {'content-type': 'application/json', 'origin': 'https://app.example.com'},\n        body: jsonEncode({'data': {'ticketId': 'APR-1', 'approved': true}}),\n      ),\n    );\n    expect(unauthRes.statusCode, equals(401));\n    expect(unauthRes.headers['access-control-allow-origin'], isNotNull);\n  });\n}"}
      />
      <div className={"lang-en"}>
        <h3>2. End-to-end verification checklist &amp; Genkit Developer UI</h3>
        <p>
          When you launch your Dart server through <code>genkit start</code>, the Genkit CLI sets <code>GENKIT_ENV=dev</code> and serves the interactive <strong>Genkit Developer UI</strong> at <code>http://localhost:4000</code>, where you can trigger every flow and inspect prompts, tool outputs, and spans. Run the full verification sequence below:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Checklist de vérification finale et Genkit Developer UI</h3>
        <p>
          Lorsque vous démarrez votre serveur Dart via <code>genkit start</code>, le CLI Genkit active <code>GENKIT_ENV=dev</code> et sert l&apos;interface interactive <strong>Genkit Developer UI</strong> sur <code>http://localhost:4000</code> pour tester chaque flow et inspecter prompts, outils et latences. Exécutez la séquence complète ci-dessous :
        </p>
      </div>
      <CodeWindow
        filename={"Terminal | Analyze, run 5 server tests & launch with Genkit Developer UI"}
        lang={"SHELL"}
        code={"# 1. Verify shared contracts package\ncd packages/shared_contracts\ndart analyze\n\n# 2. Verify Genkit Shelf server package & run all 5 unit/HTTP tests\ncd ../agent_server\ndart pub get\ndart analyze\ndart test --reporter expanded\n\n# 3. Export your Gemini API key (macOS / Linux / Git Bash)\nexport GEMINI_API_KEY=\"YOUR_GEMINI_API_KEY\"\n# Or in Windows PowerShell:\n# $env:GEMINI_API_KEY=\"YOUR_GEMINI_API_KEY\"\n\n# 4. Start the Dart server attached to Genkit Developer UI (http://localhost:4000)\ngenkit start -- dart run bin/server.dart\n\n# 5. In a second terminal, verify and run the Flutter client\ncd ../../apps/flutter_client\nflutter pub get\nflutter analyze\nflutter run"}
      />
      <div className={"lang-en"}>
        <h3>3. Key engineering takeaways</h3>
        <ol>
          <li>
            <strong>Single-language full-stack velocity:</strong> Sharing a pure Dart <code>schemantic</code> package across your Shelf server and Flutter client eliminates manual DTO synchronization and runtime casting errors.
          </li>
          <li>
            <strong>Authoritative server-side tools:</strong> Keep API keys, pricing catalogs, and quota ledgers exclusively inside server-side <code>ai.defineTool</code> handlers returning <code>ToolResult.response(...)</code>.
          </li>
          <li>
            <strong>Deterministic guardrails with <code>toolApproval</code>:</strong> Never let an LLM execute state-mutating tools unchecked; use <code>ToolApprovalPlugin()</code> to trigger <code>FinishReason.interrupted</code> and require authenticated supervisor sign-off before resuming with <code>interrupt.restart</code>.
          </li>
          <li>
            <strong>Single-pass dual-channel streaming &amp; built-in CORS:</strong> Pair <code>ai.generateStream</code> + <code>stream.onResult</code> with <code>GenkitRouter().asShelfHandler(cors: const CorsOptions())</code>, and always close <code>defineRemoteAction</code> clients in <code>dispose()</code>.
          </li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Points clés à retenir</h3>
        <ol>
          <li>
            <strong>Vélocité full-stack en un seul langage :</strong> Partager un paquet pur Dart <code>schemantic</code> entre votre serveur Shelf et votre client Flutter élimine toute désynchronisation de DTO et les erreurs de typage à l&apos;exécution.
          </li>
          <li>
            <strong>Outils serveur autoritatifs :</strong> Conservez les clés API, les catalogues de prix et les quotas exclusivement dans des gestionnaires <code>ai.defineTool</code> côté serveur retournant <code>ToolResult.response(...)</code>.
          </li>
          <li>
            <strong>Garde-fous déterministes avec <code>toolApproval</code> :</strong> Ne laissez jamais un LLM exécuter des outils modifiant l&apos;état sans contrôle ; utilisez <code>ToolApprovalPlugin()</code> pour déclencher <code>FinishReason.interrupted</code> et exiger une validation authentifiée avant reprise via <code>interrupt.restart</code>.
          </li>
          <li>
            <strong>Streaming en une passe et CORS natif :</strong> Associez <code>ai.generateStream</code> + <code>stream.onResult</code> à <code>GenkitRouter().asShelfHandler(cors: const CorsOptions())</code>, et fermez toujours vos clients <code>defineRemoteAction</code> dans <code>dispose()</code>.
          </li>
        </ol>
      </div>
      <div className={"lang-en"}>
        <h3>4. Official documentation &amp; further resources</h3>
        <ul>
          <li>
            <a href={"https://pub.dev/packages/genkit"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit</code> on pub.dev</a>: Core Genkit Dart SDK (<code>Genkit</code>, <code>defineFlow</code>, <code>defineTool</code>, <code>package:genkit/client.dart</code>).
          </li>
          <li>
            <a href={"https://pub.dev/packages/schemantic"} target={"_blank"} rel={"noopener noreferrer"}><code>package:schemantic</code> on pub.dev</a>: Compile-time and runtime JSON Schema generation (<code>@Schema()</code>, <code>schemantic_builder</code>).
          </li>
          <li>
            <a href={"https://pub.dev/packages/genkit_google_genai"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_google_genai</code> on pub.dev</a>: Official Google AI Gemini plugin for Genkit Dart.
          </li>
          <li>
            <a href={"https://pub.dev/packages/genkit_shelf"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_shelf</code> on pub.dev</a>: Shelf HTTP server integration (<code>shelfHandler</code>, <code>GenkitRouter.asShelfHandler()</code>).
          </li>
          <li>
            <a href={"https://pub.dev/packages/genkit_middleware"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_middleware</code> on pub.dev</a>: <code>ToolApprovalPlugin</code>, <code>FilesystemPlugin</code>, and <code>SkillsPlugin</code> guardrails.
          </li>
          <li>
            <a href={"https://github.com/genkit-ai/genkit-dart"} target={"_blank"} rel={"noopener noreferrer"}>Official <code>genkit-ai/genkit-dart</code> GitHub repository</a>: Upstream source code and samples.
          </li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>4. Ressources officielles et pour aller plus loin</h3>
        <ul>
          <li>
            <a href={"https://pub.dev/packages/genkit"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit</code> sur pub.dev</a> : SDK principal Genkit Dart (<code>Genkit</code>, <code>defineFlow</code>, <code>defineTool</code>, <code>package:genkit/client.dart</code>).
          </li>
          <li>
            <a href={"https://pub.dev/packages/schemantic"} target={"_blank"} rel={"noopener noreferrer"}><code>package:schemantic</code> sur pub.dev</a> : Génération de schémas JSON (<code>@Schema()</code>, <code>schemantic_builder</code>).
          </li>
          <li>
            <a href={"https://pub.dev/packages/genkit_google_genai"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_google_genai</code> sur pub.dev</a> : Plugin officiel Google AI Gemini pour Genkit Dart.
          </li>
          <li>
            <a href={"https://pub.dev/packages/genkit_shelf"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_shelf</code> sur pub.dev</a> : Intégration serveur HTTP Shelf (<code>shelfHandler</code>, <code>GenkitRouter.asShelfHandler()</code>).
          </li>
          <li>
            <a href={"https://pub.dev/packages/genkit_middleware"} target={"_blank"} rel={"noopener noreferrer"}><code>package:genkit_middleware</code> sur pub.dev</a> : Plugins <code>ToolApprovalPlugin</code>, <code>FilesystemPlugin</code> et <code>SkillsPlugin</code>.
          </li>
          <li>
            <a href={"https://github.com/genkit-ai/genkit-dart"} target={"_blank"} rel={"noopener noreferrer"}>Dépôt GitHub officiel <code>genkit-ai/genkit-dart</code></a> : Code source amont et exemples officiels.
          </li>
        </ul>
      </div>
      <Callout
        variant={"info"}
        iconName={"users"}
        titleEn={"Built for the Dart & Flutter engineering community"}
        titleFr={"Conçu pour la communauté d'ingénierie Dart et Flutter"}
      >
        <div className={"lang-en"}>
          <p>
            Authored by <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Founder @ <MusanTekWordmark /> &amp; Founder of the <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
          </p>
        </div>
        <div className={"lang-fr"}>
          <p>
            Rédigé par <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Fondateur @ <MusanTekWordmark /> et Fondateur du <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
          </p>
        </div>
      </Callout>
    </>
  );
}

export const codelabData: CodelabDefinition = {
  slug: "genkit-dart-agentic-workflows",
  navItems: [
    {
      index: 0,
      titleEn: "Context, goals & prerequisites",
      titleFr: "Contexte, objectifs et prérequis",
      time: "5m",
    },
    {
      index: 1,
      titleEn: "Typed contracts with Schemantic",
      titleFr: "Contrats typés avec Schemantic",
      time: "5m",
    },
    {
      index: 2,
      titleEn: "Genkit server & structured flows",
      titleFr: "Serveur Genkit et flows structurés",
      time: "6m",
    },
    {
      index: 3,
      titleEn: "Server tools & security invariants",
      titleFr: "Outils serveur et invariants",
      time: "6m",
    },
    {
      index: 4,
      titleEn: "Guardrails & toolApproval HITL",
      titleFr: "Garde-fous et toolApproval HITL",
      time: "6m",
    },
    {
      index: 5,
      titleEn: "Streaming flows & Genkit Shelf",
      titleFr: "Flows streaming et Genkit Shelf",
      time: "6m",
    },
    {
      index: 6,
      titleEn: "Flutter remote action client",
      titleFr: "Client Flutter remote action",
      time: "6m",
    },
    {
      index: 7,
      titleEn: "5 tests, Dev UI & takeaways",
      titleFr: "5 tests, Dev UI et points clés",
      time: "5m",
    },
  ],
  steps: [
    {
      index: 0,
      duration: 5,
      stepMetaEn: "Step 1 of 8 | Context, architecture & prerequisites",
      stepMetaFr: "Étape 1 sur 8 | Contexte, architecture et prérequis",
      titleEn: "Full-Stack Agentic Dart: building end-to-end typed AI agents with Genkit Dart & Shelf",
      titleFr: "Full-Stack Agentic Dart : construire des agents IA typés de bout en bout avec Genkit Dart et Shelf",
      lastUpdatedIso: "2026-12-21",
      lastUpdatedEn: "December 21, 2026",
      lastUpdatedFr: "21 décembre 2026",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step1,
    },
    {
      index: 1,
      duration: 5,
      stepMetaEn: "Step 2 of 8 | Shared typed contracts",
      stepMetaFr: "Étape 2 sur 8 | Contrats typés partagés",
      titleEn: "Workspace setup & shared typed contracts with Schemantic",
      titleFr: "Configuration du workspace et contrats typés partagés avec Schemantic",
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
      stepMetaEn: "Step 3 of 8 | Structured output flows",
      stepMetaFr: "Étape 3 sur 8 | Flows à sortie structurée",
      titleEn: "Initializing the Genkit Dart server & structured output flows",
      titleFr: "Initialisation du serveur Genkit Dart et flows à sortie structurée",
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
      duration: 6,
      stepMetaEn: "Step 4 of 8 | Authoritative server tools",
      stepMetaFr: "Étape 4 sur 8 | Outils serveur autoritatifs",
      titleEn: "Server-side tool calling & strict security invariants",
      titleFr: "Appel d'outils côté serveur et invariants de sécurité stricts",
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
      stepMetaEn: "Step 5 of 8 | Two-phase HITL approval",
      stepMetaFr: "Étape 5 sur 8 | Validation humaine en deux phases",
      titleEn: "Agent guardrails & human-in-the-loop toolApproval middleware",
      titleFr: "Garde-fous d'agent et middleware human-in-the-loop toolApproval",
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
      duration: 6,
      stepMetaEn: "Step 6 of 8 | Single-pass streaming & Shelf",
      stepMetaFr: "Étape 6 sur 8 | Streaming en une passe et Shelf",
      titleEn: "Streaming flows & HTTP server with genkit_shelf",
      titleFr: "Flows en streaming et serveur HTTP avec genkit_shelf",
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
      stepMetaEn: "Step 7 of 8 | Flutter remote action client",
      stepMetaFr: "Étape 7 sur 8 | Client Flutter remote action",
      titleEn: "Consuming remote typed & streaming flows in Flutter",
      titleFr: "Consommation des flows typés et streaming dans Flutter",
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
      duration: 5,
      stepMetaEn: "Step 8 of 8 | Verification & resources",
      stepMetaFr: "Étape 8 sur 8 | Vérification et ressources",
      titleEn: "Automated tests, Genkit Developer UI & official resources",
      titleFr: "Tests automatisés, Genkit Developer UI et ressources officielles",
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
