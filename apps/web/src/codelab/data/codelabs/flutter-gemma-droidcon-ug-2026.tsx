import { FlutterFireCampWordmark, MusanTekWordmark } from "@repo/ui";
import { Bilingual } from "@/codelab/components/Bilingual";
import { Callout } from "@/codelab/components/Callout";
import { CodeWindow } from "@/codelab/components/CodeWindow";
import type { CodelabDefinition } from "./types";

function Step1() {
  return (
    <>
      <p className={"lang-en"}>
        Welcome to the official companion codelab for <strong>&quot;On-Device AI with Flutter &amp; Gemma: Building Offline-First AI Mobile Apps for Africa&quot;</strong> presented at <strong>droidCon Uganda 2026</strong> in Kampala.
      </p>
      <p className={"lang-fr"}>
        Bienvenue dans le codelab officiel de la session <strong>&quot;On-Device AI with Flutter &amp; Gemma: Building Offline-First AI Mobile Apps for Africa&quot;</strong> présentée au <strong>droidCon Uganda 2026</strong> à Kampala.
      </p>
      <Callout
        variant={"info"}
        iconName={"info"}
        titleEn={"Ecosystem evolution: flutter_gemma is now flutter_edge_ai"}
        titleFr={"Évolution de l'écosystème : flutter_gemma devient flutter_edge_ai"}
      >
        <p className={"lang-en"}>
          The package has officially transitioned from <code>flutter_gemma</code> to <strong><code>flutter_edge_ai</code></strong> (paired with opt-in engines such as <code>flutter_edge_ai_litertlm</code>, <code>flutter_edge_ai_llama</code>, <code>flutter_edge_ai_onnx</code>, and <code>flutter_edge_ai_builtin_ai</code>). All code in this codelab is compiled, analyzed at zero issues, and verified on physical Android hardware against <code>flutter_edge_ai ^2.9.3</code> and <code>flutter_edge_ai_litertlm ^1.24.1</code>.
        </p>
        <p className={"lang-fr"}>
          Le package a officiellement évolué de <code>flutter_gemma</code> vers <strong><code>flutter_edge_ai</code></strong> (associé aux moteurs modulaires <code>flutter_edge_ai_litertlm</code>, <code>flutter_edge_ai_llama</code>, <code>flutter_edge_ai_onnx</code> et <code>flutter_edge_ai_builtin_ai</code>). Tout le code de ce codelab est compilé, validé à zéro avertissement et testé sur matériel Android physique avec <code>flutter_edge_ai ^2.9.3</code> et <code>flutter_edge_ai_litertlm ^1.24.1</code>.
        </p>
      </Callout>
      <Callout
        variant={"info"}
        iconName={"info"}
        titleEn={"Field-tested architecture from Gemmea"}
        titleFr={"Architecture éprouvée sur le terrain avec Gemmea"}
      >
        <p className={"lang-en"}>
          This architecture comes from <strong>Gemmea</strong> (<em>Gemma</em> + <em>Mmea</em>, Kiswahili for &quot;plant/crop&quot;), 1st Place winner at <strong>GDG on Campus UCB Build with Gemma 2026</strong>.
        </p>
        <p className={"lang-fr"}>
          Cette architecture provient de <strong>Gemmea</strong> (<em>Gemma</em> + <em>Mmea</em>, qui signifie « plante/culture » en kiswahili), lauréat du <strong>1er Prix au hackathon GDG on Campus UCB Build with Gemma 2026</strong>.
        </p>
      </Callout>
      <h3><Bilingual en={'1. Context & the "Why"'} fr={"1. Contexte et pourquoi"} /></h3>
      <ol className={"lang-en"}>
        <li><strong>The connectivity reality:</strong> Users frequently lose cellular coverage outside Kampala toward Gulu, Mbarara, or across the border into rural Kivu.</li>
        <li><strong>The unit economics trap:</strong> Paying recurring Cloud LLM API bills in <strong>USD</strong> while users earn in <strong>UGX</strong> or <strong>CDF</strong> (and rely on prepaid data bundles) does not scale for rural consumer apps.</li>
        <li><strong>The hardware boundary:</strong> Unoptimized models, repeated reloads, and leaked native sessions quickly trigger Android&apos;s Low Memory Killer (<code>lmkd</code>) on mid-range smartphones.</li>
      </ol>
      <ol className={"lang-fr"}>
        <li><strong>La réalité de la connectivité :</strong> Les utilisateurs perdent régulièrement le signal dès qu&apos;ils quittent Kampala vers Gulu, Mbarara ou les zones rurales du Kivu.</li>
        <li><strong>Le piège économique des API Cloud :</strong> Payer des factures d&apos;API LLM en <strong>USD</strong> alors que les utilisateurs paient en <strong>UGX</strong> ou <strong>CDF</strong> (avec des forfaits data prépayés) compromet la viabilité économique.</li>
        <li><strong>La limite matérielle :</strong> Des modèles mal dimensionnés, rechargés inutilement ou des sessions natives non fermées déclenchent immédiatement le Low Memory Killer d&apos;Android (<code>lmkd</code>) sur les smartphones milieu de gamme.</li>
      </ol>
      <h3><Bilingual en={"2. Learning goals & what you will build"} fr={"2. Objectifs et ce que vous allez construire"} /></h3>
      <ul className={"lang-en"}>
        <li>Configure <code>flutter_edge_ai ^2.9.3</code>, <code>flutter_edge_ai_litertlm ^1.24.1</code>, and <code>flutter_edge_ai_diagnostics ^0.6.1</code> on Android (<code>minSdk = 30</code>) and iOS (<code>15.0+</code>).</li>
        <li>Install the commit-pinned Apache 2.0 <code>gemma-4-E2B-it.litertlm</code> build (2.59 GB) via <code>installModelFromCatalog</code> (resumable downloads) or offline sideloading (<code>fromFile</code>).</li>
        <li>Avoid expensive model reloads and native FFI concurrency races with <code>GemmaEngineManager</code> (unified <code>2048</code>-token context, strict FIFO queue, explicit FP16 GPU fallback).</li>
        <li>Downsample camera photos to <code>512px</code> on the longest edge with automatic EXIF orientation handling, immediate native disposal (<code>image</code> &amp; <code>codec</code>), and Early-Exit guardrails.</li>
        <li>Ground local answers with zero neural embedding RAM overhead using disk-backed <strong>SQLite FTS5 + BM25 Local RAG</strong> (proper prefix syntax <code>&quot;term&quot;*</code>, porter stemming, and full FTS triggers).</li>
        <li>Preserve native KV-cache across turns with a persistent <code>InferenceChat</code> and execute <strong>real on-device Function Calling</strong> via <code>generateChatResponseWithTools</code> backed by reliable SQLite <code>UPSERT</code>s.</li>
        <li>Understand the big picture behind compact specialized SLMs, distillation, and quantization as pursued by <strong>SautiLM Research</strong> for lower-RAM African deployments.</li>
      </ul>
      <ul className={"lang-fr"}>
        <li>Configurer <code>flutter_edge_ai ^2.9.3</code>, <code>flutter_edge_ai_litertlm ^1.24.1</code> et <code>flutter_edge_ai_diagnostics ^0.6.1</code> sur Android (<code>minSdk = 30</code>) et iOS (<code>15.0+</code>).</li>
        <li>Installer le build Apache 2.0 épinglé par commit <code>gemma-4-E2B-it.litertlm</code> (2,59 Go) via <code>installModelFromCatalog</code> (téléchargement avec reprise) ou par transfert hors ligne (<code>fromFile</code>).</li>
        <li>Éviter les rechargements destructifs du modèle et les accès FFI concurrents grâce à <code>GemmaEngineManager</code> (contexte unifié à <code>2 048</code> tokens, file FIFO stricte, repli GPU FP16 explicite).</li>
        <li>Réduire les photos caméra à <code>512px</code> sur le grand côté avec correction EXIF automatique, libération native immédiate (<code>image</code> et <code>codec</code>) et garde-fou Early-Exit.</li>
        <li>Ancrer les réponses locales sans surcoût RAM d&apos;embeddings neuronaux grâce au <strong>RAG local SQLite FTS5 + BM25</strong> sur disque (syntaxe préfixe <code>&quot;term&quot;*</code>, stemming porter et triggers FTS complets).</li>
        <li>Conserver le cache KV natif entre les tours grâce à un <code>InferenceChat</code> persistant et exécuter un <strong>vrai Function Calling embarqué</strong> via <code>generateChatResponseWithTools</code> avec <code>UPSERT</code> SQLite fiable.</li>
        <li>Comprendre la vue d&apos;ensemble des SLM spécialisés compacts, de la distillation et de la quantization menés avec <strong>SautiLM Research</strong> pour les appareils plus contraints en Afrique.</li>
      </ul>
      <h3><Bilingual en={"3. Prerequisites & system requirements"} fr={"3. Prérequis et configuration système"} /></h3>
      <div className={"table-responsive lang-en"}>
        <table className={"codelab-table"}>
          <thead>
            <tr>
              <th>Requirement</th>
              <th>Minimum / recommended specification</th>
              <th>Why it is required</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Flutter &amp; Dart SDK</strong></td>
              <td><strong>Dart 3.13.0+</strong> (Flutter 3.47+ stable)</td>
              <td>Required by <code>flutter_edge_ai ^2.9.3</code>, <code>material_ui</code>, and Dart Native Asset hooks.</td>
            </tr>
            <tr>
              <td><strong>Java Development Kit</strong></td>
              <td><strong>JDK 17</strong> (bundled with Android Studio)</td>
              <td>Required by Android Gradle Plugin (AGP 8+) to build the APK/AAB.</td>
            </tr>
            <tr>
              <td><strong>Android SDK</strong></td>
              <td><code>compileSdk 35+</code> and <strong><code>minSdk = 30</code></strong> (Android 11+)</td>
              <td><code>flutter_edge_ai_litertlm</code> native LiteRT-LM binaries require Android API 30+ and <code>arm64-v8a</code>.</td>
            </tr>
            <tr>
              <td><strong>Target device</strong></td>
              <td><strong>Physical 64-bit ARM (<code>arm64-v8a</code>) phone</strong> with <strong>4 GB to 8 GB+ RAM</strong> and <strong>4.0 GB+ free storage</strong></td>
              <td><code>gemma-4-E2B-it.litertlm</code> weighs <strong>2.59 GB (2 468 MiB)</strong> on disk. For 2 GB to 3 GB Android Go handsets, target a smaller 270M-1B SLM (see Step 8).</td>
            </tr>
            <tr>
              <td><strong>iOS (optional)</strong></td>
              <td>Xcode + <strong>iOS 15.0+</strong> physical device</td>
              <td>Requires <code>use_frameworks! :linkage =&gt; :static</code> and extended virtual addressing entitlements.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={"table-responsive lang-fr"}>
        <table className={"codelab-table"}>
          <thead>
            <tr>
              <th>Composant</th>
              <th>Spécification minimale / recommandée</th>
              <th>Pourquoi c&apos;est requis</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>SDK Flutter et Dart</strong></td>
              <td><strong>Dart 3.13.0+</strong> (Flutter 3.47+ stable)</td>
              <td>Requis par <code>flutter_edge_ai ^2.9.3</code>, <code>material_ui</code> et les hooks d&apos;assets natifs Dart.</td>
            </tr>
            <tr>
              <td><strong>Java Development Kit</strong></td>
              <td><strong>JDK 17</strong> (fourni avec Android Studio)</td>
              <td>Requis par Android Gradle Plugin (AGP 8+) pour compiler l&apos;APK/AAB.</td>
            </tr>
            <tr>
              <td><strong>SDK Android</strong></td>
              <td><code>compileSdk 35+</code> et <strong><code>minSdk = 30</code></strong> (Android 11+)</td>
              <td>Les binaires natifs LiteRT-LM de <code>flutter_edge_ai_litertlm</code> exigent Android API 30+ et <code>arm64-v8a</code>.</td>
            </tr>
            <tr>
              <td><strong>Appareil cible</strong></td>
              <td><strong>Smartphone physique ARM 64-bit (<code>arm64-v8a</code>)</strong> avec <strong>4 Go à 8 Go+ de RAM</strong> et <strong>4,0 Go+ d&apos;espace libre</strong></td>
              <td>Le fichier <code>gemma-4-E2B-it.litertlm</code> pèse réellement <strong>2,59 Go (2 468 Mio)</strong> sur disque. Pour les appareils Android Go 2-3 Go, ciblez un SLM plus léger 270M-1B (Étape 8).</td>
            </tr>
            <tr>
              <td><strong>iOS (optionnel)</strong></td>
              <td>Xcode + appareil physique <strong>iOS 15.0+</strong></td>
              <td>Nécessite <code>use_frameworks! :linkage =&gt; :static</code> et les entitlements d&apos;adressage virtuel étendu.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <CodeWindow
        filename={"Terminal | Pre-flight environment check"}
        lang={"BASH / POWERSHELL"}
        code={"# 1. Verify Flutter (3.47+), Dart (>= 3.13.0), Android toolchain & JDK 17\nflutter doctor -v\n\n# 2. Verify your physical 64-bit ARM Android phone is connected with USB Debugging enabled\nflutter devices"}
      />
    </>
  );
}

function Step2() {
  return (
    <>
      <p className={"lang-en"}>
        Smallholder farmers across Uganda, DRC, Rwanda, and Burundi face severe crop losses from <strong>Cassava Mosaic Disease (CMD)</strong>, <strong>Banana Bacterial Wilt (BXW / Kayovu)</strong>, and <strong>Maize Rust</strong>. Gemmea combines three local subsystems so diagnosis works in Airplane Mode:
      </p>
      <p className={"lang-fr"}>
        Les petits exploitants agricoles en Ouganda, en RDC, au Rwanda et au Burundi subissent d&apos;importantes pertes dues à la <strong>Mosaïque du Manioc (CMD)</strong>, au <strong>Flétrissement Bactérien du Bananier (BXW / Kayovu)</strong> et à la <strong>Rouille du Maïs</strong>. Gemmea réunit trois sous-systèmes locaux pour fonctionner en Mode Avion :
      </p>
      <CodeWindow
        filename={"Gemmea Offline-First Pipeline"}
        lang={"ARCHITECTURE"}
        code={"[ Farmer / User in the Field (Airplane Mode ON) ]\n       |\n       +-- 1. Captures Leaf Photo OR Asks Question\n       v\n+----------------------------------------------------------------------+\n| 1. LOCAL RAG ENGINE (SQLite FTS5 + BM25 Ranking)                     |\n| - Indexes FAO & IITA agronomic manuals with porter + diacritics fold |\n| - Prefix matching (\"term\"*) + full INSERT/UPDATE/DELETE FTS triggers |\n| - Irrigation calendar table with UNIQUE event_date UPSERT support    |\n+------------------------------+---------------------------------------+\n                               | 2. Injects Grounding Context per Turn\n                               v\n+----------------------------------------------------------------------+\n| 2. ON-DEVICE ENGINE (flutter_edge_ai 2.9 + LiteRT-LM Runtime)        |\n| - GemmaEngineManager: Single unified 2048-token model + FIFO queue   |\n| - Vision VLM: 512px EXIF-safe codec + openSession() + close()        |\n| - Persistent Chat: openChat() preserves KV-cache & Tool Calling loop |\n+------------------------------+---------------------------------------+\n                               | 3. Streams Sanitized Text & Tool Calls\n                               v\n+----------------------------------------------------------------------+\n| 3. FLUTTER UI & OS DIAGNOSTICS                                       |\n| - Targeted LaTeX sanitizer ($NaHCO_3$ -> plain text, preserves $5)   |\n| - Real on-device Tool Calling (persisted SQLite calendar UPSERT)     |\n| - Real OS memory telemetry via flutter_edge_ai_diagnostics           |\n+----------------------------------------------------------------------+"}
      />
      <h3><Bilingual en={"1. Create the Flutter project & minimal file structure"} fr={"1. Créer le projet Flutter et l'arborescence minimale"} /></h3>
      <CodeWindow
        filename={"Terminal | Create project & folders (macOS / Linux / Git Bash)"}
        lang={"BASH"}
        code={"flutter create --org com.gemmea gemmea\ncd gemmea\nmkdir -p lib/core/services lib/core/utils lib/data/datasources lib/data/repositories"}
      />
      <CodeWindow
        filename={"Terminal | Create project & folders (Windows PowerShell)"}
        lang={"POWERSHELL"}
        code={"flutter create --org com.gemmea gemmea\ncd gemmea\nNew-Item -ItemType Directory -Force -Path lib/core/services, lib/core/utils, lib/data/datasources, lib/data/repositories"}
      />
      <CodeWindow
        filename={"Minimal runnable project structure (6 complete files)"}
        lang={"TREE"}
        code={"lib/\n|-- core/\n|   |-- services/\n|   |   `-- gemma_engine_manager.dart    # Step 4: Unified Model Config & FIFO Queue\n|   `-- utils/\n|       `-- text_sanitizer.dart          # Step 7: Currency-Safe LaTeX Sanitizer\n|-- data/\n|   |-- datasources/\n|   |   |-- gemma_local_source.dart      # Step 5: 512px EXIF-Safe Vision VLM\n|   |   `-- sqlite_helper.dart           # Step 6: SQLite FTS5 + BM25 + Calendar UPSERT\n|   `-- repositories/\n|       `-- chat_repository_impl.dart    # Steps 3 & 7: Catalog Install + Persistent Chat\n`-- main.dart                            # Step 9: Minimal Runnable App + OS Diagnostics"}
      />
      <h3><Bilingual en={<>2. Replace <code>pubspec.yaml</code> &amp; fetch packages</>} fr={<>2. Remplacer <code>pubspec.yaml</code> et installer les paquets</>} /></h3>
      <CodeWindow
        filename={"pubspec.yaml"}
        lang={"YAML"}
        code={"name: gemmea\ndescription: \"Offline-first AI agronomic assistant powered by flutter_edge_ai (LiteRT-LM) & SQLite FTS5 RAG.\"\npublish_to: 'none'\nversion: 0.3.0+1\n\nenvironment:\n  sdk: '>=3.13.0 <4.0.0'\n\ndependencies:\n  flutter:\n    sdk: flutter\n  material_ui: ^1.1.0\n\n  # On-device Edge AI runtime (LiteRT-LM native bindings & OS diagnostics)\n  flutter_edge_ai: ^2.9.3\n  flutter_edge_ai_litertlm: ^1.24.1\n  flutter_edge_ai_diagnostics: ^0.6.1\n\n  # Local FTS5 RAG database & multimodal camera/gallery input\n  sqflite: ^2.4.2\n  path: ^1.9.1\n  image_picker: ^1.1.2\n\ndev_dependencies:\n  flutter_test:\n    sdk: flutter\n  flutter_lints: ^6.0.0\n\nflutter:\n  uses-material-design: true"}
      />
      <h3><Bilingual en={<>3. Android (<code>minSdk = 30</code>) &amp; iOS platform setup</>} fr={<>3. Configuration Android (<code>minSdk = 30</code>) et iOS</>} /></h3>
      <p className={"lang-en"}>
        Update <code>android/app/build.gradle.kts</code> to <strong><code>minSdk = 30</code></strong> (required by LiteRT-LM in <code>flutter_edge_ai_litertlm</code>), add <code>INTERNET</code> and <code>CAMERA</code> permissions in <code>AndroidManifest.xml</code>, and configure static frameworks plus memory entitlements on iOS:
      </p>
      <p className={"lang-fr"}>
        Passez <code>minSdk = 30</code> dans <code>android/app/build.gradle.kts</code> (requis par LiteRT-LM dans <code>flutter_edge_ai_litertlm</code>), ajoutez les permissions <code>INTERNET</code> et <code>CAMERA</code> dans <code>AndroidManifest.xml</code>, puis configurez la liaison statique et les entitlements mémoire sur iOS :
      </p>
      <CodeWindow
        filename={"android/app/build.gradle.kts (defaultConfig)"}
        lang={"KOTLIN DSL"}
        code={"defaultConfig {\n        applicationId = \"com.gemmea.gemmea\"\n        // LiteRT-LM (.litertlm) native libraries require Android API 30+ (Android 11) and arm64-v8a\n        minSdk = 30\n        targetSdk = flutter.targetSdkVersion\n        versionCode = flutter.versionCode\n        versionName = flutter.versionName\n    }"}
      />
      <CodeWindow
        filename={"android/app/src/main/AndroidManifest.xml"}
        lang={"XML"}
        code={"<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\">\n    <uses-permission android:name=\"android.permission.INTERNET\" />\n    <uses-permission android:name=\"android.permission.CAMERA\" />\n\n    <application\n        android:label=\"Gemmea\"\n        android:name=\"${applicationName}\"\n        android:icon=\"@mipmap/ic_launcher\">\n        <activity\n            android:name=\".MainActivity\"\n            android:exported=\"true\"\n            android:launchMode=\"singleTop\"\n            android:taskAffinity=\"\"\n            android:theme=\"@style/LaunchTheme\"\n            android:configChanges=\"orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode\"\n            android:hardwareAccelerated=\"true\"\n            android:windowSoftInputMode=\"adjustResize\">\n            <meta-data\n              android:name=\"io.flutter.embedding.android.NormalTheme\"\n              android:resource=\"@style/NormalTheme\"\n              />\n            <intent-filter>\n                <action android:name=\"android.intent.action.MAIN\"/>\n                <category android:name=\"android.intent.category.LAUNCHER\"/>\n            </intent-filter>\n        </activity>\n        <meta-data\n            android:name=\"flutterEmbedding\"\n            android:value=\"2\" />\n    </application>\n    <queries>\n        <intent>\n            <action android:name=\"android.intent.action.PROCESS_TEXT\"/>\n            <data android:mimeType=\"text/plain\"/>\n        </intent>\n    </queries>\n</manifest>"}
      />
      <CodeWindow
        filename={"iOS Podfile, Runner.entitlements & Info.plist"}
        lang={"RUBY / XML"}
        code={"# ios/Podfile\nplatform :ios, '15.0'\nuse_frameworks! :linkage => :static\n\n<!-- ios/Runner/Runner.entitlements (required for large model memory mapping on iOS) -->\n<key>com.apple.developer.kernel.extended-virtual-addressing</key>\n<true/>\n<key>com.apple.developer.kernel.increased-memory-limit</key>\n<true/>\n<key>com.apple.developer.kernel.increased-debugging-memory-limit</key>\n<true/>\n\n<!-- ios/Runner/Info.plist (required by image_picker for crop leaf scans) -->\n<key>NSCameraUsageDescription</key>\n<string>Gemmea uses the camera to photograph crop leaves for offline diagnosis.</string>\n<key>NSPhotoLibraryUsageDescription</key>\n<string>Gemmea accesses your gallery to analyze saved crop leaf photos offline.</string>"}
      />
    </>
  );
}

function Step3() {
  return (
    <>
      <p className={"lang-en"}>
        On a 4 GB to 6 GB Android smartphone, the OS and Flutter runtime already occupy ~1.8 GB to 2.0 GB of RAM. Never bundle multi-gigabyte model files inside Flutter <code>assets/</code>: Google Play enforces a 150 MB base APK/AAB download limit, and decompressing huge assets on first boot triggers instant <code>OutOfMemoryError</code> crashes.
      </p>
      <p className={"lang-fr"}>
        Sur un smartphone Android de 4 Go à 6 Go, le système et le moteur Flutter occupent déjà ~1,8 Go à 2,0 Go de RAM. N&apos;embarquez jamais un modèle de plusieurs gigaoctets dans <code>assets/</code> : Google Play impose une limite de 150 Mo sur l&apos;APK/AAB de base, et la décompression au premier démarrage provoque des crashs <code>OutOfMemoryError</code>.
      </p>
      <div className={"metric-cards"}>
        <div className={"metric-card"}>
          <span className={"metric-value"}>2.59 GB</span>
          <span className={"metric-label"}>Verified size of <code>gemma-4-E2B-it.litertlm</code> (2 468 MiB, Apache 2.0, open access)</span>
        </div>
        <div className={"metric-card"}>
          <span className={"metric-value"}>4.0 GB+</span>
          <span className={"metric-label"}>Free disk space required for download + install safety margin</span>
        </div>
        <div className={"metric-card"}>
          <span className={"metric-value"}>minSdk 30</span>
          <span className={"metric-label"}>Android 11+ (<code>arm64-v8a</code>) required by <code>flutter_edge_ai_litertlm</code></span>
        </div>
      </div>
      <h3><Bilingual en={"Commit-pinned resumable install via installModelFromCatalog"} fr={"Installation épinglée avec reprise via installModelFromCatalog"} /></h3>
      <p className={"lang-en"}>
        Instead of hardcoding an unpinned <code>resolve/main/...</code> URL that can drift silently upstream, <code>flutter_edge_ai_litertlm</code> exposes <code>LiteRtLmModels.gemma4E2bIt.generic</code>, pinned to a verified Hugging Face commit. Passing it to <code>FlutterEdgeAi.installModelFromCatalog(...)</code> handles chunked, resumable downloads via <code>background_downloader</code>. In zero-connectivity rural areas, pass a sideloaded USB / Nearby Share path to <code>.fromFile(localFilePath).install()</code>. Notice also two subtle production rules: <code>FlutterEdgeAi.hasActiveModel()</code> is <strong>synchronous</strong> (no <code>await</code>), and multi-minute downloads use their own single-flight guard rather than holding the native inference queue.
      </p>
      <p className={"lang-fr"}>
        Plutôt que de coder en dur une URL <code>resolve/main/...</code> qui peut changer sans préavis, <code>flutter_edge_ai_litertlm</code> expose <code>LiteRtLmModels.gemma4E2bIt.generic</code>, épinglé sur un commit Hugging Face vérifié. L&apos;appel à <code>FlutterEdgeAi.installModelFromCatalog(...)</code> gère les téléchargements par blocs avec reprise via <code>background_downloader</code>. En zone totalement hors réseau, passez un fichier transféré par USB ou Nearby Share à <code>.fromFile(localFilePath).install()</code>. Notez deux règles clés : <code>FlutterEdgeAi.hasActiveModel()</code> est <strong>synchrone</strong> (sans <code>await</code>), et un téléchargement réseau long utilise son propre verrou single-flight au lieu de bloquer la file d&apos;inférence native.
      </p>
      <CodeWindow
        filename={"lib/data/repositories/chat_repository_impl.dart (Model install excerpt)"}
        lang={"DART"}
        code={"// Inside ChatRepositoryImpl (complete file in Step 7)\nFuture<void> initializeGemma(\n  void Function(int progressPct) onProgress, {\n  String? localFilePath,\n  ModelType sideloadModelType = ModelType.gemma4,\n}) async {\n  if (_activeInstall != null) return _activeInstall!;\n\n  final cancelToken = CancelToken();\n  _downloadCancelToken = cancelToken;\n\n  final installFuture = () async {\n    await GemmaEngineManager.ensureInitialized();\n    // Synchronous check (no `await`): FlutterEdgeAi.hasActiveModel() returns bool.\n    if (FlutterEdgeAi.hasActiveModel()) {\n      onProgress(100);\n      return;\n    }\n\n    // Offline sideload path (USB / Nearby Share in zero-connectivity zones)\n    if (localFilePath != null && localFilePath.isNotEmpty) {\n      await FlutterEdgeAi.installModel(\n        modelType: sideloadModelType,\n        fileType: ModelFileType.litertlm,\n      ).fromFile(localFilePath).install();\n      onProgress(100);\n      return;\n    }\n\n    // Commit-pinned official catalog download (resumable & cancellable)\n    await FlutterEdgeAi.installModelFromCatalog(\n      LiteRtLmModels.gemma4E2bIt.generic,\n    )\n        .withProgress(onProgress)\n        .withCancelToken(cancelToken)\n        .install();\n  }();\n\n  _activeInstall = installFuture;\n  try {\n    await installFuture;\n  } finally {\n    _activeInstall = null;\n    if (identical(_downloadCancelToken, cancelToken)) {\n      _downloadCancelToken = null;\n    }\n  }\n}\n\nvoid cancelDownload() => _downloadCancelToken?.cancel('Stopped by user');"}
      />
    </>
  );
}

function Step4() {
  return (
    <>
      <Callout
        variant={"danger"}
        iconName={"danger"}
        titleEn={"Production pitfalls: destructive model reloads, broken mutex timeouts & FP32 GPU OOMs"}
        titleFr={"Pièges terrain : rechargements destructifs, timeouts de verrou cassés et OOM GPU FP32"}
      >
        <p className={"lang-en"}>
          Three real bugs hit mobile LiteRT-LM apps in production: (1) calling <code>getActiveModel()</code> with different <code>maxTokens</code> between Vision and Chat forces <code>flutter_edge_ai</code> to close and reload the entire 2.59 GB model on every mode switch; (2) putting a short timeout that resets a mutex while a 30-second CPU inference is still running lets a second native call race into C++; and (3) loading Gemma 4 above <code>2048</code> tokens on Android GPU switches activations to <code>float32</code>, triggering <code>lmkd</code> kills on 4 GB phones.
        </p>
        <p className={"lang-fr"}>
          Trois défauts réels frappent les apps LiteRT-LM en production : (1) appeler <code>getActiveModel()</code> avec un <code>maxTokens</code> différent entre Vision et Chat oblige <code>flutter_edge_ai</code> à fermer et recharger tout le modèle de 2,59 Go à chaque bascule ; (2) casser un mutex sur un timeout court pendant qu&apos;une inférence CPU de 30 s tourne encore provoque exactement la concurrence C++ qu&apos;on voulait éviter ; et (3) dépasser <code>2 048</code> tokens sur Gemma 4 bascule le GPU Android en <code>float32</code>, ce qui déclenche <code>lmkd</code> sur les appareils 4 Go.
        </p>
      </Callout>
      <h3><Bilingual en={<>1. Unified model ownership &amp; strict FIFO serialization: <code>GemmaEngineManager</code></>} fr={<>1. Modèle unifié et file FIFO stricte : <code>GemmaEngineManager</code></>} /></h3>
      <p className={"lang-en"}>
        <code>GemmaEngineManager</code> solves all three cleanly: it shares one unified <code>2048</code>-token configuration across Vision and Chat, propagates genuine <code>initialize()</code> failures so retries stay possible, inspects the <code>.litertlm</code> container header via <code>readLiteRtLmBundleInfo()</code> before loading (so Vision is enabled automatically on Gemma 4 E2B and skipped cleanly on text-only SLMs), and serializes native calls strictly in FIFO order without ever abandoning an in-flight native turn.
      </p>
      <p className={"lang-fr"}>
        <code>GemmaEngineManager</code> règle ces trois points proprement : il partage une configuration unifiée à <code>2 048</code> tokens entre Vision et Chat, propage les vraies erreurs de <code>initialize()</code> afin de permettre une reprise propre, inspecte l&apos;en-tête <code>.litertlm</code> via <code>readLiteRtLmBundleInfo()</code> avant le chargement (pour activer la vision sur Gemma 4 E2B et éviter un crash sur les SLM texte seul), et sérialise les appels natifs en file FIFO stricte sans jamais rompre le verrou en plein calcul.
      </p>
      <CodeWindow
        filename={"lib/core/services/gemma_engine_manager.dart"}
        lang={"DART"}
        code={"// lib/core/services/gemma_engine_manager.dart\nimport 'dart:async';\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:flutter_edge_ai_litertlm/flutter_edge_ai_litertlm.dart';\n\n/// Owns SDK initialization, single-config active model reuse, and strict FIFO\n/// serialization for native LiteRT-LM inference calls.\nclass GemmaEngineManager {\n  /// Unified context window shared by Vision and Chat so `getActiveModel`\n  /// reuses the loaded model instead of reloading it on mode switches.\n  static const int unifiedMaxTokens = 2048;\n\n  static Future<void>? _initFuture;\n  static Future<void> _inferenceQueue = Future<void>.value();\n  static bool _isBusy = false;\n  static bool _visionAvailable = false;\n  static PreferredBackend? _activeBackend;\n\n  static bool get isBusy => _isBusy;\n  static bool get visionAvailable => _visionAvailable;\n  static PreferredBackend? get activeBackend => _activeBackend;\n\n  /// Idempotent initialization. If initialization fails, clears the cached\n  /// future so the caller can surface the real error and retry safely.\n  static Future<void> ensureInitialized() {\n    return _initFuture ??= FlutterEdgeAi.initialize(\n      inferenceEngines: const [LiteRtLmEngine()],\n    ).catchError((Object error, StackTrace stackTrace) {\n      _initFuture = null;\n      Error.throwWithStackTrace(error, stackTrace);\n    });\n  }\n\n  /// Inspects the `.litertlm` container header (a few hundred bytes, never the\n  /// weights) so Vision is enabled only when the bundle actually ships a\n  /// `tf_lite_vision_encoder` section (true for Gemma 4 E2B, false for text SLMs).\n  static Future<bool> _detectBundleVisionSupport() async {\n    final spec = FlutterEdgeAi.activeModelSpec;\n    if (spec == null || spec.files.isEmpty) return false;\n    try {\n      final path = await FlutterEdgeAi.getModelPath(spec.files.first.filename);\n      final info = await readLiteRtLmBundleInfo(path);\n      return info.visionEncoder != null;\n    } catch (_) {\n      return false;\n    }\n  }\n\n  /// Returns the cached active model with one consistent configuration across\n  /// Vision and Chat. Prefers CPU first for stability across fragmented Android\n  /// GPU drivers, falling back to GPU with FP16 activations for 4 GB RAM phones.\n  static Future<InferenceModel> getModel() async {\n    await ensureInitialized();\n    final supportImage = await _detectBundleVisionSupport();\n    final model = await _openWithBackendFallback(supportImage: supportImage);\n    _activeBackend = model.activeBackend;\n    _visionAvailable = supportImage && model.activeVisionBackend != null;\n    return model;\n  }\n\n  static Future<InferenceModel> _openWithBackendFallback({\n    required bool supportImage,\n  }) async {\n    try {\n      return await FlutterEdgeAi.getActiveModel(\n        supportImage: supportImage,\n        maxTokens: unifiedMaxTokens,\n        preferredBackend: PreferredBackend.cpu,\n      );\n    } catch (_) {\n      return await FlutterEdgeAi.getActiveModel(\n        supportImage: supportImage,\n        maxTokens: unifiedMaxTokens,\n        preferredBackend: PreferredBackend.gpu,\n        activationDataType: ActivationDataType.float16,\n      );\n    }\n  }\n\n  /// Serializes native Future inference operations without ever breaking the\n  /// mutex mid-flight (never wrap multi-minute network downloads in this lock).\n  static Future<T> runExclusive<T>(Future<T> Function() action) async {\n    final previous = _inferenceQueue;\n    final current = Completer<void>();\n    _inferenceQueue = current.future;\n\n    await previous.catchError((_) {});\n    _isBusy = true;\n    try {\n      return await action();\n    } finally {\n      _isBusy = false;\n      if (!current.isCompleted) current.complete();\n    }\n  }\n\n  /// Serializes native streaming inference operations in strict FIFO order.\n  static Stream<T> runStreamExclusive<T>(\n    Stream<T> Function() streamFactory,\n  ) async* {\n    final previous = _inferenceQueue;\n    final current = Completer<void>();\n    _inferenceQueue = current.future;\n\n    await previous.catchError((_) {});\n    _isBusy = true;\n    try {\n      await for (final item in streamFactory()) {\n        yield item;\n      }\n    } finally {\n      _isBusy = false;\n      if (!current.isCompleted) current.complete();\n    }\n  }\n}"}
      />
      <h3><Bilingual en={"2. Hardware backend strategy: CPU first, FP16 GPU fallback"} fr={"2. Stratégie matérielle : CPU d'abord, repli GPU en FP16"} /></h3>
      <p className={"lang-en"}>
        Across heterogeneous East African Android fleets (MediaTek Helio / Unisoc chipsets with Mali or PowerVR GPUs), starting with <code>PreferredBackend.cpu</code> avoids driver instability and lets Linux page weights via <code>mmap()</code>. On the GPU fallback path, explicitly requesting <code>ActivationDataType.float16</code> keeps GPU memory within budget on 4 GB phones, and reading <code>model.activeBackend</code> tells the UI which accelerator actually loaded.
      </p>
      <p className={"lang-fr"}>
        Sur un parc Android hétérogène en Afrique de l&apos;Est (puces MediaTek Helio / Unisoc avec GPU Mali ou PowerVR), privilégier <code>PreferredBackend.cpu</code> évite les instabilités de pilotes et laisse le noyau Linux paginer les poids via <code>mmap()</code>. Sur le repli GPU, préciser <code>ActivationDataType.float16</code> maintient la mémoire GPU sous contrôle sur les téléphones 4 Go, et <code>model.activeBackend</code> indique à l&apos;interface quel accélérateur a réellement été retenu.
      </p>
      <CodeWindow
        filename={"Unified backend strategy (no reload on mode switch)"}
        lang={"DART"}
        code={"// Unified 2048-token config prevents reloading the 2.59 GB model between\n// Vision and Chat, while explicit FP16 on the GPU fallback avoids Android 4 GB OOMs.\ntry {\n  return await FlutterEdgeAi.getActiveModel(\n    supportImage: supportImage,\n    maxTokens: 2048,\n    preferredBackend: PreferredBackend.cpu,\n  );\n} catch (_) {\n  return await FlutterEdgeAi.getActiveModel(\n    supportImage: supportImage,\n    maxTokens: 2048,\n    preferredBackend: PreferredBackend.gpu,\n    activationDataType: ActivationDataType.float16,\n  );\n}"}
      />
    </>
  );
}

function Step5() {
  return (
    <>
      <Callout
        variant={"danger"}
        iconName={"danger"}
        titleEn={"Production failures #2 & #3: 12 MP camera OOMs, sideways EXIF photos & leaked codecs"}
        titleFr={"Défaillances terrain #2 et #3 : OOM caméra 12 MP, orientation EXIF et fuites de codecs"}
      >
        <p className={"lang-en"}>
          LiteRT-LM decodes raw image bytes internally and ignores EXIF orientation tags, so portrait phone photos arrive rotated 90 degrees while 12 MP RGBA buffers spike RAM. Using Flutter&apos;s <code>ui.instantiateImageCodecWithSize</code> fixes EXIF orientation automatically (and owns/disposes the <code>ImmutableBuffer</code> internally), caps the longest edge at <code>512px</code> without upscaling small images, and releases <code>image</code> and <code>codec</code> in <code>finally</code>.
        </p>
        <p className={"lang-fr"}>
          LiteRT-LM décode les octets image en interne et ignore les métadonnées EXIF : les photos portrait arrivent pivotées de 90 degrés tandis que les tampons RGBA 12 MP provoquent des pics RAM. Utiliser <code>ui.instantiateImageCodecWithSize</code> corrige automatiquement l&apos;orientation EXIF (tout en gérant la libération du <code>ImmutableBuffer</code> en interne), borne le grand côté à <code>512px</code> sans agrandir les petites images, et libère <code>image</code> et <code>codec</code> dans <code>finally</code>.
        </p>
      </Callout>
      <h3><Bilingual en={<>Complete file: <code>lib/data/datasources/gemma_local_source.dart</code></>} fr={<>Fichier complet : <code>lib/data/datasources/gemma_local_source.dart</code></>} /></h3>
      <p className={"lang-en"}>
        Notice we reuse <code>GemmaEngineManager.getModel()</code> (zero model reload), pass only clean agronomic query terms to SQLite FTS5 (never temporary <code>/cache/image_picker_...</code> file paths), cap output length with <code>maxOutputTokens: 768</code>, and close the detached <code>openSession</code> handle in <code>finally</code>:
      </p>
      <p className={"lang-fr"}>
        Remarquez que nous réutilisons <code>GemmaEngineManager.getModel()</code> (aucun rechargement modèle), nous interrogeons SQLite FTS5 uniquement avec des termes agronomiques propres (jamais le chemin temporaire <code>/cache/image_picker_...</code>), nous bornons la réponse avec <code>maxOutputTokens: 768</code> et nous fermons systématiquement <code>openSession</code> dans <code>finally</code> :
      </p>
      <CodeWindow
        filename={"lib/data/datasources/gemma_local_source.dart"}
        lang={"DART"}
        code={"// lib/data/datasources/gemma_local_source.dart\nimport 'dart:io';\nimport 'dart:math' as math;\nimport 'dart:typed_data';\nimport 'dart:ui' as ui;\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:gemmea/core/services/gemma_engine_manager.dart';\nimport 'package:gemmea/core/utils/text_sanitizer.dart';\nimport 'package:gemmea/data/datasources/sqlite_helper.dart';\n\nclass GemmaLocalSourceImpl {\n  /// Downscales a raw photo so its longest edge is at most [maxDimension] px,\n  /// applies EXIF orientation automatically via Flutter's codec, never upscales\n  /// small inputs, and disposes native codec and image handles.\n  static Future<Uint8List> optimizeImageBytes(\n    Uint8List inputBytes, {\n    int maxDimension = 512,\n  }) async {\n    ui.Codec? codec;\n    ui.Image? image;\n    try {\n      final buffer = await ui.ImmutableBuffer.fromUint8List(inputBytes);\n      // `instantiateImageCodecWithSize` takes ownership of `buffer` and disposes it internally.\n      codec = await ui.instantiateImageCodecWithSize(\n        buffer,\n        getTargetSize: (width, height) {\n          if (math.max(width, height) <= maxDimension) {\n            return const ui.TargetImageSize();\n          }\n          return width >= height\n              ? ui.TargetImageSize(width: maxDimension)\n              : ui.TargetImageSize(height: maxDimension);\n        },\n      );\n      final frameInfo = await codec.getNextFrame();\n      image = frameInfo.image;\n      final byteData = await image.toByteData(format: ui.ImageByteFormat.png);\n      if (byteData != null) {\n        return byteData.buffer.asUint8List();\n      }\n    } catch (_) {\n      // Fallback to original bytes if codec decoding fails.\n    } finally {\n      image?.dispose();\n      codec?.dispose();\n    }\n    return inputBytes;\n  }\n\n  Future<String> evaluateCropImage(\n    File imageFile,\n    String prompt, {\n    String? cropHint,\n  }) async {\n    return GemmaEngineManager.runExclusive(() async {\n      InferenceModelSession? session;\n      try {\n        final rawBytes = await imageFile.readAsBytes();\n\n        // 1. Apply EXIF orientation & cap longest edge to 512px (zero native leaks).\n        final imageBytes = await optimizeImageBytes(rawBytes);\n\n        // 2. Query local SQLite FTS5 using clean agronomic terms only (never file paths).\n        final faoContext = await _fetchRagContextFromSqlite(\n          cropHint != null && cropHint.isNotEmpty ? '$cropHint $prompt' : prompt,\n        );\n\n        // 3. Reuse the single unified model instance (2048 tokens) and verify vision support.\n        final model = await GemmaEngineManager.getModel();\n        if (!GemmaEngineManager.visionAvailable) {\n          return 'The active .litertlm model is text-only and does not include a vision encoder.';\n        }\n\n        // 4. Open an isolated vision session and always close it in `finally`.\n        session = await model.openSession(\n          enableVisionModality: true,\n          maxOutputTokens: 768,\n        );\n\n        final vlmPrompt = '''\nYou are Gemmea, an offline AI agronomist for crop health diagnosis in East Africa.\nExamine the provided image carefully.\n\nABSOLUTE RULE (IMMEDIATE EVALUATION):\nStep 1: Look at the image. If it is NOT a plant leaf or agricultural crop\n(e.g., human face, phone, shoe, furniture, animal, non-plant object):\nImmediately STOP generation and reply ONLY with this exact sentence:\n\"The captured image does not appear to be a plant leaf. Please retake a photo clearly targeting a leaf from your crop.\"\nDO NOT GENERATE ANY HEADINGS AND DO NOT USE THE RAG CONTEXT BELOW.\n\nStep 2: IF AND ONLY IF THE IMAGE IS A PLANT LEAF OR CROP:\nProvide a structured agronomic analysis organized into these 6 concise sections (no emojis):\n### 1. Primary diagnosis & hypotheses\n### 2. Observed symptoms\n### 3. Causes & vectors (FAO/IITA)\n### 4. Organic remedies & treatment\n### 5. Immediate 3-step action plan\n### 6. Official FAO/IITA reference\n\nREFERENCE RAG CONTEXT (IGNORE IF NOT A PLANT):\n$faoContext\n\nUser instruction: $prompt\n''';\n\n        await session.addQueryChunk(\n          Message.withImage(\n            text: vlmPrompt,\n            imageBytes: imageBytes,\n            isUser: true,\n          ),\n        );\n\n        final response = await session.getResponse();\n        return TextSanitizer.cleanLatexAndFormatting(response);\n      } finally {\n        await session?.close();\n      }\n    });\n  }\n\n  Future<String> _fetchRagContextFromSqlite(String query) async {\n    try {\n      final docs = await SQLiteHelper.instance.searchFAOKnowledge(query);\n      if (docs.isEmpty) {\n        return 'Standard East African FAO/IITA visual crop pathology guidelines.';\n      }\n      return docs.map((d) {\n        return \"- ${d['topic']} (${d['crop_name']}): ${d['content']} \"\n            \"Organic remedy: ${d['organic_remedy']} (Source: ${d['source_citation']})\";\n      }).join('\\n');\n    } catch (_) {\n      return 'Standard East African FAO/IITA visual crop pathology guidelines.';\n    }\n  }\n}"}
      />
    </>
  );
}

function Step6() {
  return (
    <>
      <p className={"lang-en"}>
        Quantized small models can hallucinate exact biopesticide dosages or regional planting windows if left ungrounded. Loading a second neural embedding model into RAM alongside a 2.59 GB VLM puts tight pressure on 4 GB phones.
      </p>
      <p className={"lang-fr"}>
        Les petits modèles quantifiés peuvent halluciner des dosages précis de biopesticides ou des fenêtres de semis s&apos;ils ne sont pas ancrés sur des données vérifiées. Charger un second modèle d&apos;embeddings neuronaux en RAM à côté d&apos;un VLM de 2,59 Go met fortement sous tension un téléphone de 4 Go.
      </p>
      <Callout
        variant={"success"}
        iconName={"success"}
        titleEn={"Disk-backed SQLite FTS5 + BM25 + reliable UPSERT calendar"}
        titleFr={"RAG local SQLite FTS5 + BM25 et calendrier UPSERT fiable"}
      >
        <p className={"lang-en"}>
          Three details separate a real FTS5 implementation from a fragile demo: (1) put the prefix wildcard <code>*</code> <strong>outside</strong> double quotes (<code>&quot;$t&quot;*</code>, not <code>&quot;$t*&quot;</code>, which FTS5 treats as punctuation); (2) enable <code>tokenize=&apos;porter unicode61 remove_diacritics 2&apos;</code> with full <code>INSERT</code>, <code>DELETE</code>, and <code>UPDATE</code> triggers; and (3) enforce <code>UNIQUE</code> on <code>calendar.event_date</code> with <code>ON CONFLICT DO UPDATE</code> so tool calls still persist on Day 2 and beyond.
        </p>
        <p className={"lang-fr"}>
          Trois détails font la différence entre un vrai FTS5 et une démo fragile : (1) placer l&apos;astérisque préfixe <code>*</code> <strong>en dehors</strong> des guillemets doubles (<code>&quot;$t&quot;*</code> et non <code>&quot;$t*&quot;</code>, que FTS5 ignore comme ponctuation) ; (2) activer <code>tokenize=&apos;porter unicode61 remove_diacritics 2&apos;</code> avec les 3 triggers <code>INSERT</code>, <code>DELETE</code> et <code>UPDATE</code> ; et (3) poser <code>UNIQUE</code> sur <code>calendar.event_date</code> avec <code>ON CONFLICT DO UPDATE</code> pour que le tool d&apos;irrigation fonctionne encore le Jour 2 et les suivants.
        </p>
      </Callout>
      <h3><Bilingual en={<>Complete file: <code>lib/data/datasources/sqlite_helper.dart</code></>} fr={<>Fichier complet : <code>lib/data/datasources/sqlite_helper.dart</code></>} /></h3>
      <CodeWindow
        filename={"lib/data/datasources/sqlite_helper.dart"}
        lang={"DART / SQL"}
        code={"// lib/data/datasources/sqlite_helper.dart\nimport 'package:path/path.dart';\nimport 'package:sqflite/sqflite.dart';\n\nclass SQLiteHelper {\n  static final SQLiteHelper instance = SQLiteHelper._init();\n  static Database? _database;\n\n  SQLiteHelper._init();\n\n  Future<Database> get database async {\n    if (_database != null) return _database!;\n    final dbPath = await getDatabasesPath();\n    _database = await openDatabase(\n      join(dbPath, 'gemmea.db'),\n      version: 1,\n      onCreate: _createDB,\n    );\n    return _database!;\n  }\n\n  Future<void> _createDB(Database db, int version) async {\n    // 1. Irrigation Calendar table with UNIQUE event_date for reliable UPSERTs.\n    await db.execute('''\n      CREATE TABLE IF NOT EXISTS calendar (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        title TEXT NOT NULL,\n        event_date TEXT NOT NULL UNIQUE,\n        description TEXT NOT NULL,\n        is_rainy INTEGER NOT NULL DEFAULT 0\n      )\n    ''');\n\n    await db.insert('calendar', {\n      'title': 'Cassava & Maize Irrigation',\n      'event_date': DateTime.now().toIso8601String().split('T')[0],\n      'description': 'Regular morning root-zone watering cycle.',\n      'is_rainy': 0,\n    });\n\n    await _createFAOTables(db);\n  }\n\n  Future<void> _createFAOTables(Database db) async {\n    // 2. Base table storing official FAO & IITA East African agronomic guidelines.\n    await db.execute('''\n      CREATE TABLE IF NOT EXISTS fao_knowledge_base (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        topic TEXT NOT NULL,\n        crop_name TEXT NOT NULL,\n        keywords TEXT NOT NULL,\n        content TEXT NOT NULL,\n        organic_remedy TEXT NOT NULL,\n        estimated_loss_pct REAL NOT NULL,\n        source_citation TEXT NOT NULL\n      )\n    ''');\n\n    // 3. SQLite FTS5 virtual table with porter stemming + diacritics folding\n    //    and complete INSERT / DELETE / UPDATE triggers to keep index in sync.\n    try {\n      await db.execute('''\n        CREATE VIRTUAL TABLE IF NOT EXISTS fao_knowledge_fts USING fts5(\n          topic, crop_name, keywords, content, organic_remedy, source_citation,\n          content='fao_knowledge_base',\n          content_rowid='id',\n          tokenize='porter unicode61 remove_diacritics 2'\n        )\n      ''');\n\n      await db.execute('''\n        CREATE TRIGGER IF NOT EXISTS fao_ai AFTER INSERT ON fao_knowledge_base BEGIN\n          INSERT INTO fao_knowledge_fts(\n            rowid, topic, crop_name, keywords, content, organic_remedy, source_citation\n          ) VALUES (\n            new.id, new.topic, new.crop_name, new.keywords,\n            new.content, new.organic_remedy, new.source_citation\n          );\n        END;\n      ''');\n\n      await db.execute('''\n        CREATE TRIGGER IF NOT EXISTS fao_ad AFTER DELETE ON fao_knowledge_base BEGIN\n          INSERT INTO fao_knowledge_fts(\n            fao_knowledge_fts, rowid, topic, crop_name, keywords, content, organic_remedy, source_citation\n          ) VALUES (\n            'delete', old.id, old.topic, old.crop_name, old.keywords,\n            old.content, old.organic_remedy, old.source_citation\n          );\n        END;\n      ''');\n\n      await db.execute('''\n        CREATE TRIGGER IF NOT EXISTS fao_au AFTER UPDATE ON fao_knowledge_base BEGIN\n          INSERT INTO fao_knowledge_fts(\n            fao_knowledge_fts, rowid, topic, crop_name, keywords, content, organic_remedy, source_citation\n          ) VALUES (\n            'delete', old.id, old.topic, old.crop_name, old.keywords,\n            old.content, old.organic_remedy, old.source_citation\n          );\n          INSERT INTO fao_knowledge_fts(\n            rowid, topic, crop_name, keywords, content, organic_remedy, source_citation\n          ) VALUES (\n            new.id, new.topic, new.crop_name, new.keywords,\n            new.content, new.organic_remedy, new.source_citation\n          );\n        END;\n      ''');\n    } catch (_) {\n      // Fallback to weighted field scorer if a custom OEM SQLite omits FTS5.\n    }\n\n    // 4. Seed verified East African FAO / IITA knowledge records.\n    final initialEntries = [\n      {\n        'topic': 'Cassava Mosaic Disease (CMD)',\n        'crop_name': 'Cassava',\n        'keywords':\n            'cassava manioc mosaic cmd leaf yellowing mottling curl whitefly bemisia',\n        'content':\n            'Caused by a geminivirus transmitted by the whitefly (Bemisia tabaci). '\n            'Symptoms: chlorotic yellow-green mosaic pattern, leaf distortion, stunting, '\n            'reducing tuber yield by 40% to 70%.',\n        'organic_remedy':\n            '1. Uproot and burn infected plants immediately. '\n            '2. Plant FAO/IITA certified resistant cuttings (TME 419, NAROCASS 1, SAWASA). '\n            '3. Spray aqueous Neem leaf extract (200g/L) or dust wood ash to repel whiteflies.',\n        'estimated_loss_pct': 55.0,\n        'source_citation':\n            'FAO East Africa Crop Protection Guide (2024), Chap. 4, pp. 28-32',\n      },\n      {\n        'topic': 'Banana Bacterial Wilt (BXW / Kayovu)',\n        'crop_name': 'Banana',\n        'keywords':\n            'banana matooke bxw kayovu bacterial wilt yellowing male bud ooze',\n        'content':\n            'Caused by Xanthomonas vasicola. Rapid yellowing and wilting of leaves, '\n            'yellow bacterial ooze when pseudostem is cut, premature ripening and rotting of bunches.',\n        'organic_remedy':\n            '1. Sterilize cutting machetes over fire or with 10% sodium hypochlorite (Jik). '\n            '2. Break off the male bud using a forked wooden stick as soon as the last hand forms. '\n            '3. Uproot and bury infected mats.',\n        'estimated_loss_pct': 80.0,\n        'source_citation':\n            'FAO/IITA Great Lakes Banana Emergency Bulletin (2024), p. 12',\n      },\n      {\n        'topic': 'Maize Rust & Fall Armyworm (FAW)',\n        'crop_name': 'Maize',\n        'keywords':\n            'maize corn rust pustules armyworm faw whorl holes spacing neem ash',\n        'content':\n            'Maize rust (Puccinia sorghi) forms orange-brown pustules on leaves. '\n            'Fall Armyworm (Spodoptera frugiperda) perforates young whorls. Standard spacing: 75cm x 25cm.',\n        'organic_remedy':\n            '1. Pour dry wood ash or fine sand into the maize whorl early morning. '\n            '2. Spray Neem leaf extract (200g/L) or Tithonia diversifolia liquid manure. '\n            '3. Intercrop with beans to fix nitrogen and reduce pest pressure.',\n        'estimated_loss_pct': 45.0,\n        'source_citation':\n            'FAO/IITA Cereal Protection Manual (2024), Section 2.1, pp. 8-14',\n      },\n    ];\n\n    for (final entry in initialEntries) {\n      await db.insert('fao_knowledge_base', entry);\n    }\n  }\n\n  /// Searches the local FAO/IITA knowledge base using FTS5 BM25 with scored fallback.\n  Future<List<Map<String, dynamic>>> searchFAOKnowledge(String query) async {\n    final db = await database;\n    final normalized = _stripAccents(query.toLowerCase())\n        .replaceAll(RegExp(r'[^a-z0-9\\s]'), ' ');\n    final terms = normalized\n        .split(RegExp(r'\\s+'))\n        .where((t) => t.length > 2 && !_stopWords.contains(t))\n        .toList();\n\n    if (terms.isEmpty) {\n      return await db.query('fao_knowledge_base', limit: 3);\n    }\n\n    // Primary path: native C FTS5 MATCH ordered by BM25 relevance score.\n    // Note: in FTS5 syntax, the prefix wildcard `*` MUST sit outside quotes (`\"term\"*`).\n    try {\n      final ftsQuery = terms.map((t) => '\"$t\"*').join(' OR ');\n      final ftsResults = await db.rawQuery('''\n        SELECT k.* FROM fao_knowledge_base k\n        JOIN fao_knowledge_fts fts ON k.id = fts.rowid\n        WHERE fao_knowledge_fts MATCH ?\n        ORDER BY bm25(fao_knowledge_fts) ASC\n        LIMIT 3\n      ''', [ftsQuery]);\n\n      if (ftsResults.isNotEmpty) return ftsResults;\n    } catch (_) {\n      // Fallback to weighted field scoring if OEM SQLite lacks FTS5 module.\n    }\n\n    return await _scoredFallbackSearch(db, terms);\n  }\n\n  Future<List<Map<String, dynamic>>> _scoredFallbackSearch(\n    Database db,\n    List<String> terms,\n  ) async {\n    final allRows = await db.query('fao_knowledge_base');\n    final scoredRows = <Map<String, dynamic>, int>{};\n\n    for (final row in allRows) {\n      int score = 0;\n      final crop = _stripAccents((row['crop_name'] ?? '').toString().toLowerCase());\n      final topic = _stripAccents((row['topic'] ?? '').toString().toLowerCase());\n      final keywords = _stripAccents((row['keywords'] ?? '').toString().toLowerCase());\n      final content = _stripAccents((row['content'] ?? '').toString().toLowerCase());\n\n      for (final term in terms) {\n        if (crop.contains(term)) score += 8;\n        if (topic.contains(term)) score += 6;\n        if (keywords.contains(term)) score += 4;\n        if (content.contains(term)) score += 1;\n      }\n      if (score > 0) scoredRows[row] = score;\n    }\n\n    if (scoredRows.isNotEmpty) {\n      final sorted = scoredRows.entries.toList()\n        ..sort((a, b) => b.value.compareTo(a.value));\n      return sorted.take(3).map((e) => e.key).toList();\n    }\n    return await db.query('fao_knowledge_base', limit: 3);\n  }\n\n  /// Upserts today's irrigation schedule so updates persist reliably on Day 1,\n  /// Day 2, and any future date without silently updating 0 rows.\n  Future<void> updateRainStatus(String date, int isRainy) async {\n    final db = await database;\n    final description = isRainy == 1\n        ? 'Irrigation paused due to active rainfall.'\n        : 'Regular morning root-zone watering cycle.';\n    await db.rawInsert(\n      '''\n      INSERT INTO calendar (title, event_date, description, is_rainy)\n      VALUES (?, ?, ?, ?)\n      ON CONFLICT(event_date) DO UPDATE SET\n        is_rainy = excluded.is_rainy,\n        description = excluded.description\n      ''',\n      ['Cassava & Maize Irrigation', date, description, isRainy],\n    );\n  }\n\n  Future<Map<String, dynamic>?> getCalendarEntry(String date) async {\n    final db = await database;\n    final rows = await db.query(\n      'calendar',\n      where: 'event_date = ?',\n      whereArgs: [date],\n      limit: 1,\n    );\n    return rows.isEmpty ? null : rows.first;\n  }\n\n  static const Set<String> _stopWords = {\n    'the', 'and', 'for', 'with', 'how', 'what', 'when', 'why', 'can', 'you',\n    'tell', 'about', 'from', 'this', 'that', 'have', 'has', 'are', 'was',\n    'le', 'la', 'les', 'des', 'dans', 'pour', 'avec', 'comment', 'quel',\n  };\n\n  static String _stripAccents(String input) {\n    const map = {\n      '\\u00e0': 'a', '\\u00e2': 'a', '\\u00e4': 'a', '\\u00e9': 'e', '\\u00e8': 'e',\n      '\\u00ea': 'e', '\\u00eb': 'e', '\\u00ee': 'i', '\\u00ef': 'i', '\\u00f4': 'o',\n      '\\u00f6': 'o', '\\u00f9': 'u', '\\u00fb': 'u', '\\u00fc': 'u', '\\u00e7': 'c',\n    };\n    return input.split('').map((c) => map[c] ?? c).join();\n  }\n}"}
      />
    </>
  );
}

function Step7() {
  return (
    <>
      <p className={"lang-en"}>
        In conversational mode, we apply three production invariants verified against <code>flutter_edge_ai ^2.9.3</code>:
      </p>
      <ol className={"lang-en"}>
        <li><strong>Persistent <code>InferenceChat</code> (KV-cache preserved):</strong> Open <code>_chat</code> once and reuse it across turns instead of closing and recreating the chat on every message. Per-turn SQLite FTS5 context is injected into the user turn while <code>InferenceChat</code> manages native chat roles, tool history, and automatic <code>tokenBuffer</code> rotation.</li>
        <li><strong>Real on-device Function Calling with verified persistence:</strong> Declare a typed <code>Tool(name: &apos;update_irrigation_schedule&apos;, ...)</code>, drive <code>chat.generateChatResponseWithTools(onToolCall: ...)</code>, upsert SQLite, and read back the persisted row before returning confirmation to the model.</li>
        <li><strong>Currency-safe accumulated-buffer LaTeX sanitization:</strong> Sanitize accumulated formulas like <code>$NaHCO_3$</code> or <code>$\text&#123;H&#125;_2\text&#123;O&#125;$</code> without stripping ordinary currency strings like <code>$5 to $10.50 USD</code>.</li>
      </ol>
      <p className={"lang-fr"}>
        En mode conversationnel, nous appliquons trois invariants de production vérifiés sur <code>flutter_edge_ai ^2.9.3</code> :
      </p>
      <ol className={"lang-fr"}>
        <li><strong><code>InferenceChat</code> persistant (cache KV préservé) :</strong> Ouvrez <code>_chat</code> une seule fois et réutilisez-le entre les tours au lieu de détruire et recréer le chat à chaque message. Le contexte SQLite FTS5 du tour courant est injecté dans le message utilisateur pendant que <code>InferenceChat</code> gère les rôles natifs, l&apos;historique des outils et la rotation automatique par <code>tokenBuffer</code>.</li>
        <li><strong>Vrai Function Calling embarqué avec persistance vérifiée :</strong> Déclarez un <code>Tool(name: &apos;update_irrigation_schedule&apos;, ...)</code>, pilotez <code>chat.generateChatResponseWithTools(onToolCall: ...)</code>, faites un upsert SQLite et relisez la ligne enregistrée avant de confirmer au modèle.</li>
        <li><strong>Assainissement LaTeX respectueux des montants :</strong> Nettoyez les formules accumulées comme <code>$NaHCO_3$</code> ou <code>$\text&#123;H&#125;_2\text&#123;O&#125;$</code> sans jamais effacer les montants monétaires comme <code>$5 to $10.50 USD</code>.</li>
      </ol>
      <h3><Bilingual en={<>1. Complete file: <code>lib/data/repositories/chat_repository_impl.dart</code></>} fr={<>1. Fichier complet : <code>lib/data/repositories/chat_repository_impl.dart</code></>} /></h3>
      <CodeWindow
        filename={"lib/data/repositories/chat_repository_impl.dart"}
        lang={"DART"}
        code={"// lib/data/repositories/chat_repository_impl.dart\nimport 'dart:async';\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:flutter_edge_ai_litertlm/flutter_edge_ai_litertlm.dart';\nimport 'package:gemmea/core/services/gemma_engine_manager.dart';\nimport 'package:gemmea/core/utils/text_sanitizer.dart';\nimport 'package:gemmea/data/datasources/sqlite_helper.dart';\n\nclass ChatRepositoryImpl {\n  final SQLiteHelper dbHelper = SQLiteHelper.instance;\n  InferenceChat? _chat;\n  Future<void>? _activeInstall;\n  CancelToken? _downloadCancelToken;\n\n  static const String _baseSystemInstruction = '''\nYou are Gemmea, an offline field AI agronomist for East Africa and the Great Lakes region\n(Uganda, DRC/Kivu, Rwanda, Burundi).\n\nProvide concrete, practical instructions grounded in FAO/IITA agronomy manuals.\n- Bimodal Rainy Seasons: Season A (mid-September to early October), Season B (March to early April).\n- Standard spacing: Maize (75cm x 25cm), Beans (40cm x 10cm), Cassava (1m x 1m).\n- If the farmer explicitly reports active rainfall or dry weather affecting today's watering,\n  call `update_irrigation_schedule`. Do not call it for hypothetical or negated statements.\n- Formatting: Clear Markdown (**bold**, numbered steps). No emojis.\n''';\n\n  /// Real on-device tool declaration passed to `openChat(tools: [...])`.\n  static const Tool _updateIrrigationTool = Tool(\n    name: 'update_irrigation_schedule',\n    description:\n        'Pauses or resumes today\\'s local SQLite irrigation schedule when the '\n        'farmer explicitly reports active rainfall or dry weather.',\n    parameters: {\n      'type': 'object',\n      'properties': {\n        'is_rainy': {\n          'type': 'boolean',\n          'description':\n              'True to pause irrigation for rain; false to resume for dry weather.',\n        },\n      },\n      'required': ['is_rainy'],\n    },\n  );\n\n  Future<bool> checkModelInstalled() async {\n    await GemmaEngineManager.ensureInitialized();\n    return FlutterEdgeAi.hasActiveModel();\n  }\n\n  /// Installs Gemma 4 E2B (2.59 GB, Apache 2.0, commit-pinned catalog build)\n  /// via `flutter_edge_ai`'s built-in resumable downloader, or sideloads a local\n  /// `.litertlm` file transferred over USB / Nearby Share.\n  Future<void> initializeGemma(\n    void Function(int progressPct) onProgress, {\n    String? localFilePath,\n    ModelType sideloadModelType = ModelType.gemma4,\n  }) async {\n    if (_activeInstall != null) return _activeInstall!;\n\n    final cancelToken = CancelToken();\n    _downloadCancelToken = cancelToken;\n\n    final installFuture = () async {\n      await GemmaEngineManager.ensureInitialized();\n      if (FlutterEdgeAi.hasActiveModel()) {\n        onProgress(100);\n        return;\n      }\n\n      // Offline sideload path (USB / Nearby Share in zero-connectivity zones)\n      if (localFilePath != null && localFilePath.isNotEmpty) {\n        await FlutterEdgeAi.installModel(\n          modelType: sideloadModelType,\n          fileType: ModelFileType.litertlm,\n        ).fromFile(localFilePath).install();\n        onProgress(100);\n        return;\n      }\n\n      // Commit-pinned official catalog download (resumable & cancellable)\n      await FlutterEdgeAi.installModelFromCatalog(\n        LiteRtLmModels.gemma4E2bIt.generic,\n      )\n          .withProgress(onProgress)\n          .withCancelToken(cancelToken)\n          .install();\n    }();\n\n    _activeInstall = installFuture;\n    try {\n      await installFuture;\n    } finally {\n      _activeInstall = null;\n      if (identical(_downloadCancelToken, cancelToken)) {\n        _downloadCancelToken = null;\n      }\n    }\n  }\n\n  /// Cancels an active network model download cleanly via `CancelToken`.\n  void cancelDownload() {\n    _downloadCancelToken?.cancel('Stopped by user');\n  }\n\n  Future<InferenceChat> _getOrOpenChat() async {\n    if (_chat != null) return _chat!;\n    final model = await GemmaEngineManager.getModel();\n    final activeType =\n        FlutterEdgeAi.activeModelSpec?.modelType ?? ModelType.gemma4;\n    // Enable native function calling only on models trained for tool use (Gemma 4 / FunctionGemma).\n    final enableTools =\n        activeType == ModelType.gemma4 ||\n        activeType == ModelType.functionGemma;\n    _chat = await model.openChat(\n      modelType: activeType,\n      systemInstruction: _baseSystemInstruction,\n      tools: enableTools ? const [_updateIrrigationTool] : const [],\n      supportsFunctionCalls: enableTools,\n      tokenBuffer: 256,\n      maxOutputTokens: 768,\n    );\n    return _chat!;\n  }\n\n  /// Streams the cumulative sanitized reply over a persistent `InferenceChat`\n  /// (preserving native KV-cache & roles) while injecting per-turn SQLite FTS5\n  /// RAG context and running real on-device `Tool` calls.\n  Stream<String> getGemmaResponseStream(\n    String text, {\n    void Function(String notice)? onToolNotice,\n  }) async* {\n    yield* GemmaEngineManager.runStreamExclusive(() async* {\n      // 1. Retrieve top-3 FAO/IITA facts via SQLite FTS5 (skip simple greetings).\n      var faoContext = '';\n      if (!_isSimpleGreeting(text)) {\n        final faoDocs = await dbHelper.searchFAOKnowledge(text);\n        if (faoDocs.isNotEmpty) {\n          faoContext = faoDocs.map((d) {\n            final content = (d['content'] ?? '').toString();\n            final trimmed = content.length > 320\n                ? '${content.substring(0, 320)}...'\n                : content;\n            return \"- ${d['topic']}: $trimmed Remedy: ${d['organic_remedy']} \"\n                \"(Source: ${d['source_citation']})\";\n          }).join('\\n');\n        }\n      }\n\n      // 2. Reuse the persistent chat session so native KV-cache & history stay intact.\n      final chat = await _getOrOpenChat();\n\n      final userTurn = faoContext.isEmpty\n          ? text\n          : 'REFERENCE FAO/IITA DATA (use if relevant):\\n$faoContext\\n\\nFarmer question: $text';\n\n      await chat.addQuery(Message.text(text: userTurn, isUser: true));\n\n      // 3. Drive the official tool loop and sanitize the accumulated text buffer.\n      final rawBuffer = StringBuffer();\n      String? lastToolNotice;\n      await for (final chunk in chat.generateChatResponseWithTools(\n        onToolCall: (FunctionCallResponse call) async {\n          if (call.name == 'update_irrigation_schedule') {\n            final isRainy = call.args['is_rainy'] == true;\n            final today = DateTime.now().toIso8601String().split('T')[0];\n            await dbHelper.updateRainStatus(today, isRainy ? 1 : 0);\n            final persisted = await dbHelper.getCalendarEntry(today);\n            final statusMsg = isRainy\n                ? 'Calendar tool executed: irrigation paused in SQLite for $today.'\n                : 'Calendar tool executed: irrigation resumed in SQLite for $today.';\n            lastToolNotice = statusMsg;\n            onToolNotice?.call(statusMsg);\n            return {\n              'status': 'updated',\n              'date': today,\n              'is_rainy': (persisted?['is_rainy'] ?? 0) == 1,\n            };\n          }\n          return {'error': 'Unknown tool: ${call.name}'};\n        },\n      )) {\n        if (chunk is TextResponse) {\n          rawBuffer.write(chunk.token);\n          yield TextSanitizer.cleanLatexAndFormatting(\n            rawBuffer.toString(),\n            preserveWhitespace: true,\n          );\n        }\n      }\n\n      // Guard against edge models ending the turn right after a tool response\n      // with zero follow-up tokens so the UI never renders a blank bubble.\n      if (rawBuffer.isEmpty && lastToolNotice != null) {\n        yield lastToolNotice!;\n      }\n    });\n  }\n\n  /// Explicitly closes and discards the active native chat session.\n  Future<void> resetConversation() async {\n    await GemmaEngineManager.runExclusive(() async {\n      final active = _chat;\n      _chat = null;\n      if (active != null) {\n        await active.close();\n      }\n    });\n  }\n\n  Future<void> dispose() async {\n    cancelDownload();\n    final active = _chat;\n    _chat = null;\n    if (active != null) {\n      await active.close();\n    }\n  }\n\n  bool _isSimpleGreeting(String input) {\n    final clean = input.trim().toLowerCase().replaceAll(RegExp(r'[^\\w\\s]'), '');\n    const greetings = {\n      'hello',\n      'hi',\n      'jambo',\n      'habari',\n      'webale',\n      'salut',\n      'bonjour',\n      'thanks',\n    };\n    return greetings.contains(clean) ||\n        (clean.split(' ').length <= 2 &&\n            greetings.any((g) => clean.startsWith(g)));\n  }\n}"}
      />
      <h3><Bilingual en={<>2. Complete file: <code>lib/core/utils/text_sanitizer.dart</code></>} fr={<>2. Fichier complet : <code>lib/core/utils/text_sanitizer.dart</code></>} /></h3>
      <CodeWindow
        filename={"lib/core/utils/text_sanitizer.dart"}
        lang={"DART"}
        code={"// lib/core/utils/text_sanitizer.dart\nclass TextSanitizer {\n  /// Sanitizes accumulated model text (not single token fragments) so multi-token\n  /// LaTeX formulas such as `$NaHCO_3$` or `$\\text{H}_2\\text{O}$` render as plain\n  /// text while preserving currency amounts like `$5 to $10.50 USD`.\n  static String cleanLatexAndFormatting(\n    String input, {\n    bool preserveWhitespace = false,\n  }) {\n    if (input.isEmpty) return input;\n    var text = input;\n\n    text = text.replaceAll(\n      RegExp(\n        r'\\$\\$?\\\\?text\\{NaHCO\\}_?\\{?3\\}?\\\\?\\$\\$?|\\$NaHCO_3\\$',\n        caseSensitive: false,\n      ),\n      'Baking soda (NaHCO3)',\n    );\n    text = text.replaceAll(\n      RegExp(\n        r'\\$\\$?\\\\?text\\{H\\}_?\\{?2\\}?\\\\?text\\{O\\}\\\\?\\$\\$?|\\$H_2O\\$',\n        caseSensitive: false,\n      ),\n      'water (H2O)',\n    );\n\n    // Strip display math (`$$...$$`) and inline LaTeX (`$...$`) only when the\n    // span contains LaTeX syntax (`\\`, `_`, `^`, `=`) and does not start with a\n    // currency digit (`$5 to $10`).\n    text = text.replaceAllMapped(\n      RegExp(r'\\$\\$([^$]+)\\$\\$'),\n      (m) => _cleanMathBody(m.group(1) ?? ''),\n    );\n    text = text.replaceAllMapped(\n      RegExp(r'\\$(?!\\d)(?=[^$\\n]*[\\\\_^=])([^$\\n]+)\\$'),\n      (m) => _cleanMathBody(m.group(1) ?? ''),\n    );\n\n    // Also normalize bare LaTeX commands emitted outside dollar delimiters.\n    text = _cleanMathBody(text);\n\n    return preserveWhitespace ? text : text.trim();\n  }\n\n  static String _cleanMathBody(String body) {\n    var cleaned = body.replaceAllMapped(\n      RegExp(r'\\\\(?:text|mathrm|mathbf)\\{([^}]+)\\}'),\n      (m) => m.group(1) ?? '',\n    );\n    cleaned = cleaned.replaceAllMapped(\n      RegExp(r'([A-Za-z]+)_\\{?(\\d+)\\}?'),\n      (m) => '${m.group(1)}${m.group(2)}',\n    );\n    cleaned = cleaned.replaceAllMapped(\n      RegExp(r'([A-Za-z0-9]+)\\^\\{?([0-9+\\-]+)\\}?'),\n      (m) => '${m.group(1)}${m.group(2)}',\n    );\n    return cleaned;\n  }\n}"}
      />
    </>
  );
}

function Step8() {
  return (
    <>
      <p className={"lang-en"}>
        Gemma 4 E2B (<code>2.59 GB</code>) is a strong multimodal baseline for 4 GB to 8 GB phones, but reaching 2 GB to 3 GB Android Go handsets or serving low-resource African languages (Kiswahili, Luganda, Lingala, Kinyarwanda) with high precision calls for smaller, specialized <strong>Small Language Models (SLMs)</strong>.
      </p>
      <p className={"lang-fr"}>
        Gemma 4 E2B (<code>2,59 Go</code>) offre une excellente base multimodale sur les smartphones de 4 Go à 8 Go, mais pour atteindre les appareils Android Go de 2 Go à 3 Go ou servir avec précision des langues africaines peu dotées (kiswahili, luganda, lingala, kinyarwanda), il faut des <strong>Small Language Models (SLM)</strong> plus compacts et spécialisés.
      </p>
      <Callout
        variant={"info"}
        iconName={"info"}
        titleEn={"Scope note: conceptual overview, not a PyTorch training lab"}
        titleFr={"Périmètre : vue d'ensemble conceptuelle, pas un labo d'entraînement PyTorch"}
      >
        <p className={"lang-en"}>
          Model distillation, domain fine-tuning, and quantization workflows are dedicated ML engineering disciplines outside the scope of this Flutter mobile codelab. This step explains what is achievable at a high level so you know how the mobile stack connects to custom models; when you need to train or distill your own model in production, consult dedicated ML articles or partner with a <strong>ML / AI Engineer</strong>.
        </p>
        <p className={"lang-fr"}>
          La distillation de modèles, le fine-tuning métier et la quantization relèvent d&apos;une discipline ML dédiée qui dépasse le cadre de ce codelab mobile Flutter. Cette étape présente globalement ce qui est faisable afin de comprendre le lien entre votre app Flutter et des modèles sur mesure ; pour entraîner ou distiller votre propre modèle en production, appuyez-vous sur des articles spécialisés ou collaborez avec un <strong>ML / AI Engineer</strong>.
        </p>
      </Callout>
      <h3><Bilingual en={"1. How custom specialized SLMs plug into the exact same Flutter app"} fr={"1. Comment des SLM spécialisés se branchent sur la même app Flutter"} /></h3>
      <CodeWindow
        filename={"Conceptual Pipeline | From Domain SLM to Offline Flutter App"}
        lang={"OVERVIEW"}
        code={"[ Generalist Foundation Model (e.g. Gemma 4 E2B, 2.59 GB) ]\n       |\n       |  1. Domain adaptation & knowledge distillation (ML/AI Engineer)\n       |     Transfer agronomy, health, legal, or local-language skills\n       |     (Kiswahili, Luganda, Lingala, Kinyarwanda) into a compact SLM\n       v\n[ Compact Specialized SLM (270M to 1B parameters) ]\n       |\n       |  2. Quantization (INT4 / mixed precision) & LiteRT-LM export\n       |     Reduces disk footprint ~3x to 4x for 2 GB to 3 GB handsets\n       v\n[ Single Portable Artifact (.litertlm, ~200 MB to 700 MB) ]\n       |\n       |  3. Zero Flutter rewrite: drop straight into `flutter_edge_ai`\n       |     via `.fromNetwork(...)` or offline `.fromFile(localPath)`\n       v\n[ Same Gemmea Offline-First Flutter App ]"}
      />
      <div className={"table-responsive lang-en"}>
        <table className={"codelab-table"}>
          <thead>
            <tr>
              <th>Model tier</th>
              <th>Typical footprint</th>
              <th>Best fit in the field</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Generalist multimodal VLM</strong> (e.g. Gemma 4 E2B)</td>
              <td>~2.59 GB on disk, 4 GB to 8 GB+ RAM</td>
              <td>Crop photo diagnosis (vision), rich multilingual reasoning, and native tool calling out of the box.</td>
            </tr>
            <tr>
              <td><strong>Specialized compact SLM</strong> (270M to 1B)</td>
              <td>~200 MB to 700 MB on disk, 2 GB to 4 GB RAM</td>
              <td>Fast domain-specific text guidance, local African languages, low-data downloads, and budget Android Go phones.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={"table-responsive lang-fr"}>
        <table className={"codelab-table"}>
          <thead>
            <tr>
              <th>Catégorie de modèle</th>
              <th>Empreinte typique</th>
              <th>Meilleur usage sur le terrain</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>VLM multimodal généraliste</strong> (ex. Gemma 4 E2B)</td>
              <td>~2,59 Go sur disque, 4 Go à 8 Go+ de RAM</td>
              <td>Diagnostic photo de cultures (vision), raisonnement riche et tool calling natif prêt à l&apos;emploi.</td>
            </tr>
            <tr>
              <td><strong>SLM compact spécialisé</strong> (270M à 1B)</td>
              <td>~200 Mo à 700 Mo sur disque, 2 Go à 4 Go de RAM</td>
              <td>Conseils texte métier ultra-rapides, langues locales africaines, téléchargement léger et appareils Android Go.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><Bilingual en={"2. What we are building with SautiLM Research"} fr={"2. Ce que nous construisons avec SautiLM Research"} /></h3>
      <p className={"lang-en"}>
        This exact mobile-first philosophy drives our work at <strong><a href={"https://sautilm.com"} target={"_blank"} rel={"noopener noreferrer"}>SautiLM Research</a></strong>: designing compact, domain-specialized, sovereign SLMs tailored to African realities (agriculture, health, legal literacy, and education) and packaging them directly as portable <code>.litertlm</code> artifacts. Because our Flutter layer speaks the standard <code>flutter_edge_ai</code> + LiteRT-LM contract, swapping from Gemma 4 E2B to a compact SautiLM specialist model (or sideloading one offline via <code>fromFile</code>) requires zero architectural rewrite in the app.
      </p>
      <p className={"lang-fr"}>
        C&apos;est exactement cette approche qui guide nos travaux au sein de <strong><a href={"https://sautilm.com"} target={"_blank"} rel={"noopener noreferrer"}>SautiLM Research</a></strong> : concevoir des SLM compacts, souverains et spécialisés pour les réalités africaines (agriculture, santé, droit, éducation) et les compiler directement au format portable <code>.litertlm</code>. Comme notre couche Flutter repose sur le contrat standard <code>flutter_edge_ai</code> + LiteRT-LM, passer de Gemma 4 E2B à un modèle spécialisé SautiLM (ou le charger hors ligne via <code>fromFile</code>) ne demande aucune réécriture de l&apos;architecture mobile.
      </p>
      <h3><Bilingual en={"3. Always measure real metrics on your target handset"} fr={"3. Toujours mesurer les vraies métriques sur l'appareil cible"} /></h3>
      <p className={"lang-en"}>
        Never trust marketing tables when shipping Edge AI. Before releasing any <code>.litertlm</code> bundle (Gemma 4 E2B or a compact specialized SLM), record three real readings on your target physical phone using <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code>: (1) baseline memory before load, (2) <code>anonymousBytes</code> and <code>fileBackedBytes</code> after the first turn, and (3) real time-to-first-token and generation speed in <code>--release</code> mode.
      </p>
      <p className={"lang-fr"}>
        Ne vous fiez jamais aux benchmarks génériques pour livrer de l&apos;Edge AI. Avant de déployer n&apos;importe quel bundle <code>.litertlm</code> (Gemma 4 E2B ou SLM spécialisé compact), relevez trois mesures réelles sur votre smartphone physique cible avec <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code> : (1) la mémoire de base avant chargement, (2) <code>anonymousBytes</code> et <code>fileBackedBytes</code> après le premier tour, et (3) le temps réel jusqu&apos;au premier token et le débit en mode <code>--release</code>.
      </p>
    </>
  );
}

function Step9() {
  return (
    <>
      <h3><Bilingual en={<>1. Complete file: <code>lib/main.dart</code></>} fr={<>1. Fichier complet : <code>lib/main.dart</code></>} /></h3>
      <p className={"lang-en"}>
        Replace <code>lib/main.dart</code> with this self-contained UI using Flutter&apos;s modern <code>material_ui</code> import. It disposes controllers and native chat handles cleanly in <code>dispose()</code>, guards every <code>setState</code> with <code>mounted</code>, includes a reset button to clear the native KV-cache on demand, and displays real OS memory telemetry plus active backend (<code>cpu</code> / <code>gpu</code>) via <code>flutter_edge_ai_diagnostics</code>:
      </p>
      <p className={"lang-fr"}>
        Remplacez <code>lib/main.dart</code> par cette interface autonome basée sur l&apos;import moderne <code>material_ui</code>. Elle libère proprement les contrôleurs et le chat natif dans <code>dispose()</code>, protège chaque <code>setState</code> par <code>mounted</code>, propose un bouton de réinitialisation du cache KV natif et affiche la télémétrie mémoire OS réelle ainsi que le backend actif (<code>cpu</code> / <code>gpu</code>) via <code>flutter_edge_ai_diagnostics</code> :
      </p>
      <CodeWindow
        filename={"lib/main.dart"}
        lang={"DART"}
        code={"// lib/main.dart\nimport 'dart:async';\nimport 'dart:io';\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:flutter_edge_ai_diagnostics/flutter_edge_ai_diagnostics.dart';\nimport 'package:gemmea/core/services/gemma_engine_manager.dart';\nimport 'package:gemmea/data/datasources/gemma_local_source.dart';\nimport 'package:gemmea/data/repositories/chat_repository_impl.dart';\nimport 'package:image_picker/image_picker.dart';\nimport 'package:material_ui/material_ui.dart';\n\nvoid main() {\n  WidgetsFlutterBinding.ensureInitialized();\n  runApp(\n    const MaterialApp(\n      debugShowCheckedModeBanner: false,\n      home: MinimalGemmeaScreen(),\n    ),\n  );\n}\n\nclass MinimalGemmeaScreen extends StatefulWidget {\n  const MinimalGemmeaScreen({super.key});\n\n  @override\n  State<MinimalGemmeaScreen> createState() => _MinimalGemmeaScreenState();\n}\n\nclass _MinimalGemmeaScreenState extends State<MinimalGemmeaScreen> {\n  final _chatRepo = ChatRepositoryImpl();\n  final _visionSource = GemmaLocalSourceImpl();\n  final _controller = TextEditingController();\n\n  bool _isReady = false;\n  bool _isBusy = false;\n  bool _isDownloading = false;\n  int _downloadProgressPct = 0;\n  String? _calendarBanner;\n  String? _memorySummary;\n  String _output =\n      \"Tap 'Download Gemma' once (2.59 GB), then switch on Airplane Mode.\";\n\n  @override\n  void initState() {\n    super.initState();\n    _bootstrap();\n  }\n\n  @override\n  void dispose() {\n    _controller.dispose();\n    unawaited(_chatRepo.dispose());\n    super.dispose();\n  }\n\n  Future<void> _bootstrap() async {\n    setState(() => _isBusy = true);\n    try {\n      await _refreshMemory();\n      final installed = await _chatRepo.checkModelInstalled();\n      if (!mounted) return;\n      if (installed) {\n        setState(() {\n          _isReady = true;\n          _downloadProgressPct = 100;\n          _output =\n              'Gemma 4 LiteRT-LM Ready (100% Offline). Ask a question or scan a crop leaf.';\n        });\n      }\n    } catch (e) {\n      if (mounted) setState(() => _output = 'Init error: $e');\n    } finally {\n      if (mounted) setState(() => _isBusy = false);\n    }\n  }\n\n  Future<void> _refreshMemory() async {\n    if (!FlutterEdgeAiDiagnostics.isSupported) return;\n    try {\n      final snap = await FlutterEdgeAiDiagnostics.memorySnapshot();\n      if (!mounted) return;\n      final availMb = snap.availableBytes != null\n          ? snap.availableBytes! ~/ (1024 * 1024)\n          : null;\n      final anonMb = snap.anonymousBytes != null\n          ? snap.anonymousBytes! ~/ (1024 * 1024)\n          : null;\n      final backend = GemmaEngineManager.activeBackend?.name ?? 'idle';\n      setState(() {\n        _memorySummary =\n            'RAM free: ${availMb ?? \"n/a\"} MiB | App footprint: ${anonMb ?? \"n/a\"} MiB | Backend: $backend';\n      });\n    } on MemoryReadException {\n      // OS diagnostics unavailable on this kernel.\n    }\n  }\n\n  Future<void> _initModel() async {\n    if (_isBusy) return;\n    setState(() {\n      _isBusy = true;\n      _isDownloading = true;\n      _output = 'Downloading Gemma 4 E2B (.litertlm, 2.59 GB)...';\n    });\n    try {\n      await _chatRepo.initializeGemma((pct) {\n        if (mounted) setState(() => _downloadProgressPct = pct);\n      });\n      if (!mounted) return;\n      setState(() {\n        _isReady = true;\n        _output =\n            'Gemma 4 LiteRT-LM Ready (100% Offline). Ask a question or scan a crop leaf.';\n      });\n      await _refreshMemory();\n    } catch (e) {\n      if (!mounted) return;\n      if (CancelToken.isCancel(e)) {\n        setState(() {\n          _output = 'Download stopped. Tap Download Gemma to retry or resume.';\n        });\n      } else {\n        setState(() => _output = 'Setup error: $e');\n      }\n    } finally {\n      if (mounted) {\n        setState(() {\n          _isDownloading = false;\n          _isBusy = false;\n        });\n      }\n    }\n  }\n\n  void _stopDownload() {\n    if (!_isDownloading) return;\n    _chatRepo.cancelDownload();\n    setState(() => _output = 'Stopping download...');\n  }\n\n  Future<void> _sendChat() async {\n    final query = _controller.text.trim();\n    if (query.isEmpty || _isBusy) return;\n    _controller.clear();\n\n    setState(() {\n      _isBusy = true;\n      _calendarBanner = null;\n      _output = '';\n    });\n    try {\n      await for (final sanitizedReply in _chatRepo.getGemmaResponseStream(\n        query,\n        onToolNotice: (notice) {\n          if (mounted) setState(() => _calendarBanner = notice);\n        },\n      )) {\n        if (!mounted) return;\n        setState(() => _output = sanitizedReply);\n      }\n      await _refreshMemory();\n    } catch (e) {\n      if (!mounted) return;\n      setState(() => _output = 'Error: $e');\n    } finally {\n      if (mounted) setState(() => _isBusy = false);\n    }\n  }\n\n  Future<void> _scanLeaf(ImageSource source) async {\n    if (_isBusy) return;\n    final picked = await ImagePicker().pickImage(source: source);\n    if (picked == null || !mounted) return;\n    setState(() {\n      _isBusy = true;\n      _calendarBanner = null;\n      _output = 'Analyzing leaf image (512px) + SQLite FTS5 RAG...';\n    });\n    try {\n      final result = await _visionSource.evaluateCropImage(\n        File(picked.path),\n        'Diagnose this crop leaf and provide FAO/IITA organic remedies.',\n      );\n      if (!mounted) return;\n      setState(() => _output = result);\n      await _refreshMemory();\n    } catch (e) {\n      if (!mounted) return;\n      setState(() => _output = 'Vision error: $e');\n    } finally {\n      if (mounted) setState(() => _isBusy = false);\n    }\n  }\n\n  Future<void> _resetChat() async {\n    if (_isBusy) return;\n    setState(() => _isBusy = true);\n    try {\n      await _chatRepo.resetConversation();\n      if (!mounted) return;\n      setState(() {\n        _calendarBanner = null;\n        _output = 'Conversation cleared. Native KV-cache reset.';\n      });\n      await _refreshMemory();\n    } finally {\n      if (mounted) setState(() => _isBusy = false);\n    }\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(\n        title: const Text('Gemmea Offline AI'),\n        actions: [\n          if (_isReady) ...[\n            IconButton(\n              icon: const Icon(Icons.refresh),\n              tooltip: 'Reset chat session',\n              onPressed: _isBusy ? null : _resetChat,\n            ),\n            IconButton(\n              icon: const Icon(Icons.photo_library_outlined),\n              tooltip: 'Pick leaf from gallery',\n              onPressed: _isBusy ? null : () => _scanLeaf(ImageSource.gallery),\n            ),\n            IconButton(\n              icon: const Icon(Icons.camera_alt_outlined),\n              tooltip: 'Scan crop leaf with camera',\n              onPressed: _isBusy ? null : () => _scanLeaf(ImageSource.camera),\n            ),\n          ],\n        ],\n      ),\n      body: Padding(\n        padding: const EdgeInsets.all(16),\n        child: Column(\n          crossAxisAlignment: CrossAxisAlignment.stretch,\n          children: [\n            if (_memorySummary != null)\n              Padding(\n                padding: const EdgeInsets.only(bottom: 10),\n                child: Text(\n                  _memorySummary!,\n                  style: const TextStyle(fontSize: 12, color: Colors.blueGrey),\n                ),\n              ),\n            if (!_isReady) ...[\n              if (_isDownloading || _downloadProgressPct > 0) ...[\n                LinearProgressIndicator(\n                  value: _downloadProgressPct > 0\n                      ? _downloadProgressPct / 100.0\n                      : null,\n                ),\n                const SizedBox(height: 12),\n              ],\n              Row(\n                children: [\n                  Expanded(\n                    child: ElevatedButton(\n                      onPressed: _isBusy ? null : _initModel,\n                      child: Text(\n                        _isDownloading\n                            ? (_downloadProgressPct > 0\n                                ? '$_downloadProgressPct%'\n                                : 'Starting...')\n                            : 'Download Gemma',\n                        maxLines: 1,\n                        softWrap: false,\n                      ),\n                    ),\n                  ),\n                  if (_isDownloading) ...[\n                    const SizedBox(width: 8),\n                    OutlinedButton(\n                      onPressed: _stopDownload,\n                      child: const Text(\n                        'Stop',\n                        maxLines: 1,\n                        softWrap: false,\n                      ),\n                    ),\n                  ],\n                ],\n              ),\n              const Divider(height: 32),\n            ],\n            if (_calendarBanner != null)\n              Container(\n                margin: const EdgeInsets.only(bottom: 12),\n                padding: const EdgeInsets.all(12),\n                decoration: BoxDecoration(\n                  color: const Color(0xFFE0F2FE),\n                  border: Border.all(color: const Color(0xFF0284C7)),\n                  borderRadius: BorderRadius.circular(8),\n                ),\n                child: Text(\n                  _calendarBanner!,\n                  style: const TextStyle(\n                    fontWeight: FontWeight.w600,\n                    color: Color(0xFF0369A1),\n                  ),\n                ),\n              ),\n            Expanded(\n              child: SingleChildScrollView(\n                child: SelectableText(\n                  _output,\n                  style: const TextStyle(fontSize: 15, height: 1.5),\n                ),\n              ),\n            ),\n            if (_isReady)\n              Row(\n                children: [\n                  Expanded(\n                    child: TextField(\n                      controller: _controller,\n                      onSubmitted: (_) => _sendChat(),\n                      decoration: const InputDecoration(\n                        hintText:\n                            'Ask about cassava mosaic, maize spacing, or rain...',\n                      ),\n                    ),\n                  ),\n                  IconButton(\n                    icon: const Icon(Icons.send),\n                    onPressed: _isBusy ? null : _sendChat,\n                  ),\n                ],\n              ),\n          ],\n        ),\n      ),\n    );\n  }\n}"}
      />
      <h3><Bilingual en={"2. End-to-end verification checklist"} fr={"2. Checklist de vérification finale"} /></h3>
      <p className={"lang-en"}>
        Run these commands inside your <code>gemmea</code> directory to confirm zero analyzer issues and launch the release build on your connected Android device:
      </p>
      <p className={"lang-fr"}>
        Exécutez ces commandes dans votre dossier <code>gemmea</code> pour confirmer zéro avertissement d&apos;analyse et lancer le build release sur votre smartphone Android connecté :
      </p>
      <CodeWindow
        filename={"Terminal | Verify & run in release mode"}
        lang={"BASH"}
        code={"# Verify the 6-file codelab project resolves, analyzes with zero issues, and runs cleanly:\nflutter pub get\ndart analyze\nflutter analyze\nflutter run --release"}
      />
      <h3><Bilingual en={"3. Key engineering takeaways"} fr={"3. Points clés à retenir"} /></h3>
      <ol className={"lang-en"}>
        <li><strong>Unify model configuration:</strong> Share a single <code>maxTokens</code> (<code>2048</code>) across Vision and Chat in <code>GemmaEngineManager</code> so <code>getActiveModel()</code> reuses the loaded 2.59 GB weights instead of reloading them, and pin <code>ActivationDataType.float16</code> on the GPU fallback for 4 GB phones.</li>
        <li><strong>Use a strict FIFO inference queue:</strong> Never wrap multi-minute network downloads in the inference lock and never break a mutex mid-flight while a native C++ turn is still executing.</li>
        <li><strong>Preserve native KV-cache and close handles cleanly:</strong> Keep a persistent <code>openChat()</code> across turns, inject per-turn RAG context into the user message, and always close detached <code>openSession()</code> calls in <code>finally</code>.</li>
        <li><strong>Get SQLite FTS5 &amp; persistence details right:</strong> Place FTS5 prefix wildcards outside quotes (<code>&quot;term&quot;*</code>), wire all three FTS sync triggers, and use SQLite <code>UPSERT</code> so on-device Tool Calling persists reliably every day.</li>
        <li><strong>Use specialized SLMs when hardware gets tighter:</strong> Pair this exact Flutter architecture with compact domain <code>.litertlm</code> models (such as those explored at <strong>SautiLM Research</strong>) when targeting 2 GB to 3 GB devices or local languages.</li>
      </ol>
      <ol className={"lang-fr"}>
        <li><strong>Unifier la configuration modèle :</strong> Partagez un seul <code>maxTokens</code> (<code>2 048</code>) entre Vision et Chat dans <code>GemmaEngineManager</code> pour que <code>getActiveModel()</code> réutilise le modèle chargé de 2,59 Go sans le recharger, et forcez <code>ActivationDataType.float16</code> sur le repli GPU pour les téléphones 4 Go.</li>
        <li><strong>Maintenir une file FIFO stricte :</strong> N&apos;enfermez jamais un téléchargement réseau long dans le verrou d&apos;inférence et ne cassez jamais un mutex pendant qu&apos;un calcul natif C++ tourne encore.</li>
        <li><strong>Préserver le cache KV et fermer chaque session :</strong> Réutilisez un <code>openChat()</code> persistant entre les tours, injectez le contexte RAG dans le message utilisateur du tour et fermez chaque <code>openSession()</code> dans <code>finally</code>.</li>
        <li><strong>Soigner SQLite FTS5 et la persistance :</strong> Placez l&apos;astérisque préfixe FTS5 hors des guillemets (<code>&quot;term&quot;*</code>), déclarez les trois triggers de synchronisation FTS et utilisez un <code>UPSERT</code> SQLite pour un Tool Calling fiable jour après jour.</li>
        <li><strong>Passer aux SLM spécialisés sur matériel plus contraint :</strong> Associez cette même architecture Flutter à des modèles métier compacts en <code>.litertlm</code> (comme ceux explorés avec <strong>SautiLM Research</strong>) pour cibler les appareils 2-3 Go ou les langues locales.</li>
      </ol>
      <h3><Bilingual en={"4. Official documentation & further resources"} fr={"4. Ressources officielles et pour aller plus loin"} /></h3>
      <ul className={"lang-en"}>
        <li><strong>SautiLM Research:</strong> <a href={"https://sautilm.com"} target={"_blank"} rel={"noopener noreferrer"}>sautilm.com</a></li>
        <li><strong>Gemmea inspiration project (public repo):</strong> <a href={"https://github.com/glosings0n/gemmea"} target={"_blank"} rel={"noopener noreferrer"}>github.com/glosings0n/gemmea</a></li>
        <li><strong>Flutter Edge AI on pub.dev:</strong> <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}>pub.dev/packages/flutter_edge_ai</a></li>
        <li><strong>Flutter Edge AI documentation:</strong> <a href={"https://flutteredge.ai"} target={"_blank"} rel={"noopener noreferrer"}>flutteredge.ai</a></li>
        <li><strong>Google LiteRT documentation:</strong> <a href={"https://ai.google.dev/edge/litert"} target={"_blank"} rel={"noopener noreferrer"}>ai.google.dev/edge/litert</a></li>
        <li><strong>SQLite FTS5 &amp; BM25 specification:</strong> <a href={"https://www.sqlite.org/fts5.html"} target={"_blank"} rel={"noopener noreferrer"}>sqlite.org/fts5.html</a></li>
      </ul>
      <ul className={"lang-fr"}>
        <li><strong>SautiLM Research :</strong> <a href={"https://sautilm.com"} target={"_blank"} rel={"noopener noreferrer"}>sautilm.com</a></li>
        <li><strong>Projet d&apos;inspiration Gemmea (dépôt public) :</strong> <a href={"https://github.com/glosings0n/gemmea"} target={"_blank"} rel={"noopener noreferrer"}>github.com/glosings0n/gemmea</a></li>
        <li><strong>Package flutter_edge_ai sur pub.dev :</strong> <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}>pub.dev/packages/flutter_edge_ai</a></li>
        <li><strong>Documentation officielle Flutter Edge AI :</strong> <a href={"https://flutteredge.ai"} target={"_blank"} rel={"noopener noreferrer"}>flutteredge.ai</a></li>
        <li><strong>Documentation Google LiteRT :</strong> <a href={"https://ai.google.dev/edge/litert"} target={"_blank"} rel={"noopener noreferrer"}>ai.google.dev/edge/litert</a></li>
        <li><strong>Spécification officielle SQLite FTS5 et BM25 :</strong> <a href={"https://www.sqlite.org/fts5.html"} target={"_blank"} rel={"noopener noreferrer"}>sqlite.org/fts5.html</a></li>
      </ul>
      <CodeWindow
        filename={"Terminal | Migrating an existing flutter_gemma project"}
        lang={"BASH"}
        code={"# 1. Replace legacy flutter_gemma dependencies with flutter_edge_ai:\nflutter pub remove flutter_gemma flutter_gemma_litertlm\nflutter pub add flutter_edge_ai flutter_edge_ai_litertlm flutter_edge_ai_diagnostics\n\n# 2. Apply automated symbol renames:\ndart fix --apply\n\n# 3. Replace deprecated createSession()/createChat() with openSession()/openChat() + close(),\n#    raise Android minSdk to 30, and verify:\nflutter analyze\nflutter test"}
      />
      <Callout
        variant={"info"}
        iconName={"users"}
        titleEn={"Webale Nnyo / Asante Sana, droidCon Uganda 2026"}
        titleFr={"Webale Nnyo / Asante Sana, droidCon Uganda 2026"}
      >
        <p className={"lang-en"}>
          Built by <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Founder @ <MusanTekWordmark /> &amp; Founder of <a href={"https://flutterfirecamp.dev"} target={"_blank"} rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
        </p>
        <p className={"lang-fr"}>
          Conçu par <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener noreferrer"}>@glosings0n</a>), Fondateur @ <MusanTekWordmark /> et Fondateur de <a href={"https://flutterfirecamp.dev"} target={"_blank"} rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
        </p>
      </Callout>
    </>
  );
}

export const codelabData: CodelabDefinition = {
  slug: "flutter-gemma-droidcon-ug-2026",
  navItems: [
    { index: 0, titleEn: "Overview & prerequisites", titleFr: "Vue d'ensemble et prérequis", time: "4m" },
    { index: 1, titleEn: "Architecture & setup", titleFr: "Architecture et configuration", time: "5m" },
    { index: 2, titleEn: "Sizing & catalog install", titleFr: "Dimensionnement et installation", time: "5m" },
    { index: 3, titleEn: "Unified model & FIFO queue", titleFr: "Modèle unifié et file FIFO", time: "7m" },
    { index: 4, titleEn: "512px Vision VLM & cleanup", titleFr: "Vision VLM 512px et nettoyage", time: "6m" },
    { index: 5, titleEn: "SQLite FTS5 + BM25 RAG", titleFr: "RAG local SQLite FTS5 + BM25", time: "6m" },
    { index: 6, titleEn: "Persistent chat & tools", titleFr: "Chat persistant et outils", time: "6m" },
    { index: 7, titleEn: "SLMs & SautiLM Research", titleFr: "SLM et SautiLM Research", time: "4m" },
    { index: 8, titleEn: "Runnable app & takeaways", titleFr: "Application et points clés", time: "2m" },
  ],
  steps: [
    {
      index: 0,
      duration: 4,
      stepMetaEn: "Step 1 of 9 | Context & motivation",
      stepMetaFr: "Étape 1 sur 9 | Contexte et motivation",
      titleEn: "Overview: why offline-first Edge AI matters in Africa",
      titleFr: "Vue d'ensemble : pourquoi l'IA embarquée hors ligne est vitale en Afrique",
      lastUpdatedIso: "2026-12-15",
      lastUpdatedEn: "December 15, 2026",
      lastUpdatedFr: "15 décembre 2026",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step1,
    },
    {
      index: 1,
      duration: 5,
      stepMetaEn: "Step 2 of 9 | System design",
      stepMetaFr: "Étape 2 sur 9 | Architecture système",
      titleEn: <>Offline-first architecture &amp; <code>flutter_edge_ai</code> setup</>,
      titleFr: <>Architecture hors ligne et configuration de <code>flutter_edge_ai</code></>,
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
      stepMetaEn: "Step 3 of 9 | Memory & asset delivery",
      stepMetaFr: "Étape 3 sur 9 | Mémoire et livraison du modèle",
      titleEn: "Real model sizing (2.59 GB) & commit-pinned LiteRT-LM install",
      titleFr: "Dimensionnement réel (2,59 Go) et installation LiteRT-LM épinglée",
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
      stepMetaEn: "Step 4 of 9 | Native lifecycle & hardware",
      stepMetaFr: "Étape 4 sur 9 | Cycle de vie natif et matériel",
      titleEn: "Unified model config, strict FIFO queue & CPU vs. GPU",
      titleFr: "Configuration modèle unifiée, file FIFO stricte et CPU vs GPU",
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
      stepMetaEn: "Step 5 of 9 | Multimodal vision",
      stepMetaFr: "Étape 5 sur 9 | Vision multimodale",
      titleEn: "EXIF-safe 512px image codec, openSession() & Early-Exit guardrails",
      titleFr: "Codec image 512px EXIF, openSession() et garde-fou Early-Exit",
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
      stepMetaEn: "Step 6 of 9 | Grounded local retrieval",
      stepMetaFr: "Étape 6 sur 9 | Recherche locale ancrée",
      titleEn: "Disk-backed local RAG with SQLite FTS5, BM25 & calendar UPSERT",
      titleFr: "RAG local sur disque avec SQLite FTS5, BM25 et UPSERT calendrier",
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
      stepMetaEn: "Step 7 of 9 | Conversational UX & tool use",
      stepMetaFr: "Étape 7 sur 9 | UX conversationnelle et outils locaux",
      titleEn: "Persistent openChat KV-cache, real Tool Calling & safe sanitization",
      titleFr: "Cache KV persistant, vrai Tool Calling et assainissement ciblé",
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
      stepMetaEn: "Step 8 of 9 | Specialized SLMs & ecosystem",
      stepMetaFr: "Étape 8 sur 9 | SLM spécialisés et écosystème",
      titleEn: "Beyond Gemma 4 E2B: specialized SLMs, distillation & SautiLM Research",
      titleFr: "Au-delà de Gemma 4 E2B : SLM spécialisés, distillation et SautiLM Research",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "",
      finalCtaEn: "",
      finalCtaFr: "",
      render: Step8,
    },
    {
      index: 8,
      duration: 2,
      stepMetaEn: "Step 9 of 9 | Minimal runnable app & wrap-up",
      stepMetaFr: "Étape 9 sur 9 | Application exécutable et conclusion",
      titleEn: "Run the minimal app, verification & key engineering takeaways",
      titleFr: "Exécuter l'application, vérification et points clés à retenir",
      lastUpdatedIso: "",
      lastUpdatedEn: "",
      lastUpdatedFr: "",
      finalCtaHref: "https://github.com/glosings0n/gemmea",
      finalCtaEn: "GitHub",
      finalCtaFr: "GitHub",
      render: Step9,
    },
  ],
};
