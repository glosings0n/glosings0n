import { FlutterFireCampWordmark, MusanTekWordmark } from "@repo/ui";
import { Callout } from "@/codelab/components/Callout";
import { CodeWindow } from "@/codelab/components/CodeWindow";
import type { CodelabDefinition } from "./types";

function Step1() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. Context &amp; the &quot;Why&quot;: Hybrid AI for African field realities</h3>
        <p>
          Picture a Flutter field application built for agricultural extension officers and community health workers operating across rural districts in Northern Uganda (Gulu), Eastern DRC (North Kivu), or rural Kenya. In a single workday, the same app must handle three incompatible realities:
        </p>
        <ul>
          <li>
            <strong>Dead zones &amp; local-currency economics (Tier 3 | On-device with <code>flutter_edge_ai</code>):</strong> Outside urban towers, connectivity drops to zero for hours while farmers earn in UGX, CDF, or KES and cloud APIs bill in USD. Quick cassava disease triage, offline checklists, and strict patient or farmer PII (prenatal notes, national IDs, Mobile Money numbers) must run locally via <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>flutter_edge_ai</code></a> + LiteRT-LM at <strong>$0.00 per token</strong> with zero network egress.
          </li>
          <li>
            <strong>Heavy seasonal synthesis when online (Tier 1 | Client Cloud with <code>firebase_ai</code>):</strong> Once the agent returns to a 4G/Wi-Fi hub, summarizing a 20-village district outbreak report or multi-page agronomy PDF exceeds a 2B local model&apos;s KV cache on a 4 GB Android phone. Calling <code>gemini-flash-latest</code> via Firebase AI Logic with App Check handles heavy synthesis cleanly, while degrading smoothly back to local LiteRT-LM if the 3G link drops mid-request.
          </li>
          <li>
            <strong>Authoritative cooperative ledgers (Tier 2 | Privileged server with <code>genkit_shelf</code>):</strong> Approving seed-voucher disbursements or allocating monthly cooperative compute quotas touches real balances. That logic belongs strictly on a trusted Dart server with Firebase Auth Bearer checks and must <strong>fail closed offline</strong> rather than falling back to an unprivileged local model.
          </li>
        </ul>
        <p>
          Shipping a pure-cloud app breaks the moment a field worker leaves the main road and burns through prepaid USD budgets. Shipping a pure-edge app crashes on long reports or cannot authorize ledger transactions. And scattering ad-hoc <code>if (isOnline)</code> checks across UI widgets almost guarantees accidental PII leaks or silent broken fallbacks.
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Contexte et pourquoi : l&apos;IA hybride face aux réalités du terrain en Afrique</h3>
        <p>
          Imaginez une application Flutter utilisée par des conseillers agricoles et des agents de santé communautaire dans des zones rurales du nord de l&apos;Ouganda (Gulu), de l&apos;est de la RDC (Nord-Kivu) ou du Kenya rural. Au cours d&apos;une même journée, la même application doit répondre à trois contraintes opposées :
        </p>
        <ul>
          <li>
            <strong>Zones blanches et économie en devise locale (Niveau 3 | Embarqué avec <code>flutter_edge_ai</code>) :</strong> Hors des centres urbains, le réseau disparaît pendant des heures, les coopératives encaissent en UGX, CDF ou KES tandis que les API Cloud facturent en USD. Le triage rapide des maladies du manioc, les fiches hors ligne et les données personnelles sensibles (dossiers prénataux, pièces d&apos;identité, numéros Mobile Money) doivent tourner en local via <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>flutter_edge_ai</code></a> et LiteRT-LM à <strong>0,00 $ par token</strong>, sans aucune sortie réseau.
          </li>
          <li>
            <strong>Synthèses lourdes en zone couverte (Niveau 1 | Cloud client avec <code>firebase_ai</code>) :</strong> Dès que l&apos;agent retrouve une connexion 4G ou Wi-Fi, résumer un rapport épidémiologique de 20 villages ou un bilan saisonnier dépasse le cache KV d&apos;un modèle 2B sur un smartphone Android de 4 Go de RAM. Appeler <code>gemini-flash-latest</code> via Firebase AI Logic protégé par App Check traite ces synthèses, tout en se repliant vers LiteRT-LM si la 3G coupe.
          </li>
          <li>
            <strong>Registres autoritatifs de coopérative (Niveau 2 | Serveur privilégié avec <code>genkit_shelf</code>) :</strong> Valider des bons de semences ou allouer des quotas mensuels de coopérative engage des soldes réels. Cette logique appartient exclusivement à un serveur Dart de confiance authentifié par Firebase Auth et doit <strong>échouer explicitement hors ligne</strong> sans jamais basculer sur un modèle local.
          </li>
        </ul>
        <p>
          Une application 100 % Cloud devient inutilisable dès la sortie de la ville et épuise le budget USD prépayé. Une application 100 % Edge sature sur les longs rapports et ne peut valider aucune transaction. Enfin, disperser des <code>if (isOnline)</code> dans les widgets expose tôt ou tard à des fuites de données sensibles ou à des replis silencieux dangereux.
        </p>
      </div>
      <Callout
        variant={"info"}
        iconName={"info"}
        titleEn={"Inspiration & official architecture credit"}
        titleFr={"Inspiration et référence architecturale officielle"}
      >
        <p className={"lang-en"}>
          The hybrid routing architecture in this codelab is directly inspired by <strong>Sasha Denisov</strong> (author of <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>flutter_edge_ai</code></a>, <code>genkit_flutter_edge_ai</code>, and <code>genkit_hybrid</code>) and his foundational article <a href={"https://medium.com/@denisov.shureg/hybrid-ai-in-flutter-routing-between-on-device-and-cloud-models-954da8f25373"} target={"_blank"} rel={"noopener noreferrer"}>Hybrid AI in Flutter: Routing Between On-Device and Cloud Models</a>. We apply his official <code>genkit_hybrid</code> router pattern (isolated cloud plugins, deterministic rules first, <code>only</code> vs <code>prefer</code> semantics, explicit <code>confirmCloud</code> consent, and <code>trimContext()</code>) to an African rural field cooperative scenario and extend it with a fail-closed Tier 2 Genkit Dart server.
        </p>
        <p className={"lang-fr"}>
          L&apos;architecture de routage hybride de ce codelab s&apos;inspire directement des travaux de <strong>Sasha Denisov</strong> (auteur de <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>flutter_edge_ai</code></a>, <code>genkit_flutter_edge_ai</code> et <code>genkit_hybrid</code>) et de son article de référence <a href={"https://medium.com/@denisov.shureg/hybrid-ai-in-flutter-routing-between-on-device-and-cloud-models-954da8f25373"} target={"_blank"} rel={"noopener noreferrer"}>Hybrid AI in Flutter: Routing Between On-Device and Cloud Models</a>. Nous mettons en pratique son modèle officiel <code>genkit_hybrid</code> (plugins Cloud isolés, règles déterministes en priorité, distinction <code>only</code> / <code>prefer</code>, consentement <code>confirmCloud</code> et <code>trimContext()</code>) sur un cas concret de coopérative rurale africaine, complété par un serveur privilégié Genkit Dart (Niveau 2).
        </p>
      </Callout>
      <div className={"lang-en"}>
        <h3>2. Learning goals &amp; what you will build</h3>
        <p>By completing this 50-minute hands-on codelab, you will build a real, compilable, unit-tested workspace (<code>hybrid_ai_workspace</code>) with zero fake stubs in <code>lib/</code>:</p>
        <ol>
          <li>
            <strong>Master the 3-tier decision matrix &amp; security invariants:</strong> Map rural connectivity, USD vs local-currency unit economics, 4 GB Android RAM budgets, and cooperative ledger authority across <code>firebase_ai</code>, <code>genkit_shelf</code>, and <code>flutter_edge_ai</code>.
          </li>
          <li>
            <strong>Wrap <code>firebase_ai</code> as an isolated <code>GenkitPlugin</code>:</strong> Call <code>gemini-flash-latest</code> via Firebase AI Logic with App Check attestation, honest capability declaration (<code>ModelCapability.json</code>), and strict separation between transient network errors (eligible for fallback) and permanent config/auth errors (<code>StatusCode.permissionDenied</code>, fail loud).
          </li>
          <li>
            <strong>Enforce server-side cooperative invariants with <code>genkit_shelf</code>:</strong> Build a runnable Dart Shelf server (<code>cooperativeQuotaAgentFlow</code>) with Bearer token checks and <code>ToolResult.response(...)</code>, paired with a Flutter <code>PrivilegedServerGateway</code> that fails closed offline.
          </li>
          <li>
            <strong>Wire <code>defineHybridRouter</code> (<code>genkit_hybrid ^0.5.2</code>) + <code>genkit_flutter_edge_ai ^0.13.0</code> + <code>flutter_edge_ai_diagnostics</code>:</strong> Use the single-role <code>flutterEdgeAi(model: ...)</code> plugin API with <code>RouteRule.offline</code>, a daily USD cloud budget cap rule, real OS RAM headroom checks, <code>RouteRule.inputSize</code>, <code>confirmCloud</code>, and <code>trimContext(maxInputTokens: 1024)</code>.
          </li>
          <li>
            <strong>Prove every invariant with 8 deterministic unit tests:</strong> Inject test-only fake <code>GenkitPlugin</code>s inside <code>test/</code> to verify offline rural pinning, daily budget cap enforcement, strict PII zero-egress, 3G transient fallback, consent refusal, privileged offline fail-closed behavior, cloud bypass rejection, and non-fallback on permanent config errors.
          </li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Objectifs et ce que vous allez construire</h3>
        <p>Au terme de ce codelab pratique de 50 minutes, vous disposerez d&apos;un espace de travail complet, compilable et testé (<code>hybrid_ai_workspace</code>), sans aucun mock factice dans <code>lib/</code> :</p>
        <ol>
          <li>
            <strong>Maîtriser la matrice de décision à 3 niveaux et les invariants de sécurité :</strong> Arbitrer connectivité rurale, coûts USD vs devises locales, budget RAM d&apos;un smartphone 4 Go et autorité serveur entre <code>firebase_ai</code>, <code>genkit_shelf</code> et <code>flutter_edge_ai</code>.
          </li>
          <li>
            <strong>Encapsuler <code>firebase_ai</code> dans un <code>GenkitPlugin</code> isolé :</strong> Appeler <code>gemini-flash-latest</code> via Firebase AI Logic avec App Check, déclaration honnête des capacités (<code>ModelCapability.json</code>) et séparation nette entre erreurs réseau transitoires (repli autorisé) et erreurs permanentes de configuration (<code>StatusCode.permissionDenied</code>, remontées immédiatement).
          </li>
          <li>
            <strong>Garantir les invariants de coopérative avec <code>genkit_shelf</code> :</strong> Construire un serveur Dart Shelf exécutable (<code>cooperativeQuotaAgentFlow</code>) avec vérification Bearer et <code>ToolResult.response(...)</code>, associé à une passerelle Flutter <code>PrivilegedServerGateway</code> qui échoue explicitement hors ligne.
          </li>
          <li>
            <strong>Assembler <code>defineHybridRouter</code> (<code>genkit_hybrid ^0.5.2</code>), <code>genkit_flutter_edge_ai ^0.13.0</code> et <code>flutter_edge_ai_diagnostics</code> :</strong> Utiliser l&apos;API par rôle <code>flutterEdgeAi(model: ...)</code> avec <code>RouteRule.offline</code>, un plafond quotidien de budget Cloud USD, la lecture réelle de la RAM OS, <code>RouteRule.inputSize</code>, <code>confirmCloud</code> et <code>trimContext(maxInputTokens: 1024)</code>.
          </li>
          <li>
            <strong>Prouver chaque invariant par 8 tests unitaires déterministes :</strong> Injecter des doubles <code>GenkitPlugin</code> uniquement dans <code>test/</code> pour prouver le mode hors ligne rural, le plafond budgétaire, le zéro fuite PII, le repli sur panne 3G transitoire, le refus de consentement, le blocage hors ligne des actions privilégiées, le rejet de contournement Cloud et le non-repli sur erreur permanente.
          </li>
        </ol>
      </div>
      <div className={"lang-en"}>
        <h3>3. Prerequisites &amp; system requirements</h3>
        <ul>
          <li>
            <strong>Dart &amp; Flutter SDK:</strong> Dart <code>&gt;=3.13.0</code> (required by <code>genkit_flutter_edge_ai ^0.13.0</code> and <code>genkit_hybrid ^0.5.2</code>) bundled with a current stable Flutter SDK.
          </li>
          <li>
            <strong>Node.js &amp; Firebase CLI:</strong> Node.js <code>18+</code> and <code>npx firebase-tools@latest</code> to provision Firebase AI Logic.
          </li>
          <li>
            <strong>Mobile platform targets for <code>flutter_edge_ai</code> (LiteRT-LM):</strong> Android <strong><code>minSdk = 30</code></strong> (Android 11+, <code>arm64-v8a</code>) with at least 4 GB free storage for Gemma 4 E2B (the <code>gemma-4-E2B-it.litertlm</code> bundle is 2.59 GB / 2 468 MiB), or iOS <strong>15.0+</strong> with static frameworks.
          </li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Prérequis et configuration système</h3>
        <ul>
          <li>
            <strong>SDK Dart et Flutter :</strong> Dart <code>&gt;=3.13.0</code> (exigé par <code>genkit_flutter_edge_ai ^0.13.0</code> et <code>genkit_hybrid ^0.5.2</code>) avec un SDK Flutter stable récent.
          </li>
          <li>
            <strong>Node.js et Firebase CLI :</strong> Node.js <code>18+</code> et <code>npx firebase-tools@latest</code> pour provisionner Firebase AI Logic.
          </li>
          <li>
            <strong>Cibles mobiles pour <code>flutter_edge_ai</code> (LiteRT-LM) :</strong> Android <strong><code>minSdk = 30</code></strong> (Android 11+, <code>arm64-v8a</code>) avec au moins 4 Go d&apos;espace disque libre pour Gemma 4 E2B (le bundle <code>gemma-4-E2B-it.litertlm</code> pèse 2,59 Go / 2 468 Mio), ou iOS <strong>15.0+</strong> avec liaison statique des frameworks.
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
          Before writing Dart code, map every field workflow of our African rural cooperative assistant to its proper execution tier. The matrix below compares all three stacks across seven production criteria:
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          Avant d&apos;écrire la moindre ligne de Dart, chaque scénario terrain de notre assistant de coopérative rurale africaine doit être affecté au bon niveau d&apos;exécution. Le tableau ci-dessous compare les trois niveaux selon sept critères de production :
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
              <td><code>gemma-4-E2B-it.litertlm</code> (2.59 GB) via LiteRT-LM</td>
            </tr>
            <tr>
              <td><strong>African field use case</strong></td>
              <td>20-village outbreak report or seasonal yield synthesis on 4G/Wi-Fi</td>
              <td>Cooperative seed-voucher approval &amp; monthly quota ledger</td>
              <td>Offline cassava triage, local clinic notes &amp; strict PII</td>
            </tr>
            <tr>
              <td><strong>Connectivity requirement</strong></td>
              <td>Online (degrades to Tier 3 on transient 3G drop)</td>
              <td>Online + HTTPS reachability to backend</td>
              <td><strong>100% offline capable (rural dead zone)</strong></td>
            </tr>
            <tr>
              <td><strong>Token unit cost</strong></td>
              <td>USD per token (capped by <code>daily-cloud-budget</code> rule)</td>
              <td>Server compute + LLM tokens</td>
              <td><strong>$0.00 per token and 0 MB mobile data</strong></td>
            </tr>
            <tr>
              <td><strong>Security boundary</strong></td>
              <td>Firebase App Check (limited-use tokens) + Auth</td>
              <td><strong>Trusted server environment</strong> (IAM + DB ledger)</td>
              <td><strong>Zero network egress</strong> via <code>RouteDecision.only(kOnDevice)</code></td>
            </tr>
            <tr>
              <td><strong>Routing mechanism</strong></td>
              <td><code>HybridTarget.cloud</code> inside <code>genkit_hybrid</code></td>
              <td><code>defineRemoteAction</code> (never falls back to Edge)</td>
              <td><code>HybridTarget.onDevice</code> inside <code>genkit_hybrid</code></td>
            </tr>
            <tr>
              <td><strong>Device footprint</strong></td>
              <td>0 MB local weights</td>
              <td>0 MB local weights</td>
              <td>~2.59 GB disk; RAM checked via <code>flutter_edge_ai_diagnostics</code></td>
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
              <td><code>gemma-4-E2B-it.litertlm</code> (2,59 Go) via LiteRT-LM</td>
            </tr>
            <tr>
              <td><strong>Cas d&apos;usage terrain</strong></td>
              <td>Synthèse de rapport sur 20 villages ou bilan saisonnier en 4G/Wi-Fi</td>
              <td>Validation de bons de semences et registre de quotas</td>
              <td>Triage manioc hors ligne, notes cliniques et PII strictes</td>
            </tr>
            <tr>
              <td><strong>Connectivité requise</strong></td>
              <td>En ligne (repli vers Niveau 3 si la 3G coupe)</td>
              <td>En ligne + accès HTTPS au backend</td>
              <td><strong>100 % hors ligne (zone blanche rurale)</strong></td>
            </tr>
            <tr>
              <td><strong>Coût par token</strong></td>
              <td>Facturé en USD (plafonné par <code>daily-cloud-budget</code>)</td>
              <td>Calcul serveur + tokens LLM</td>
              <td><strong>0,00 $ par token et 0 Mo de data mobile</strong></td>
            </tr>
            <tr>
              <td><strong>Frontière de sécurité</strong></td>
              <td>Firebase App Check (jetons à usage limité) + Auth</td>
              <td><strong>Environnement serveur de confiance</strong> (IAM + DB)</td>
              <td><strong>Zéro sortie réseau</strong> via <code>RouteDecision.only(kOnDevice)</code></td>
            </tr>
            <tr>
              <td><strong>Mécanisme de routage</strong></td>
              <td><code>HybridTarget.cloud</code> dans <code>genkit_hybrid</code></td>
              <td><code>defineRemoteAction</code> (jamais de repli vers l&apos;Edge)</td>
              <td><code>HybridTarget.onDevice</code> dans <code>genkit_hybrid</code></td>
            </tr>
            <tr>
              <td><strong>Empreinte appareil</strong></td>
              <td>0 Mo de poids locaux</td>
              <td>0 Mo de poids locaux</td>
              <td>~2,59 Go disque ; RAM lue via <code>flutter_edge_ai_diagnostics</code></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={"lang-en"}>
        <h3>Four non-negotiable security &amp; reliability invariants</h3>
        <ul>
          <li>
            <strong>Invariant 1 (Never fall back privileged ledger mutations to Edge):</strong> Approving a cooperative voucher or changing a compute quota executes strictly on Tier 2 (Genkit Dart Server). If the rural link drops, it MUST fail closed (<code>PrivilegedOfflineException</code>) or queue an idempotent sync job; it must never fall back to an unprivileged on-device LLM.
          </li>
          <li>
            <strong>Invariant 2 (Cloud isolation inside <code>genkit_hybrid</code>):</strong> Register <code>FirebaseAiGenkitPlugin</code> strictly in <code>defineHybridRouter(..., cloudPlugins: [...])</code>, never on the app&apos;s root <code>Genkit</code> instance, and pass no default <code>model:</code> to <code>Genkit()</code>. Any direct call to the cloud proxy fails with <code>PERMISSION_DENIED</code>.
          </li>
          <li>
            <strong>Invariant 3 (Zero-egress PII &amp; strict budget caps):</strong> Route strict PII and exhausted prepaid USD budgets with <code>RouteDecision.only(kOnDevice)</code> so a local failure raises an error instead of leaking patient data or incurring surprise USD bills.
          </li>
          <li>
            <strong>Invariant 4 (Never hide permanent cloud misconfigurations):</strong> In <code>genkit_hybrid</code>, only transient status codes (<code>UNAVAILABLE</code>, <code>DEADLINE_EXCEEDED</code>, <code>RESOURCE_EXHAUSTED</code>, <code>UNIMPLEMENTED</code>) trigger fallback. Permanent Firebase errors (<code>InvalidApiKey</code>, <code>ServiceApiNotEnabled</code>, <code>UnsupportedUserLocation</code>) must map to <code>StatusCode.permissionDenied</code> so broken deployments fail loud immediately.
          </li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>Quatre invariants non négociables de sécurité et de fiabilité</h3>
        <ul>
          <li>
            <strong>Invariant 1 (Jamais de repli Edge pour une mutation de registre) :</strong> Valider un bon de coopérative ou modifier un quota s&apos;exécute uniquement sur le Niveau 2 (serveur Genkit Dart). Si la liaison rurale coupe, l&apos;appel doit échouer explicitement (<code>PrivilegedOfflineException</code>) ou être mis en file idempotente, jamais basculé sur un LLM local non autorisé.
          </li>
          <li>
            <strong>Invariant 2 (Isolation Cloud dans <code>genkit_hybrid</code>) :</strong> Enregistrez <code>FirebaseAiGenkitPlugin</code> uniquement dans <code>defineHybridRouter(..., cloudPlugins: [...])</code>, jamais sur l&apos;instance <code>Genkit</code> principale de l&apos;application, et ne définissez aucun modèle par défaut sur <code>Genkit()</code>. Tout appel direct au proxy Cloud échoue avec <code>PERMISSION_DENIED</code>.
          </li>
          <li>
            <strong>Invariant 3 (Zéro sortie réseau PII et plafonds budgétaires stricts) :</strong> Routez les données PII et les plafonds USD épuisés avec <code>RouteDecision.only(kOnDevice)</code> afin qu&apos;une indisponibilité locale remonte une erreur au lieu de faire fuiter un dossier patient ou de dépasser le budget.
          </li>
          <li>
            <strong>Invariant 4 (Ne jamais masquer une mauvaise configuration Cloud) :</strong> Dans <code>genkit_hybrid</code>, seuls les codes transitoires (<code>UNAVAILABLE</code>, <code>DEADLINE_EXCEEDED</code>, <code>RESOURCE_EXHAUSTED</code>, <code>UNIMPLEMENTED</code>) déclenchent un repli. Les erreurs permanentes Firebase (<code>InvalidApiKey</code>, <code>ServiceApiNotEnabled</code>, <code>UnsupportedUserLocation</code>) doivent renvoyer <code>StatusCode.permissionDenied</code> pour échouer visiblement.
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
          We separate the Flutter client (<code>apps/flutter_app</code>) and the Dart Shelf server (<code>packages/agent_server</code>) into two sibling packages inside <code>hybrid_ai_workspace</code> so each package resolves its own dependencies and passes <code>flutter analyze</code> / <code>dart analyze</code> cleanly with zero warnings.
        </p>
        <h4>1. Create the workspace structure</h4>
      </div>
      <div className={"lang-fr"}>
        <p>
          Nous séparons le client Flutter (<code>apps/flutter_app</code>) et le serveur Dart Shelf (<code>packages/agent_server</code>) en deux paquets frères dans <code>hybrid_ai_workspace</code> afin que chaque paquet résolve ses propres dépendances et passe <code>flutter analyze</code> / <code>dart analyze</code> sans aucun avertissement.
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
          Every package below is an official release compiled and verified together on Dart 3.13+: <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>flutter_edge_ai</code></a>, <code>flutter_edge_ai_litertlm</code>, <code>flutter_edge_ai_diagnostics</code>, <code>genkit_flutter_edge_ai ^0.13.0</code>, <code>genkit_hybrid ^0.5.2</code>, <code>firebase_ai ^5.3.0</code>, <code>firebase_app_check ^0.5.3</code>, and <code>material_ui</code>.
        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>2. Configurer <code>apps/flutter_app/pubspec.yaml</code></h4>
        <p>
          Chaque dépendance ci-dessous est une version officielle compilée et vérifiée conjointement sous Dart 3.13+ : <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>flutter_edge_ai</code></a>, <code>flutter_edge_ai_litertlm</code>, <code>flutter_edge_ai_diagnostics</code>, <code>genkit_flutter_edge_ai ^0.13.0</code>, <code>genkit_hybrid ^0.5.2</code>, <code>firebase_ai ^5.3.0</code>, <code>firebase_app_check ^0.5.3</code> et <code>material_ui</code>.
        </p>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/pubspec.yaml"}
        lang={"YAML"}
        code={"name: hybrid_ai_router_codelab\ndescription: Hybrid AI Architecture & Smart Routing in Flutter with genkit_hybrid, Firebase AI Logic, Genkit Dart, and flutter_edge_ai (LiteRT-LM).\npublish_to: 'none'\nversion: 1.0.0+1\n\nenvironment:\n  sdk: '>=3.13.0 <4.0.0'\n\ndependencies:\n  flutter:\n    sdk: flutter\n  material_ui: ^1.1.0\n  firebase_core: ^5.3.0\n  firebase_auth: ^7.2.0\n  firebase_app_check: ^0.5.3\n  firebase_ai: ^5.3.0\n  flutter_edge_ai: ^2.9.3\n  flutter_edge_ai_litertlm: ^1.24.1\n  flutter_edge_ai_diagnostics: ^0.6.1\n  genkit: ^1.0.3\n  genkit_flutter_edge_ai: ^0.13.0\n  genkit_hybrid: ^0.5.2\n  schemantic: ^1.0.0\n\ndev_dependencies:\n  flutter_test:\n    sdk: flutter\n  flutter_lints: ^6.0.0\n  test: ^1.25.0\n\nflutter:\n  uses-material-design: true"}
      />
      <div className={"lang-en"}>
        <h4>3. Platform setup for Android (<code>minSdk = 30</code>) &amp; iOS</h4>
        <p>
          LiteRT-LM native libraries inside <code>flutter_edge_ai_litertlm</code> require <strong>Android API 30+</strong> (<code>arm64-v8a</code>) and <strong>iOS 15.0+</strong> with static framework linkage. Ensure <code>android.permission.INTERNET</code> is declared in <code>android/app/src/main/AndroidManifest.xml</code> for release builds.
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
          <strong>Firebase AI Logic</strong> (<code>package:firebase_ai ^5.3.0</code>) proxies Gemini calls through your Firebase project so zero Gemini API key ever sits inside the mobile binary.
        </p>
        <h3>1. Provision Firebase AI Logic via CLI (avoiding PERMISSION_DENIED)</h3>
        <p>
          Running <code>flutterfire configure</code> only generates <code>firebase_options.dart</code>; it does <strong>not</strong> enable the Gemini Developer API backend proxy on your Firebase project. Run <code>init ailogic</code> first:
        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
          <strong>Firebase AI Logic</strong> (<code>package:firebase_ai ^5.3.0</code>) relaie les requêtes Gemini via votre projet Firebase afin qu&apos;aucune clé API Gemini ne soit jamais intégrée dans le binaire mobile.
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
        titleEn={"Honest capability reporting & permanent vs. transient error mapping"}
        titleFr={"Déclaration honnête des capacités et distinction erreurs permanentes / transitoires"}
      >
        <p className={"lang-en"}>
          Two subtle production pitfalls are fixed in the plugin below: (1) we support text and JSON output mode (<code>GenerationConfig(responseMimeType: &apos;application/json&apos;)</code>) and explicitly reject unsupported tool or media payloads with <code>StatusCode.unimplemented</code> instead of silently dropping them; (2) we map <code>QuotaExceeded</code> / <code>ServerException</code> / socket timeouts to transient codes (<code>resourceExhausted</code>, <code>unavailable</code>, <code>deadlineExceeded</code>) so <code>genkit_hybrid</code> falls back to LiteRT-LM on flaky 3G networks, while mapping <code>InvalidApiKey</code>, <code>ServiceApiNotEnabled</code>, and <code>UnsupportedUserLocation</code> to <code>StatusCode.permissionDenied</code> so misconfigurations fail loud.
        </p>
        <p className={"lang-fr"}>
          Deux pièges subtils de production sont corrigés dans le plugin ci-dessous : (1) le plugin gère le texte et le mode JSON (<code>GenerationConfig(responseMimeType: &apos;application/json&apos;)</code>) et rejette explicitement les outils ou médias non câblés avec <code>StatusCode.unimplemented</code> au lieu de les ignorer silencieusement ; (2) <code>QuotaExceeded</code>, <code>ServerException</code> et les coupures réseau sont traduits en codes transitoires (<code>resourceExhausted</code>, <code>unavailable</code>, <code>deadlineExceeded</code>) pour permettre le repli vers LiteRT-LM sur un réseau 3G instable, tandis que <code>InvalidApiKey</code>, <code>ServiceApiNotEnabled</code> et <code>UnsupportedUserLocation</code> renvoient <code>StatusCode.permissionDenied</code> pour signaler immédiatement une erreur de configuration.
        </p>
      </Callout>
      <div className={"lang-en"}>
        <h3>2. Wrap Firebase AI Logic as an isolated Genkit plugin (<code>lib/data/firebase_ai_genkit_plugin.dart</code>)</h3>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Encapsuler Firebase AI Logic en plugin Genkit isolé (<code>lib/data/firebase_ai_genkit_plugin.dart</code>)</h3>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/lib/data/firebase_ai_genkit_plugin.dart"}
        lang={"DART"}
        code={"// lib/data/firebase_ai_genkit_plugin.dart\nimport 'dart:async';\nimport 'package:firebase_ai/firebase_ai.dart' as fai;\nimport 'package:firebase_app_check/firebase_app_check.dart';\nimport 'package:firebase_core/firebase_core.dart';\nimport 'package:flutter/foundation.dart';\nimport 'package:genkit/plugin.dart';\n\n/// Activates Firebase App Check before any Firebase AI Logic request runs.\n/// Uses debug providers in debug builds and Play Integrity / App Attest in release.\nFuture<void> activateFirebaseAppCheck({String? webRecaptchaSiteKey}) async {\n  await FirebaseAppCheck.instance.activate(\n    providerAndroid: kDebugMode\n        ? const AndroidDebugProvider()\n        : const AndroidPlayIntegrityProvider(),\n    providerApple: kDebugMode\n        ? const AppleDebugProvider()\n        : const AppleAppAttestWithDeviceCheckFallbackProvider(),\n    providerWeb: kDebugMode\n        ? WebDebugProvider()\n        : (webRecaptchaSiteKey != null\n            ? ReCaptchaEnterpriseProvider(webRecaptchaSiteKey)\n            : null),\n  );\n}\n\n/// Genkit plugin wrapping Firebase AI Logic (`package:firebase_ai`).\n///\n/// Pass this plugin ONLY to `defineHybridRouter(..., cloudPlugins: [...])`,\n/// never to the app's root `Genkit(plugins: [...])`, so no code can reach\n/// the cloud without passing through the router's policies and consent gates.\n///\n/// Supports text generation and JSON output mode (`responseMimeType`).\n/// Media parts and tool declarations fail loud with `StatusCode.unimplemented`\n/// instead of being silently dropped.\nclass FirebaseAiGenkitPlugin extends GenkitPlugin {\n  FirebaseAiGenkitPlugin({\n    this.app,\n    this.useLimitedUseAppCheckTokens = true,\n  });\n\n  final FirebaseApp? app;\n  final bool useLimitedUseAppCheckTokens;\n\n  static const String pluginName = 'firebase-ai';\n\n  /// Builds a Genkit [ModelRef] handled by [FirebaseAiGenkitPlugin].\n  static ModelRef<void> modelRefFor(String modelName) =>\n      modelRef<void>('$pluginName/$modelName');\n\n  @override\n  String get name => pluginName;\n\n  @override\n  Action? resolve(ActionType actionType, String name) {\n    if (actionType != ActionType.model) return null;\n    final modelId = name.startsWith('$pluginName/')\n        ? name.substring(pluginName.length + 1)\n        : name;\n\n    return Model<void>(\n      name: '$pluginName/$modelId',\n      fn: (ModelRequest request, ActionFnArg ctx) async {\n        if (request.tools?.isNotEmpty ?? false) {\n          throw GenkitException(\n            'FirebaseAiGenkitPlugin does not forward tool declarations.',\n            status: StatusCode.unimplemented,\n          );\n        }\n        final hasMedia = request.messages\n            .expand((m) => m.content)\n            .any((p) => p.isMedia);\n        if (hasMedia) {\n          throw GenkitException(\n            'FirebaseAiGenkitPlugin is text-only; add InlineDataPart mapping before advertising vision/audio.',\n            status: StatusCode.unimplemented,\n          );\n        }\n\n        final systemText = _extractSystemInstruction(request.messages);\n        final contents = _toFirebaseContents(request.messages);\n        final wantsJson = request.output?.format == 'json';\n\n        final googleAI = fai.FirebaseAI.googleAI(\n          app: app,\n          useLimitedUseAppCheckTokens: useLimitedUseAppCheckTokens,\n        );\n        final model = googleAI.generativeModel(\n          model: modelId,\n          systemInstruction:\n              systemText.isEmpty ? null : fai.Content.system(systemText),\n          generationConfig: wantsJson\n              ? fai.GenerationConfig(responseMimeType: 'application/json')\n              : null,\n        );\n\n        try {\n          if (ctx.streamingRequested) {\n            final buffer = StringBuffer();\n            await for (final chunk in model.generateContentStream(contents)) {\n              final text = chunk.text ?? '';\n              if (text.isNotEmpty) {\n                buffer.write(text);\n                ctx.sendChunk(\n                  ModelResponseChunk(content: [TextPart(text: text)]),\n                );\n              }\n            }\n            return ModelResponse(\n              finishReason: FinishReason.stop,\n              message: Message(\n                role: Role.model,\n                content: [TextPart(text: buffer.toString())],\n              ),\n            );\n          }\n\n          final response = await model.generateContent(contents);\n          return ModelResponse(\n            finishReason: FinishReason.stop,\n            message: Message(\n              role: Role.model,\n              content: [TextPart(text: response.text ?? '')],\n            ),\n          );\n        } on TimeoutException catch (e, st) {\n          throw GenkitException(\n            'Firebase AI Logic request timed out.',\n            status: StatusCode.deadlineExceeded,\n            cause: e,\n            stackTrace: st,\n          );\n        } on fai.QuotaExceeded catch (e, st) {\n          // Transient quota pressure: allow `genkit_hybrid` to fall back on `prefer` routes.\n          throw GenkitException(\n            'Firebase AI Logic quota exceeded: ${e.message}',\n            status: StatusCode.resourceExhausted,\n            cause: e,\n            stackTrace: st,\n          );\n        } on fai.ServerException catch (e, st) {\n          throw GenkitException(\n            'Firebase AI Logic server error: ${e.message}',\n            status: StatusCode.unavailable,\n            cause: e,\n            stackTrace: st,\n          );\n        } on fai.FirebaseAIException catch (e, st) {\n          // Permanent configuration/auth errors (InvalidApiKey, ServiceApiNotEnabled,\n          // UnsupportedUserLocation) must NOT silently fall back and hide broken setup.\n          final isConfigOrAuth =\n              e is fai.InvalidApiKey ||\n              e is fai.ServiceApiNotEnabled ||\n              e is fai.UnsupportedUserLocation;\n          throw GenkitException(\n            'Firebase AI Logic error: ${e.message}',\n            status: isConfigOrAuth\n                ? StatusCode.permissionDenied\n                : StatusCode.invalidArgument,\n            cause: e,\n            stackTrace: st,\n          );\n        } catch (e, st) {\n          // Network/socket failures remain transient so `prefer` routes degrade to LiteRT-LM.\n          throw GenkitException(\n            'Firebase AI Logic network failure: $e',\n            status: StatusCode.unavailable,\n            cause: e,\n            stackTrace: st,\n          );\n        }\n      },\n    );\n  }\n\n  static String _extractSystemInstruction(List<Message> messages) {\n    return messages\n        .where((m) => m.role == Role.system)\n        .expand((m) => m.content)\n        .where((p) => p.isText)\n        .map((p) => p.text ?? '')\n        .where((t) => t.isNotEmpty)\n        .join('\\n');\n  }\n\n  static List<fai.Content> _toFirebaseContents(List<Message> messages) {\n    final result = <fai.Content>[];\n    for (final message in messages) {\n      if (message.role == Role.system) continue;\n      final text = message.content\n          .where((p) => p.isText)\n          .map((p) => p.text ?? '')\n          .join();\n      if (text.isEmpty) continue;\n      if (message.role == Role.model) {\n        result.add(fai.Content.model([fai.TextPart(text)]));\n      } else {\n        result.add(fai.Content.text(text));\n      }\n    }\n    return result;\n  }\n}"}
      />
    </>
  );
}

function Step5() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          Any cooperative workflow touching seed-voucher approvals, compute quotas, or shared financial ledgers belongs strictly on <strong>Tier 2: Genkit Dart + Shelf</strong>. Below is the complete, runnable server package and its matching fail-closed Flutter gateway.
        </p>
        <h3>1. Server manifest (<code>packages/agent_server/pubspec.yaml</code>)</h3>
      </div>
      <div className={"lang-fr"}>
        <p>
          Tout workflow de coopérative touchant aux bons de semences, aux quotas ou aux registres financiers partagés appartient exclusivement au <strong>Niveau 2 : serveur Genkit Dart + Shelf</strong>. Voici le paquet serveur complet et exécutable ainsi que sa passerelle cliente Flutter alignée sur le même contrat JSON.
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
          Notice three production details verified against <code>genkit ^1.0.3</code> and <code>genkit_shelf ^1.0.3</code>: server tools return <code>ToolResult.response(...)</code>, <code>shelfHandler</code> enforces an <code>Authorization: Bearer</code> token via <code>contextProvider</code> (returning HTTP 401 when absent), and the flow&apos;s <code>inputSchema</code> expects <code>prompt</code> + <code>coopId</code> to match the Flutter client contract:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Serveur Shelf exécutable (<code>packages/agent_server/bin/server.dart</code>)</h3>
        <p>
          Trois détails de production vérifiés sur <code>genkit ^1.0.3</code> et <code>genkit_shelf ^1.0.3</code> : les outils serveur retournent <code>ToolResult.response(...)</code>, <code>shelfHandler</code> impose un jeton <code>Authorization: Bearer</code> via <code>contextProvider</code> (retournant HTTP 401 s&apos;il manque), et le schéma <code>inputSchema</code> du flow attend <code>prompt</code> + <code>coopId</code> en miroir exact du client Flutter :
        </p>
      </div>
      <CodeWindow
        filename={"packages/agent_server/bin/server.dart"}
        lang={"DART"}
        code={"// server/bin/server.dart\nimport 'dart:io';\nimport 'package:genkit/genkit.dart';\nimport 'package:genkit_google_genai/genkit_google_genai.dart';\nimport 'package:genkit_shelf/genkit_shelf.dart';\nimport 'package:schemantic/schemantic.dart';\nimport 'package:shelf/shelf.dart';\nimport 'package:shelf/shelf_io.dart' as io;\nimport 'package:shelf_router/shelf_router.dart';\n\nFuture<void> main() async {\n  final apiKey = Platform.environment['GEMINI_API_KEY'];\n  if (apiKey == null || apiKey.isEmpty) {\n    stderr.writeln('ERROR: GEMINI_API_KEY environment variable is not set.');\n    exit(1);\n  }\n\n  final ai = Genkit(plugins: [googleAI()]);\n\n  // Privileged server-only tool: never exposed to direct client manipulation.\n  ai.defineTool(\n    name: 'verifyAndAllocateCooperativeQuota',\n    description:\n        'Verifies a rural cooperative ledger balance and allocates monthly AI compute or input voucher quota.',\n    inputSchema: SchemanticType.map(\n      SchemanticType.string(),\n      SchemanticType.string(),\n    ),\n    fn: (Map<String, String> input, _) async {\n      final coopId = input['coopId'] ?? 'unknown';\n      // In production, query your authoritative Postgres or Firestore Admin ledger here.\n      return ToolResult.response({\n        'coopId': coopId,\n        'allocatedTokens': 50000,\n        'status': 'APPROVED',\n      });\n    },\n  );\n\n  // Flow input contract matches `PrivilegedServerGateway` (`prompt` + `coopId`).\n  final cooperativeQuotaFlow = ai.defineFlow(\n    name: 'cooperativeQuotaAgentFlow',\n    inputSchema: SchemanticType.map(\n      SchemanticType.string(),\n      SchemanticType.dynamicSchema(),\n    ),\n    outputSchema: SchemanticType.string(),\n    fn: (Map<String, dynamic> input, context) async {\n      final callerToken = context.context?['authToken'] as String?;\n      if (callerToken == null || callerToken.isEmpty) {\n        throw GenkitException(\n          'Missing verified Firebase ID token.',\n          status: StatusCode.unauthenticated,\n        );\n      }\n\n      final prompt = (input['prompt'] as String?) ?? '';\n      final coopId = (input['coopId'] as String?) ?? 'unknown';\n\n      final response = await ai.generate(\n        model: googleAI.gemini('gemini-2.5-flash'),\n        prompt: 'Cooperative ID: $coopId\\nRequest: $prompt\\n'\n            'Always call `verifyAndAllocateCooperativeQuota` before confirming.',\n        toolNames: ['verifyAndAllocateCooperativeQuota'],\n      );\n      return response.text;\n    },\n  );\n\n  final router = Router()\n    ..get('/healthz', (Request _) => Response.ok('{\"status\":\"ok\"}'))\n    ..post(\n      '/cooperativeQuotaAgentFlow',\n      shelfHandler(\n        cooperativeQuotaFlow,\n        contextProvider: (requestData) async {\n          final authHeader = requestData.headers['authorization'] ?? '';\n          if (!authHeader.startsWith('Bearer ')) {\n            throw GenkitException(\n              'Authorization Bearer token required.',\n              status: StatusCode.unauthenticated,\n            );\n          }\n          // In production, verify the JWT signature against Firebase Auth JWKS.\n          return {'authToken': authHeader.substring('Bearer '.length).trim()};\n        },\n      ),\n    );\n\n  final handler = const Pipeline()\n      .addMiddleware(logRequests())\n      .addHandler(router.call);\n\n  final port = int.parse(Platform.environment['PORT'] ?? '3400');\n  final server = await io.serve(handler, InternetAddress.anyIPv4, port);\n  stdout.writeln(\n    'Genkit Cooperative Server listening on http://${server.address.host}:${server.port}',\n  );\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Fail-closed Flutter client (<code>apps/flutter_app/lib/data/privileged_server_gateway.dart</code>)</h3>
        <p>
          Built on <code>defineRemoteAction</code> from <code>package:genkit/client.dart</code>, this gateway attaches the Firebase Auth ID token on every call and throws <code>PrivilegedOfflineException</code> immediately in rural dead zones so ledger mutations never degrade to local models:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Client Flutter fail-closed (<code>apps/flutter_app/lib/data/privileged_server_gateway.dart</code>)</h3>
        <p>
          Appuyée sur <code>defineRemoteAction</code> de <code>package:genkit/client.dart</code>, cette passerelle joint le jeton Firebase Auth à chaque appel et lève immédiatement <code>PrivilegedOfflineException</code> en zone blanche afin qu&apos;aucune mutation de registre ne bascule sur un modèle local :
        </p>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/lib/data/privileged_server_gateway.dart"}
        lang={"DART"}
        code={"// lib/data/privileged_server_gateway.dart\nimport 'package:firebase_auth/firebase_auth.dart';\nimport 'package:genkit/client.dart';\nimport 'package:schemantic/schemantic.dart';\n\n/// Thrown when a privileged server-only operation is requested while offline.\n///\n/// Enforces the server-side security invariant: cooperative ledger mutations,\n/// voucher approvals, and quota allocations MUST fail closed offline instead\n/// of falling back to an unprivileged on-device model.\nclass PrivilegedOfflineException implements Exception {\n  const PrivilegedOfflineException(this.message);\n  final String message;\n\n  @override\n  String toString() => 'PrivilegedOfflineException: $message';\n}\n\n/// Client gateway for Tier 2 privileged workflows hosted on Genkit Dart + Shelf.\nclass PrivilegedServerGateway {\n  PrivilegedServerGateway({\n    required Uri flowEndpoint,\n    Future<String?> Function()? idTokenProvider,\n    Future<String> Function(\n      Map<String, dynamic> input,\n      Map<String, String> headers,\n    )? customInvoker,\n  })  : _idTokenProvider = idTokenProvider ?? _defaultFirebaseIdTokenProvider,\n        _customInvoker = customInvoker,\n        _remoteAction = customInvoker == null\n            ? defineRemoteAction<Map<String, dynamic>, String, void, void>(\n                url: flowEndpoint.toString(),\n                inputSchema: SchemanticType.map(\n                  SchemanticType.string(),\n                  SchemanticType.dynamicSchema(),\n                ),\n                outputSchema: SchemanticType.string(),\n              )\n            : null;\n\n  final Future<String?> Function() _idTokenProvider;\n  final Future<String> Function(\n    Map<String, dynamic> input,\n    Map<String, String> headers,\n  )? _customInvoker;\n  final RemoteAction<Map<String, dynamic>, String, void, void>? _remoteAction;\n\n  static Future<String?> _defaultFirebaseIdTokenProvider() async {\n    return FirebaseAuth.instance.currentUser?.getIdToken();\n  }\n\n  /// Executes a privileged server-side Genkit flow with a Firebase Auth Bearer token.\n  /// Never falls back to on-device inference.\n  Future<String> executePrivilegedFlow({\n    required String prompt,\n    required String coopId,\n    required bool isOnline,\n  }) async {\n    if (!isOnline) {\n      throw const PrivilegedOfflineException(\n        'Cooperative ledger workflows require an active internet connection. '\n        'Local on-device fallback is forbidden for billing and voucher mutations.',\n      );\n    }\n\n    final idToken = await _idTokenProvider();\n    if (idToken == null || idToken.isEmpty) {\n      throw StateError(\n        'User must be authenticated with Firebase Auth before calling '\n        'privileged server flows.',\n      );\n    }\n\n    final payload = <String, dynamic>{\n      'prompt': prompt.trim(),\n      'coopId': coopId,\n    };\n    final headers = <String, String>{\n      'Authorization': 'Bearer $idToken',\n    };\n\n    if (_customInvoker != null) {\n      return _customInvoker(payload, headers);\n    }\n\n    return _remoteAction!(input: payload, headers: headers);\n  }\n\n  void close() {\n    _remoteAction?.close();\n  }\n}"}
      />
    </>
  );
}

function Step6() {
  return (
    <>
      <div className={"lang-en"}>
        <p>
          Now we unify Tier 1 (<code>FirebaseAiGenkitPlugin</code>), Tier 2 (<code>PrivilegedServerGateway</code>), and Tier 3 (official <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>flutter_edge_ai</code></a> via <code>genkit_flutter_edge_ai ^0.13.0</code> + <code>flutter_edge_ai_diagnostics</code>) inside <code>HybridAiOrchestrator</code> powered by <code>defineHybridRouter</code> from <strong><code>genkit_hybrid ^0.5.2</code></strong>.
        </p>
        <h3>What changed in <code>genkit_flutter_edge_ai ^0.13.0</code></h3>
        <p>
          Following the architecture detailed in Sasha Denisov&apos;s article, <code>genkit_flutter_edge_ai 0.13</code> exposes one Genkit action per role (<code>flutterEdgeAi.model()</code>, <code>.embedder()</code>, <code>.speechToText()</code>, <code>.textToSpeech()</code>). Load-time configuration (<code>maxTokens</code>, <code>preferredBackend</code>) lives in the loader passed to <code>flutterEdgeAi(model: () =&gt; FlutterEdgeAi.getActiveModel(...))</code>, and pre-loading hooks directly into <code>warmUp: edgeAiPlugin.warmUp</code>.
        </p>
        <h3>Deterministic rules first, optional classifier second</h3>
        <ol>
          <li>
            <strong>Rule 1 (<code>RouteRule.offline</code>):</strong> Rural dead zone -&gt; <code>RouteDecision.only(kOnDevice)</code>. Zero network attempt.
          </li>
          <li>
            <strong>Rule 2 (<code>daily-cloud-budget</code>):</strong> When the cooperative&apos;s prepaid USD daily cloud cap is reached, return <code>RouteDecision.only(kOnDevice)</code>; when budget remains, return <code>null</code> so short prompts still run free on-device instead of spending tokens unnecessarily.
          </li>
          <li>
            <strong>Rule 3 (<code>os-memory-headroom</code>):</strong> Reads real OS RAM via <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code>; on a constrained 4 GB Android handset (&lt;1 500 MiB free) while online, prefers cloud to avoid an Android Low Memory Killer crash.
          </li>
          <li>
            <strong>Rule 4 (<code>RouteRule.inputSize</code>):</strong> Short field questions (&lt;=1 600 chars) stay on-device at $0.00; long multi-village reports prefer cloud with <code>fallback: const [kOnDevice]</code> and <code>confirmCloud</code> consent. Need semantic intent routing after these deterministic guards? Pair <code>RoutePolicy(classifier: DeciderRouteClassifier.load(...))</code> from <code>genkit_flutter_edge_ai</code> (marked <code>@experimental</code> in 0.13.0).
          </li>
        </ol>
        <h3>Complete file: <code>apps/flutter_app/lib/application/hybrid_ai_orchestrator.dart</code></h3>
      </div>
      <div className={"lang-fr"}>
        <p>
          Nous unifions maintenant le Niveau 1 (<code>FirebaseAiGenkitPlugin</code>), le Niveau 2 (<code>PrivilegedServerGateway</code>) et le Niveau 3 (<a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>flutter_edge_ai</code></a> officiel via <code>genkit_flutter_edge_ai ^0.13.0</code> et <code>flutter_edge_ai_diagnostics</code>) dans <code>HybridAiOrchestrator</code>, piloté par <code>defineHybridRouter</code> de <strong><code>genkit_hybrid ^0.5.2</code></strong>.
        </p>
        <h3>Nouveauté de <code>genkit_flutter_edge_ai ^0.13.0</code></h3>
        <p>
          Conformément à l&apos;architecture présentée dans l&apos;article de Sasha Denisov, <code>genkit_flutter_edge_ai 0.13</code> expose une action Genkit par rôle (<code>flutterEdgeAi.model()</code>, <code>.embedder()</code>, <code>.speechToText()</code>, <code>.textToSpeech()</code>). Les paramètres de chargement (<code>maxTokens</code>, <code>preferredBackend</code>) se placent dans le chargeur transmis à <code>flutterEdgeAi(model: () =&gt; FlutterEdgeAi.getActiveModel(...))</code>, et le préchauffage se branche directement via <code>warmUp: edgeAiPlugin.warmUp</code>.
        </p>
        <h3>Règles déterministes d&apos;abord, classifieur optionnel ensuite</h3>
        <ol>
          <li>
            <strong>Règle 1 (<code>RouteRule.offline</code>) :</strong> Zone blanche rurale -&gt; <code>RouteDecision.only(kOnDevice)</code>. Aucune tentative réseau.
          </li>
          <li>
            <strong>Règle 2 (<code>daily-cloud-budget</code>) :</strong> Lorsque le plafond quotidien USD prépayé de la coopérative est atteint, renvoie <code>RouteDecision.only(kOnDevice)</code> ; tant qu&apos;il reste du budget, renvoie <code>null</code> afin que les questions courtes restent gratuites sur l&apos;appareil.
          </li>
          <li>
            <strong>Règle 3 (<code>os-memory-headroom</code>) :</strong> Lit la vraie mémoire OS via <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code> ; sur un smartphone Android de 4 Go sous pression (&lt;1 500 Mio libres) en ligne, préfère le Cloud pour éviter une terminaison par l&apos;OS (LMK).
          </li>
          <li>
            <strong>Règle 4 (<code>RouteRule.inputSize</code>) :</strong> Les questions courtes de terrain (&lt;=1 600 caractères) restent locales à 0,00 $ ; les longs rapports multi-villages préfèrent le Cloud avec <code>fallback: const [kOnDevice]</code> et consentement <code>confirmCloud</code>. Pour ajouter un routage sémantique par intention après ces gardes déterministes, branchez <code>DeciderRouteClassifier.load(...)</code> de <code>genkit_flutter_edge_ai</code> (marqué <code>@experimental</code> en 0.13.0).
          </li>
        </ol>
        <h3>Fichier complet : <code>apps/flutter_app/lib/application/hybrid_ai_orchestrator.dart</code></h3>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/lib/application/hybrid_ai_orchestrator.dart"}
        lang={"DART"}
        code={"// lib/application/hybrid_ai_orchestrator.dart\nimport 'dart:async';\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart'\n    show FlutterEdgeAi, PreferredBackend;\nimport 'package:flutter_edge_ai_diagnostics/flutter_edge_ai_diagnostics.dart';\nimport 'package:genkit/genkit.dart';\nimport 'package:genkit_flutter_edge_ai/genkit_flutter_edge_ai.dart';\nimport 'package:genkit_hybrid/genkit_hybrid.dart';\n\nimport '../data/firebase_ai_genkit_plugin.dart';\nimport '../data/privileged_server_gateway.dart';\n\n/// Unified execution result returned to the Flutter UI with full routing audit data.\nfinal class HybridExecutionOutcome {\n  const HybridExecutionOutcome({\n    required this.text,\n    required this.tierLabel,\n    required this.latencyMs,\n    this.route,\n  });\n\n  final String text;\n  final String tierLabel;\n  final int latencyMs;\n  final RouteInfo? route;\n}\n\n/// Three-tier Hybrid AI orchestrator built on `genkit_hybrid`,\n/// `genkit_flutter_edge_ai` (`flutter_edge_ai`), `firebase_ai`,\n/// and `flutter_edge_ai_diagnostics`.\nclass HybridAiOrchestrator {\n  HybridAiOrchestrator({\n    required GenkitPlugin onDevicePlugin,\n    required ModelRef onDeviceModel,\n    required GenkitPlugin cloudPlugin,\n    required ModelRef cloudModel,\n    required this.privilegedServer,\n    required bool Function() isOnline,\n    bool Function()? hasCloudBudget,\n    int? Function()? availableMemoryBytesProvider,\n    Future<void> Function(ModelRef model)? onDeviceWarmUp,\n    CloudConsent? confirmCloud,\n    this.generateMiddleware = const [],\n    int shortPromptMaxChars = 1600,\n    int minDeviceHeadroomBytes = 1500 * 1024 * 1024,\n  })  : _isOnline = isOnline,\n        // Critical `genkit_hybrid` security invariant:\n        // No default `model:` and NO cloud plugin on the app's root `Genkit` instance.\n        ai = Genkit(plugins: [onDevicePlugin], isDevEnv: false) {\n    router = defineHybridRouter(\n      ai,\n      targets: {\n        kOnDevice: HybridTarget.onDevice(\n          onDeviceModel,\n          warmUp: onDeviceWarmUp,\n          supports: const {\n            ModelCapability.vision,\n            ModelCapability.tools,\n            ModelCapability.json,\n          },\n        ),\n        // Advertise only capabilities actually implemented by FirebaseAiGenkitPlugin.\n        kCloud: HybridTarget.cloud(\n          cloudModel,\n          supports: const {ModelCapability.json},\n        ),\n      },\n      // Cloud plugins live strictly inside the router's isolated Genkit instance.\n      cloudPlugins: [cloudPlugin],\n      confirmCloud: confirmCloud,\n      policies: {\n        'smart': RoutePolicy(\n          rules: [\n            // Rule 1: Rural dead zone -> strictly on-device (`only` blocks cloud).\n            RouteRule.offline(isOnline: isOnline, to: kOnDevice),\n            // Rule 2: Prepaid USD cloud cap reached -> pin to free on-device inference.\n            RouteRule.custom('daily-cloud-budget', (_) {\n              if (hasCloudBudget != null && !hasCloudBudget()) {\n                return RouteDecision.only(\n                  kOnDevice,\n                  reason: 'Daily USD cloud budget cap reached',\n                );\n              }\n              return null;\n            }),\n            // Rule 3: Low OS RAM headroom on mid-range Android -> prefer cloud while online.\n            RouteRule.custom('os-memory-headroom', (_) {\n              final freeBytes = availableMemoryBytesProvider?.call();\n              if (freeBytes != null && freeBytes < minDeviceHeadroomBytes) {\n                return RouteDecision.prefer(\n                  kCloud,\n                  reason:\n                      'Low OS memory headroom (${freeBytes ~/ (1024 * 1024)} MiB available)',\n                );\n              }\n              return null;\n            }),\n            // Rule 4: Short field questions stay on-device ($0.00); heavy reports prefer cloud.\n            RouteRule.inputSize(\n              maxChars: shortPromptMaxChars,\n              small: kOnDevice,\n              large: kCloud,\n            ),\n          ],\n          // Only `prefer` decisions may fall back to on-device on transient 3G/4G errors.\n          fallback: const [kOnDevice],\n        ),\n        'private': RoutePolicy(\n          rules: [\n            // Strict PII policy: `only(kOnDevice)` mathematically forbids cloud egress.\n            RouteRule.custom(\n              'strict-pii',\n              (_) => RouteDecision.only(\n                kOnDevice,\n                reason: 'Strict PII policy: zero network egress enforced',\n              ),\n            ),\n          ],\n        ),\n      },\n      defaultPolicy: 'smart',\n    );\n  }\n\n  /// Production factory wiring official `flutter_edge_ai` (`genkit_flutter_edge_ai` 0.13+),\n  /// Firebase AI Logic (`firebase_ai` + App Check), and Genkit Shelf.\n  factory HybridAiOrchestrator.production({\n    required Uri privilegedServerEndpoint,\n    required bool Function() isOnline,\n    bool Function()? hasCloudBudget,\n    int? Function()? availableMemoryBytesProvider,\n    CloudConsent? confirmCloud,\n    int maxOnDeviceTokens = 2048,\n    String cloudModelName = 'gemini-flash-latest',\n  }) {\n    // Load-time model settings belong in the loader passed to `flutterEdgeAi(...)`.\n    final edgeAiPlugin = flutterEdgeAi(\n      model: () => FlutterEdgeAi.getActiveModel(\n        maxTokens: maxOnDeviceTokens,\n        preferredBackend: PreferredBackend.cpu,\n      ),\n    );\n\n    return HybridAiOrchestrator(\n      onDevicePlugin: edgeAiPlugin,\n      onDeviceModel: flutterEdgeAi.model(),\n      onDeviceWarmUp: edgeAiPlugin.warmUp,\n      cloudPlugin: FirebaseAiGenkitPlugin(useLimitedUseAppCheckTokens: true),\n      cloudModel: FirebaseAiGenkitPlugin.modelRefFor(cloudModelName),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: privilegedServerEndpoint,\n      ),\n      isOnline: isOnline,\n      hasCloudBudget: hasCloudBudget,\n      availableMemoryBytesProvider: availableMemoryBytesProvider,\n      confirmCloud: confirmCloud,\n      generateMiddleware: [trimContext(maxInputTokens: 1024)],\n    );\n  }\n\n  final Genkit ai;\n  late final HybridRouter router;\n  final PrivilegedServerGateway privilegedServer;\n  final bool Function() _isOnline;\n  final List<GenerateMiddlewareRef> generateMiddleware;\n\n  /// Reads real OS memory diagnostics via `flutter_edge_ai_diagnostics`.\n  /// Returns null on web or unsupported OS platforms.\n  static Future<MemorySnapshot?> readOsMemorySnapshot() async {\n    if (!FlutterEdgeAiDiagnostics.isSupported) return null;\n    try {\n      return await FlutterEdgeAiDiagnostics.memorySnapshot();\n    } on MemoryReadException {\n      return null;\n    }\n  }\n\n  /// Warms up the on-device target ahead of the first prompt.\n  Future<void> warmUp() => router.warmUp();\n\n  /// Dispatches a prompt across Tier 1 (Firebase AI Logic), Tier 2 (Genkit Server),\n  /// or Tier 3 (On-Device LiteRT-LM via `flutter_edge_ai`).\n  Future<HybridExecutionOutcome> execute({\n    required String prompt,\n    bool containsStrictPii = false,\n    bool requiresPrivilegedServer = false,\n    String coopId = 'coop-gulu-agro-01',\n  }) async {\n    final stopwatch = Stopwatch()..start();\n\n    // Tier 2: Privileged cooperative voucher/quota mutations bypass HybridRouter\n    // so they NEVER fall back to an unprivileged local model on network failure.\n    if (requiresPrivilegedServer) {\n      final serverText = await privilegedServer.executePrivilegedFlow(\n        prompt: prompt,\n        coopId: coopId,\n        isOnline: _isOnline(),\n      );\n      stopwatch.stop();\n      return HybridExecutionOutcome(\n        text: serverText,\n        tierLabel: 'Tier 2 | Genkit Dart Server (Privileged)',\n        latencyMs: stopwatch.elapsedMilliseconds,\n      );\n    }\n\n    // Tier 1 / Tier 3: Routed atomically by `genkit_hybrid` once per tool loop.\n    final policy = containsStrictPii ? 'private' : 'smart';\n    final result = await router.generate(\n      prompt: prompt,\n      policy: policy,\n      use: generateMiddleware,\n    );\n    stopwatch.stop();\n\n    final reason = result.finishReason;\n    if (reason != FinishReason.stop &&\n        reason != FinishReason.length &&\n        reason != FinishReason.unknown) {\n      throw result.cause ??\n          StateError(result.finishMessage ?? 'Generation stopped: $reason');\n    }\n\n    final route = result.route;\n    final tierLabel = route?.target == kCloud\n        ? 'Tier 1 | Firebase AI Logic (${route?.model ?? 'cloud'})'\n        : 'Tier 3 | On-Device flutter_edge_ai (${route?.model ?? 'onDevice'})';\n\n    return HybridExecutionOutcome(\n      text: result.text,\n      tierLabel: tierLabel,\n      latencyMs: stopwatch.elapsedMilliseconds,\n      route: route,\n    );\n  }\n\n  void dispose() {\n    privilegedServer.close();\n  }\n}"}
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
          Now wire the production Flutter console in <code>apps/flutter_app/lib/main.dart</code>. It initializes Firebase + App Check, registers <code>LiteRtLmEngine()</code> in <code>flutter_edge_ai</code>, downloads Gemma 4 E2B cleanly from the official catalog (<code>FlutterEdgeAi.installModelFromCatalog(LiteRtLmModels.gemma4E2bIt.generic)</code>) with a cancellable <code>CancelToken</code> and <strong>Stop</strong> button, reads live OS RAM diagnostics, and displays the full <code>RouteInfo</code> audit trail (<code>policy</code>, <code>source</code>, <code>attempts</code>, <code>reason</code>) for every rural field scenario.
        </p>
        <h3>Complete file: <code>apps/flutter_app/lib/main.dart</code></h3>
      </div>
      <div className={"lang-fr"}>
        <p>
          Assemblons maintenant la console Flutter de production dans <code>apps/flutter_app/lib/main.dart</code>. Elle initialise Firebase et App Check, enregistre <code>LiteRtLmEngine()</code> dans <code>flutter_edge_ai</code>, télécharge Gemma 4 E2B depuis le catalogue officiel (<code>FlutterEdgeAi.installModelFromCatalog(LiteRtLmModels.gemma4E2bIt.generic)</code>) avec un <code>CancelToken</code> et un bouton <strong>Stop</strong>, lit la RAM OS en direct et affiche la piste d&apos;audit <code>RouteInfo</code> (<code>policy</code>, <code>source</code>, <code>attempts</code>, <code>reason</code>) pour chaque scénario terrain.
        </p>
        <h3>Fichier complet : <code>apps/flutter_app/lib/main.dart</code></h3>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/lib/main.dart"}
        lang={"DART"}
        code={"// lib/main.dart\nimport 'package:firebase_core/firebase_core.dart';\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:flutter_edge_ai_diagnostics/flutter_edge_ai_diagnostics.dart';\nimport 'package:flutter_edge_ai_litertlm/flutter_edge_ai_litertlm.dart';\nimport 'package:genkit_hybrid/genkit_hybrid.dart';\nimport 'package:material_ui/material_ui.dart';\n\nimport 'application/hybrid_ai_orchestrator.dart';\nimport 'data/firebase_ai_genkit_plugin.dart';\n\n// Generated by `flutterfire configure` in your workspace:\n// import 'firebase_options.dart';\n\nFuture<void> main() async {\n  WidgetsFlutterBinding.ensureInitialized();\n\n  // 1. Initialize Firebase & activate App Check before any cloud AI call.\n  // In your app, pass `options: DefaultFirebaseOptions.currentPlatform`.\n  await Firebase.initializeApp();\n  await activateFirebaseAppCheck();\n\n  // 2. Register the opt-in LiteRT-LM engine in `flutter_edge_ai`.\n  await FlutterEdgeAi.initialize(\n    inferenceEngines: const [LiteRtLmEngine()],\n  );\n\n  runApp(const HybridAiCodelabApp());\n}\n\nclass HybridAiCodelabApp extends StatelessWidget {\n  const HybridAiCodelabApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      title: 'Hybrid AI Field Router | genkit_hybrid',\n      debugShowCheckedModeBanner: false,\n      theme: ThemeData.dark(useMaterial3: true).copyWith(\n        scaffoldBackgroundColor: const Color(0xFF070A13),\n        colorScheme: const ColorScheme.dark(\n          primary: Color(0xFF00B0FF),\n          secondary: Color(0xFF02569B),\n          surface: Color(0xFF0F1424),\n        ),\n      ),\n      home: const HybridRouterConsoleScreen(),\n    );\n  }\n}\n\nclass HybridRouterConsoleScreen extends StatefulWidget {\n  const HybridRouterConsoleScreen({super.key});\n\n  @override\n  State<HybridRouterConsoleScreen> createState() =>\n      _HybridRouterConsoleScreenState();\n}\n\nclass _HybridRouterConsoleScreenState extends State<HybridRouterConsoleScreen> {\n  static const String _serverUrl = String.fromEnvironment(\n    'GENKIT_SERVER_URL',\n    defaultValue: 'http://10.0.2.2:3400/cooperativeQuotaAgentFlow',\n  );\n\n  late final HybridAiOrchestrator _orchestrator;\n  final TextEditingController _promptController = TextEditingController(\n    text:\n        'Farmer in Gulu reports yellow mosaic spots on cassava leaves after heavy rains. Give 3 offline field checks.',\n  );\n\n  bool _isOnline = true;\n  bool _hasCloudBudget = true;\n  bool _allowCloudConsent = true;\n  bool _containsStrictPii = false;\n  bool _requiresPrivilegedServer = false;\n  bool _isBusy = false;\n  bool _isDownloading = false;\n  bool _hasEdgeModel = false;\n  int? _downloadPct;\n  CancelToken? _downloadCancelToken;\n  MemorySnapshot? _memorySnapshot;\n  HybridExecutionOutcome? _lastOutcome;\n  String? _errorMessage;\n\n  @override\n  void initState() {\n    super.initState();\n    _orchestrator = HybridAiOrchestrator.production(\n      privilegedServerEndpoint: Uri.parse(_serverUrl),\n      isOnline: () => _isOnline,\n      hasCloudBudget: () => _hasCloudBudget,\n      availableMemoryBytesProvider: () => _memorySnapshot?.availableBytes,\n      confirmCloud: (CloudConsentRequest req) => _allowCloudConsent,\n    );\n    _hasEdgeModel = FlutterEdgeAi.hasActiveModel();\n    _refreshMemorySnapshot();\n  }\n\n  @override\n  void dispose() {\n    _downloadCancelToken?.cancel('Screen disposed');\n    _promptController.dispose();\n    _orchestrator.dispose();\n    super.dispose();\n  }\n\n  Future<void> _refreshMemorySnapshot() async {\n    final snapshot = await HybridAiOrchestrator.readOsMemorySnapshot();\n    if (!mounted) return;\n    setState(() => _memorySnapshot = snapshot);\n  }\n\n  Future<void> _installOnDeviceModel() async {\n    if (_isBusy) return;\n    final cancelToken = CancelToken();\n    _downloadCancelToken = cancelToken;\n\n    setState(() {\n      _isBusy = true;\n      _isDownloading = true;\n      _downloadPct = 0;\n      _errorMessage = null;\n    });\n    try {\n      if (!FlutterEdgeAi.hasActiveModel()) {\n        await FlutterEdgeAi.installModelFromCatalog(\n          LiteRtLmModels.gemma4E2bIt.generic,\n        )\n            .withProgress((int pct) {\n              if (mounted) setState(() => _downloadPct = pct);\n            })\n            .withCancelToken(cancelToken)\n            .install();\n      }\n      await _orchestrator.warmUp();\n      await _refreshMemorySnapshot();\n      if (mounted) setState(() => _hasEdgeModel = true);\n    } catch (e) {\n      if (!mounted) return;\n      if (CancelToken.isCancel(e)) {\n        setState(() => _errorMessage = 'Download stopped. Tap Install to resume.');\n      } else {\n        setState(() => _errorMessage = e.toString());\n      }\n    } finally {\n      if (identical(_downloadCancelToken, cancelToken)) {\n        _downloadCancelToken = null;\n      }\n      if (mounted) {\n        setState(() {\n          _isBusy = false;\n          _isDownloading = false;\n          _downloadPct = null;\n        });\n      }\n    }\n  }\n\n  void _stopDownload() {\n    if (!_isDownloading) return;\n    _downloadCancelToken?.cancel('Stopped by user');\n  }\n\n  Future<void> _dispatchPrompt() async {\n    setState(() {\n      _isBusy = true;\n      _errorMessage = null;\n    });\n    try {\n      await _refreshMemorySnapshot();\n      final outcome = await _orchestrator.execute(\n        prompt: _promptController.text,\n        containsStrictPii: _containsStrictPii,\n        requiresPrivilegedServer: _requiresPrivilegedServer,\n      );\n      if (!mounted) return;\n      setState(() => _lastOutcome = outcome);\n    } catch (e) {\n      if (!mounted) return;\n      setState(() => _errorMessage = e.toString());\n    } finally {\n      if (mounted) setState(() => _isBusy = false);\n    }\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    final freeMb = _memorySnapshot?.availableBytes != null\n        ? (_memorySnapshot!.availableBytes! ~/ (1024 * 1024))\n        : null;\n    final procMb = _memorySnapshot?.anonymousBytes != null\n        ? (_memorySnapshot!.anonymousBytes! ~/ (1024 * 1024))\n        : null;\n\n    return Scaffold(\n      appBar: AppBar(\n        title: const Text('Hybrid AI Field Router | genkit_hybrid'),\n        backgroundColor: const Color(0xFF0F1424),\n        actions: [\n          IconButton(\n            tooltip: 'Refresh OS memory diagnostics',\n            icon: const Icon(Icons.memory),\n            onPressed: _isBusy ? null : _refreshMemorySnapshot,\n          ),\n        ],\n      ),\n      body: ListView(\n        padding: const EdgeInsets.all(16),\n        children: [\n          Container(\n            padding: const EdgeInsets.all(12),\n            decoration: BoxDecoration(\n              color: const Color(0xFF0F1424),\n              border: Border.all(color: const Color(0xFF202B46)),\n              borderRadius: BorderRadius.circular(10),\n            ),\n            child: Text(\n              freeMb != null\n                  ? 'OS Diagnostics: $freeMb MiB available | Process footprint: ${procMb ?? 0} MiB'\n                  : 'OS Diagnostics: unavailable on this platform',\n            ),\n          ),\n          const SizedBox(height: 12),\n          Row(\n            children: [\n              Expanded(\n                child: OutlinedButton(\n                  onPressed: _isBusy ? null : _installOnDeviceModel,\n                  child: Text(\n                    _isDownloading\n                        ? (_downloadPct != null && _downloadPct! > 0\n                            ? '$_downloadPct%'\n                            : 'Starting...')\n                        : (_hasEdgeModel ? 'Warm Up' : 'Install Gemma'),\n                    maxLines: 1,\n                    softWrap: false,\n                  ),\n                ),\n              ),\n              if (_isDownloading) ...[\n                const SizedBox(width: 8),\n                OutlinedButton(\n                  onPressed: _stopDownload,\n                  child: const Text(\n                    'Stop',\n                    maxLines: 1,\n                    softWrap: false,\n                  ),\n                ),\n              ],\n            ],\n          ),\n          const SizedBox(height: 8),\n          SwitchListTile(\n            title: const Text('Network connectivity (online)'),\n            subtitle: const Text('Disable to simulate a rural dead zone'),\n            value: _isOnline,\n            onChanged: (v) => setState(() => _isOnline = v),\n          ),\n          SwitchListTile(\n            title: const Text('Daily USD cloud budget available'),\n            subtitle: const Text('Disable when prepaid cloud cap is reached'),\n            value: _hasCloudBudget,\n            onChanged: (v) => setState(() => _hasCloudBudget = v),\n          ),\n          SwitchListTile(\n            title: const Text('Allow cloud consent (confirmCloud)'),\n            subtitle: const Text('Refusing keeps heavy reports on-device'),\n            value: _allowCloudConsent,\n            onChanged: (v) => setState(() => _allowCloudConsent = v),\n          ),\n          SwitchListTile(\n            title: const Text('Strict local PII (policy: private)'),\n            subtitle: const Text('Patient or farmer ID never leaves the phone'),\n            value: _containsStrictPii,\n            onChanged: (v) => setState(() => _containsStrictPii = v),\n          ),\n          SwitchListTile(\n            title: const Text('Cooperative ledger action (Tier 2)'),\n            subtitle: const Text('Genkit Shelf server, fails closed offline'),\n            value: _requiresPrivilegedServer,\n            onChanged: (v) => setState(() => _requiresPrivilegedServer = v),\n          ),\n          const SizedBox(height: 8),\n          TextField(\n            controller: _promptController,\n            maxLines: 3,\n            decoration: const InputDecoration(\n              labelText: 'Field prompt payload',\n              border: OutlineInputBorder(),\n            ),\n          ),\n          const SizedBox(height: 12),\n          FilledButton(\n            onPressed: _isBusy ? null : _dispatchPrompt,\n            child: Text(\n              _isBusy ? 'Running...' : 'Run Prompt',\n              maxLines: 1,\n              softWrap: false,\n            ),\n          ),\n          if (_errorMessage != null) ...[\n            const SizedBox(height: 16),\n            Container(\n              padding: const EdgeInsets.all(14),\n              decoration: BoxDecoration(\n                color: const Color(0xFF2B1216),\n                border: Border.all(color: const Color(0xFFEF4444)),\n                borderRadius: BorderRadius.circular(10),\n              ),\n              child: SelectableText(_errorMessage!),\n            ),\n          ],\n          if (_lastOutcome != null) ...[\n            const SizedBox(height: 16),\n            Container(\n              padding: const EdgeInsets.all(16),\n              decoration: BoxDecoration(\n                color: const Color(0xFF171D32),\n                border: Border.all(color: const Color(0xFF00B0FF)),\n                borderRadius: BorderRadius.circular(12),\n              ),\n              child: Column(\n                crossAxisAlignment: CrossAxisAlignment.start,\n                children: [\n                  Text(\n                    _lastOutcome!.tierLabel,\n                    style: const TextStyle(\n                      fontWeight: FontWeight.bold,\n                      fontSize: 16,\n                      color: Color(0xFF00B0FF),\n                    ),\n                  ),\n                  const SizedBox(height: 6),\n                  Text('Latency: ${_lastOutcome!.latencyMs} ms'),\n                  if (_lastOutcome!.route != null) ...[\n                    Text('Policy: ${_lastOutcome!.route!.policy}'),\n                    Text('Source: ${_lastOutcome!.route!.source.name}'),\n                    Text(\n                      'Attempts: ${_lastOutcome!.route!.attempts.join(\" -> \")}',\n                    ),\n                    if (_lastOutcome!.route!.reason != null)\n                      Text('Reason: ${_lastOutcome!.route!.reason}'),\n                  ],\n                  const Divider(height: 24),\n                  SelectableText(_lastOutcome!.text),\n                ],\n              ),\n            ),\n          ],\n        ],\n      ),\n    );\n  }\n}"}
      />
    </>
  );
}

function Step8() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. End-to-end verification &amp; 8 deterministic unit tests</h3>
        <p>
          Production code in <code>lib/</code> contains zero mock stubs. Instead, <code>test/hybrid_ai_orchestrator_test.dart</code> injects lightweight test-only <code>GenkitPlugin</code> doubles directly into the real <code>defineHybridRouter</code> to prove all 8 routing, budget, privacy, and security invariants without hitting live network quotas:
        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Vérification de bout en bout et 8 tests unitaires déterministes</h3>
        <p>
          Le code de production dans <code>lib/</code> ne contient aucun bouchon simulé. À la place, <code>test/hybrid_ai_orchestrator_test.dart</code> injecte des doubles <code>GenkitPlugin</code> réservés aux tests directement dans le vrai <code>defineHybridRouter</code> afin de prouver les 8 invariants de routage, budget, confidentialité et sécurité sans consommer de quota réseau :
        </p>
      </div>
      <CodeWindow
        filename={"apps/flutter_app/test/hybrid_ai_orchestrator_test.dart"}
        lang={"DART"}
        code={"// test/hybrid_ai_orchestrator_test.dart\nimport 'package:genkit/plugin.dart';\nimport 'package:genkit_hybrid/genkit_hybrid.dart';\nimport 'package:test/test.dart';\nimport 'package:hybrid_ai_router_codelab/application/hybrid_ai_orchestrator.dart';\nimport 'package:hybrid_ai_router_codelab/data/privileged_server_gateway.dart';\n\n/// Test-only fake Genkit plugin so `lib/` stays 100% free of mock stubs.\nclass _FakeModelPlugin extends GenkitPlugin {\n  _FakeModelPlugin({\n    required this.name,\n    required this.handler,\n  });\n\n  @override\n  final String name;\n  final Future<String> Function(String prompt) handler;\n  int callCount = 0;\n\n  ModelRef<void> ref(String modelName) => modelRef<void>('$name/$modelName');\n\n  @override\n  Action? resolve(ActionType actionType, String actionName) {\n    if (actionType != ActionType.model) return null;\n    final fullName =\n        actionName.startsWith('$name/') ? actionName : '$name/$actionName';\n    return Model<void>(\n      name: fullName,\n      fn: (ModelRequest request, _) async {\n        callCount++;\n        final text = request.messages\n            .where((m) => m.role == Role.user)\n            .expand((m) => m.content)\n            .where((p) => p.isText)\n            .map((p) => p.text ?? '')\n            .join();\n        final reply = await handler(text);\n        return ModelResponse(\n          finishReason: FinishReason.stop,\n          message: Message(\n            role: Role.model,\n            content: [TextPart(text: reply)],\n          ),\n        );\n      },\n    );\n  }\n}\n\nvoid main() {\n  test('Routes rural offline requests strictly to on-device target', () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge:$p',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('model'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/cooperativeQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => false,\n    );\n\n    final res = await orchestrator.execute(prompt: 'Diagnose cassava leaf.');\n    expect(res.text, equals('edge:Diagnose cassava leaf.'));\n    expect(res.route?.target, equals(kOnDevice));\n    expect(res.route?.rule, equals('offline'));\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Exhausted daily USD cloud budget pins long prompts strictly to on-device',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge-budget-cap',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud-charged:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('model'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/cooperativeQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n      hasCloudBudget: () => false,\n      shortPromptMaxChars: 10,\n    );\n\n    final res = await orchestrator.execute(\n      prompt: 'Full seasonal district harvest report exceeding ten characters.',\n    );\n    expect(res.text, equals('edge-budget-cap'));\n    expect(res.route?.target, equals(kOnDevice));\n    expect(res.route?.rule, equals('daily-cloud-budget'));\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Strict PII policy never falls back to cloud even if on-device fails',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (_) async => throw GenkitException(\n        'Model not installed',\n        status: StatusCode.unavailable,\n      ),\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud-leaked:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('model'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/cooperativeQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n    );\n\n    await expectLater(\n      () => orchestrator.execute(\n        prompt: 'Patient ID #9482 prenatal triage notes',\n        containsStrictPii: true,\n      ),\n      throwsA(\n        isA<GenkitException>().having(\n          (e) => e.status,\n          'status',\n          equals(StatusCode.unavailable),\n        ),\n      ),\n    );\n    expect(edge.callCount, equals(1));\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Falls back from cloud to on-device on transient 3G UNAVAILABLE error',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge-fallback',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (_) async => throw GenkitException(\n        'Transient mobile network timeout',\n        status: StatusCode.unavailable,\n      ),\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('model'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/cooperativeQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n      shortPromptMaxChars: 20,\n    );\n\n    final res = await orchestrator.execute(\n      prompt: 'Multi-village district outbreak synthesis exceeding 20 chars.',\n    );\n    expect(res.text, equals('edge-fallback'));\n    expect(res.route?.target, equals(kOnDevice));\n    expect(res.route?.attempts, equals([kCloud, kOnDevice]));\n  });\n\n  test('Refusing confirmCloud keeps prefer(cloud) request on-device', () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge-after-refusal',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('model'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/cooperativeQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n      shortPromptMaxChars: 10,\n      confirmCloud: (_) => false,\n    );\n\n    final res = await orchestrator.execute(\n      prompt: 'Long cooperative report that would normally prefer cloud.',\n    );\n    expect(res.text, equals('edge-after-refusal'));\n    expect(res.route?.target, equals(kOnDevice));\n    expect(res.route?.source, equals(RouteSource.consentRefused));\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Privileged cooperative ledger fails closed when offline (never hits edge)',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge:$p',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('model'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/cooperativeQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => false,\n    );\n\n    await expectLater(\n      () => orchestrator.execute(\n        prompt: 'Approve 50,000 token seed-voucher quota for Gulu Cooperative.',\n        requiresPrivilegedServer: true,\n        coopId: 'coop-gulu-agro-01',\n      ),\n      throwsA(isA<PrivilegedOfflineException>()),\n    );\n    expect(edge.callCount, equals(0));\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Direct call to cloud proxy bypassing HybridRouter fails with PERMISSION_DENIED',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge:$p',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (p) async => 'cloud:$p',\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('model'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/cooperativeQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n    );\n\n    final bypassed = await orchestrator.ai.generate(\n      model: modelRef<void>('hybrid-router/$kCloud'),\n      prompt: 'Attempt direct cloud bypass',\n    );\n    expect(bypassed.finishReason, equals(FinishReason.failed));\n    expect(\n      (bypassed.cause as GenkitException).status,\n      equals(StatusCode.permissionDenied),\n    );\n    expect(cloud.callCount, equals(0));\n  });\n\n  test('Permanent cloud config error (PERMISSION_DENIED) does not silently fall back',\n      () async {\n    final edge = _FakeModelPlugin(\n      name: 'fake-edge',\n      handler: (p) async => 'edge:$p',\n    );\n    final cloud = _FakeModelPlugin(\n      name: 'fake-cloud',\n      handler: (_) async => throw GenkitException(\n        'Firebase AI Logic API not enabled',\n        status: StatusCode.permissionDenied,\n      ),\n    );\n\n    final orchestrator = HybridAiOrchestrator(\n      onDevicePlugin: edge,\n      onDeviceModel: edge.ref('model'),\n      cloudPlugin: cloud,\n      cloudModel: cloud.ref('gemini-flash-latest'),\n      privilegedServer: PrivilegedServerGateway(\n        flowEndpoint: Uri.parse('http://localhost:3400/cooperativeQuotaAgentFlow'),\n        idTokenProvider: () async => 'test-token',\n        customInvoker: (input, headers) async => 'server-ok',\n      ),\n      isOnline: () => true,\n      shortPromptMaxChars: 10,\n    );\n\n    await expectLater(\n      () => orchestrator.execute(\n        prompt: 'Long synthesis prompt routed to cloud.',\n      ),\n      throwsA(\n        isA<GenkitException>().having(\n          (e) => e.status,\n          'status',\n          equals(StatusCode.permissionDenied),\n        ),\n      ),\n    );\n    expect(cloud.callCount, equals(1));\n    expect(edge.callCount, equals(0));\n  });\n}"}
      />
      <div className={"lang-en"}>
        <p>Run static analysis on both packages, smoke-test the Shelf server, and execute all 8 tests:</p>
      </div>
      <div className={"lang-fr"}>
        <p>Lancez l&apos;analyse statique sur les deux paquets, vérifiez le serveur Shelf et exécutez les 8 tests :</p>
      </div>
      <CodeWindow
        filename={"Terminal | Analyze server & client + run all 8 unit tests"}
        lang={"SHELL"}
        code={"# 1. Verify the Tier 2 Genkit Dart + Shelf server\ncd hybrid_ai_workspace/packages/agent_server\ndart pub get\ndart analyze\n# Launch locally (set GEMINI_API_KEY first):\n# export GEMINI_API_KEY=\"YOUR_GEMINI_API_KEY\"\n# dart run bin/server.dart\n\n# 2. Verify the Flutter app (0 warnings) and run all 8 genkit_hybrid unit tests\ncd ../../apps/flutter_app\nflutter pub get\nflutter analyze\nflutter test --reporter expanded"}
      />
      <div className={"lang-en"}>
        <h3>2. Key engineering takeaways</h3>
        <ol>
          <li>
            <strong>Isolate cloud plugins inside <code>genkit_hybrid</code>:</strong> Never attach cloud plugins or a default model to your app&apos;s root <code>Genkit</code> instance; let <code>defineHybridRouter</code> enforce policies once per tool loop and reject bypasses with <code>PERMISSION_DENIED</code>.
          </li>
          <li>
            <strong>Pair deterministic African field guards with free on-device inference:</strong> Combine <code>RouteRule.offline</code>, daily USD budget caps, real OS RAM headroom via <code>flutter_edge_ai_diagnostics</code>, and <code>RouteRule.inputSize</code> so local-currency field ops stay resilient and affordable.
          </li>
          <li>
            <strong>Separate transient 3G drops from permanent cloud errors:</strong> Let <code>UNAVAILABLE</code> / <code>DEADLINE_EXCEEDED</code> / <code>RESOURCE_EXHAUSTED</code> degrade smoothly to <code>flutter_edge_ai</code>, while <code>InvalidApiKey</code> and <code>ServiceApiNotEnabled</code> surface as <code>StatusCode.permissionDenied</code> with zero silent fallback.
          </li>
          <li>
            <strong>Never fall back privileged cooperative mutations to Edge:</strong> Keep voucher approvals and quota ledgers on Tier 2 (<code>genkit_shelf</code> + verified Bearer auth) and fail closed offline with <code>PrivilegedOfflineException</code>.
          </li>
          <li>
            <strong>Use the <code>genkit_flutter_edge_ai ^0.13.0</code> role-based API:</strong> Configure <code>maxTokens</code> and <code>preferredBackend</code> once inside <code>flutterEdgeAi(model: ...)</code>, pre-warm via <code>edgeAiPlugin.warmUp</code>, install from catalog with a <code>CancelToken</code>, and guard local context with <code>trimContext(maxInputTokens: 1024)</code>.
          </li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Points clés à retenir</h3>
        <ol>
          <li>
            <strong>Isoler les plugins Cloud dans <code>genkit_hybrid</code> :</strong> N&apos;attachez jamais de plugin Cloud ni de modèle par défaut à l&apos;instance <code>Genkit</code> principale ; laissez <code>defineHybridRouter</code> décider une seule fois par boucle d&apos;outils et rejeter tout contournement avec <code>PERMISSION_DENIED</code>.
          </li>
          <li>
            <strong>Combiner gardes terrain africains et inférence embarquée gratuite :</strong> Associez <code>RouteRule.offline</code>, plafond quotidien USD, lecture réelle de la RAM OS via <code>flutter_edge_ai_diagnostics</code> et <code>RouteRule.inputSize</code> pour des opérations terrain résilientes et économiquement viables.
          </li>
          <li>
            <strong>Distinguer coupures 3G transitoires et erreurs Cloud permanentes :</strong> Laissez <code>UNAVAILABLE</code>, <code>DEADLINE_EXCEEDED</code> et <code>RESOURCE_EXHAUSTED</code> basculer vers <code>flutter_edge_ai</code>, tandis que <code>InvalidApiKey</code> et <code>ServiceApiNotEnabled</code> remontent en <code>StatusCode.permissionDenied</code> sans repli silencieux.
          </li>
          <li>
            <strong>Ne jamais replier une mutation de coopérative vers l&apos;Edge :</strong> Conservez bons de semences et registres de quotas sur le Niveau 2 (<code>genkit_shelf</code> + jeton Bearer vérifié) et bloquez proprement hors ligne avec <code>PrivilegedOfflineException</code>.
          </li>
          <li>
            <strong>Utiliser l&apos;API par rôle de <code>genkit_flutter_edge_ai ^0.13.0</code> :</strong> Déclarez <code>maxTokens</code> et <code>preferredBackend</code> dans le chargeur <code>flutterEdgeAi(model: ...)</code>, préchauffez via <code>edgeAiPlugin.warmUp</code>, téléchargez depuis le catalogue avec un <code>CancelToken</code> et protégez le contexte local avec <code>trimContext(maxInputTokens: 1024)</code>.
          </li>
        </ol>
      </div>
      <div className={"lang-en"}>
        <h3>3. Official documentation, inspiration &amp; further resources</h3>
        <ul>
          <li>
            <a href={"https://medium.com/@denisov.shureg/hybrid-ai-in-flutter-routing-between-on-device-and-cloud-models-954da8f25373"} target={"_blank"} rel={"noopener noreferrer"}>Hybrid AI in Flutter: Routing Between On-Device and Cloud Models (Sasha Denisov)</a>: Original reference article that inspired the hybrid routing architecture in this codelab.
          </li>
          <li>
            <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>package:flutter_edge_ai</code> on pub.dev</a>: Official on-device AI runtime for Flutter (LiteRT-LM, catalog installer, <code>CancelToken</code>).
          </li>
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
            <a href={"https://firebase.google.com/docs/ai-logic/get-started"} target={"_blank"} rel={"noopener noreferrer"}>Firebase AI Logic Official Documentation</a>: Flutter integration and Gemini Developer API provisioning.
          </li>
          <li>
            <a href={"https://firebase.google.com/docs/app-check"} target={"_blank"} rel={"noopener noreferrer"}>Firebase App Check Documentation</a>: Play Integrity and App Attest setup.
          </li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Documentation officielle, inspiration et ressources</h3>
        <ul>
          <li>
            <a href={"https://medium.com/@denisov.shureg/hybrid-ai-in-flutter-routing-between-on-device-and-cloud-models-954da8f25373"} target={"_blank"} rel={"noopener noreferrer"}>Hybrid AI in Flutter: Routing Between On-Device and Cloud Models (Sasha Denisov)</a> : Article de référence original qui a inspiré l&apos;architecture de routage hybride de ce codelab.
          </li>
          <li>
            <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}><code>package:flutter_edge_ai</code> sur pub.dev</a> : Runtime officiel d&apos;IA embarquée pour Flutter (LiteRT-LM, catalogue de modèles, <code>CancelToken</code>).
          </li>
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
        titleEn={"Codelab complete | Production hybrid AI for African field apps"}
        titleFr={"Codelab terminé | IA hybride de production pour le terrain africain"}
      >
        <p className={"lang-en"}>
          Built by <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Founder @ <MusanTekWordmark /> &amp; Founder of <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
        </p>
        <p className={"lang-fr"}>
          Conçu par <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Fondateur @ <MusanTekWordmark /> et Fondateur de <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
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
      titleEn: "African field context & goals",
      titleFr: "Contexte terrain africain et objectifs",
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
      titleEn: "Tier 2: Cooperative Shelf server",
      titleFr: "Niveau 2 : Serveur coopérative Shelf",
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
      titleEn: "8 unit tests & takeaways",
      titleFr: "8 tests unitaires et points clés",
      time: "6m",
    },
  ],
  steps: [
    {
      index: 0,
      duration: 5,
      stepMetaEn: "Step 1 of 8 | African field context & prerequisites",
      stepMetaFr: "Étape 1 sur 8 | Contexte terrain africain et prérequis",
      titleEn: "Hybrid AI in Flutter with genkit_hybrid, Firebase AI Logic & flutter_edge_ai",
      titleFr: "IA hybride sur Flutter avec genkit_hybrid, Firebase AI Logic et flutter_edge_ai",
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
      titleEn: "Project setup, official flutter_edge_ai SDKs & Android minSdk 30 / iOS config",
      titleFr: "Initialisation du projet, SDKs officiels flutter_edge_ai et Android minSdk 30 / iOS",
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
      titleEn: "Tier 1 | Wrapping firebase_ai & App Check in an isolated GenkitPlugin",
      titleFr: "Niveau 1 | Encapsuler firebase_ai et App Check dans un GenkitPlugin isolé",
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
      stepMetaEn: "Step 5 of 8 | Tier 2: Privileged cooperative server",
      stepMetaFr: "Étape 5 sur 8 | Niveau 2 : Serveur privilégié de coopérative",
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
      titleEn: "Orchestrating Cloud, flutter_edge_ai & OS diagnostics with genkit_hybrid",
      titleFr: "Orchestrer Cloud, flutter_edge_ai et diagnostics OS avec genkit_hybrid",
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
      titleEn: "Wiring Firebase, catalog install with Stop button & live RouteInfo console",
      titleFr: "Câbler Firebase, installation catalogue avec Stop et console RouteInfo",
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
      stepMetaEn: "Step 8 of 8 | Verification, 8 unit tests & resources",
      stepMetaFr: "Étape 8 sur 8 | Vérification, 8 tests unitaires et ressources",
      titleEn: "Proving every routing invariant with 8 unit tests & takeaways",
      titleFr: "Prouver chaque invariant par 8 tests unitaires et points clés",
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
