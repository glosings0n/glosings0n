import { FlutterFireCampWordmark, MusanTekWordmark } from "@repo/ui";
import { Bilingual } from "@/components/Bilingual";
import { Callout } from "@/components/Callout";
import { CodeWindow } from "@/components/CodeWindow";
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
          The package has officially transitioned from <code>flutter_gemma</code> to <strong><code>flutter_edge_ai</code></strong> (paired with opt-in engines such as <code>flutter_edge_ai_litertlm</code>, <code>flutter_edge_ai_llama</code>, <code>flutter_edge_ai_onnx</code>, and <code>flutter_edge_ai_builtin_ai</code>). All code in this codelab is verified against <code>flutter_edge_ai ^2.8.0</code> and <code>flutter_edge_ai_litertlm ^1.22.2</code>.
        </p>
        <p className={"lang-fr"}>
          Le package a officiellement évolué de <code>flutter_gemma</code> vers <strong><code>flutter_edge_ai</code></strong> (associé aux moteurs modulaires <code>flutter_edge_ai_litertlm</code>, <code>flutter_edge_ai_llama</code>, <code>flutter_edge_ai_onnx</code> et <code>flutter_edge_ai_builtin_ai</code>). Tout le code de ce codelab est vérifié avec <code>flutter_edge_ai ^2.8.0</code> et <code>flutter_edge_ai_litertlm ^1.22.2</code>.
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
        <li><strong>The hardware boundary:</strong> Unoptimized models and leaked native sessions quickly trigger Android&apos;s Low Memory Killer (<code>lmkd</code>) on mid-range smartphones.</li>
      </ol>
      <ol className={"lang-fr"}>
        <li><strong>La réalité de la connectivité :</strong> Les utilisateurs perdent régulièrement le signal dès qu&apos;ils quittent Kampala vers Gulu, Mbarara ou les zones rurales du Kivu.</li>
        <li><strong>Le piège économique des API Cloud :</strong> Payer des factures d&apos;API LLM en <strong>USD</strong> alors que les utilisateurs paient en <strong>UGX</strong> ou <strong>CDF</strong> (avec des forfaits data prépayés) compromet la viabilité économique.</li>
        <li><strong>La limite matérielle :</strong> Des modèles mal dimensionnés ou des sessions natives non fermées déclenchent immédiatement le Low Memory Killer d&apos;Android (<code>lmkd</code>) sur les smartphones milieu de gamme.</li>
      </ol>
      <h3><Bilingual en={"2. Learning goals & what you will build"} fr={"2. Objectifs et ce que vous allez construire"} /></h3>
      <ul className={"lang-en"}>
        <li>Configure <code>flutter_edge_ai ^2.8.0</code>, <code>flutter_edge_ai_litertlm ^1.22.2</code>, and <code>flutter_edge_ai_diagnostics ^0.6.1</code> on Android (<code>minSdk 30</code>) and iOS (<code>15.0+</code>).</li>
        <li>Install <code>gemma-4-E2B-it.litertlm</code> (2.59 GB) using built-in resumable downloads (<code>fromNetwork</code>) or offline sideloading (<code>fromFile</code>).</li>
        <li>Prevent native C++ FFI concurrency deadlocks and native memory leaks using <code>GemmaEngineManager</code> plus modern <code>openSession()</code> / <code>openChat()</code> with guaranteed <code>close()</code> cleanup.</li>
        <li>Downsample camera photos to <code>512px</code> with immediate <code>image.dispose()</code> and add prompt-level Early-Exit guardrails.</li>
        <li>Ground local answers without loading a second neural embedding model in RAM using disk-backed <strong>SQLite FTS5 + BM25 Local RAG</strong>.</li>
        <li>Execute <strong>real on-device Function Calling</strong> via <code>Tool</code> and <code>generateChatResponseWithTools</code> to update a local SQLite irrigation calendar.</li>
        <li>Understand the factual PyTorch distillation + <code>litert-torch export_hf</code> pipeline for compact Gemma 3 270M SLMs and how to benchmark them honestly on target devices.</li>
      </ul>
      <ul className={"lang-fr"}>
        <li>Configurer <code>flutter_edge_ai ^2.8.0</code>, <code>flutter_edge_ai_litertlm ^1.22.2</code> et <code>flutter_edge_ai_diagnostics ^0.6.1</code> sur Android (<code>minSdk 30</code>) et iOS (<code>15.0+</code>).</li>
        <li>Installer <code>gemma-4-E2B-it.litertlm</code> (2,59 Go) via le téléchargement avec reprise intégré (<code>fromNetwork</code>) ou par transfert hors ligne (<code>fromFile</code>).</li>
        <li>Prévenir les deadlocks FFI et les fuites mémoire natives avec <code>GemmaEngineManager</code> et les APIs modernes <code>openSession()</code> / <code>openChat()</code> accompagnées d&apos;un <code>close()</code> garanti.</li>
        <li>Réduire les photos caméra à <code>512px</code> avec <code>image.dispose()</code> immédiat et intégrer un garde-fou d&apos;arrêt anticipé (Early-Exit).</li>
        <li>Ancrer les réponses locales sans charger un second modèle d&apos;embeddings en RAM grâce au <strong>RAG local SQLite FTS5 + BM25</strong> sur disque.</li>
        <li>Exécuter un <strong>vrai Function Calling embarqué</strong> avec <code>Tool</code> et <code>generateChatResponseWithTools</code> pour mettre à jour le calendrier d&apos;irrigation SQLite.</li>
        <li>Comprendre le pipeline factuel de distillation PyTorch et d&apos;export <code>litert-torch export_hf</code> sur Gemma 3 270M et comment mesurer les performances réelles sur appareil cible.</li>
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
              <td><strong>Dart 3.12.0+</strong> (current stable Flutter SDK)</td>
              <td>Required by <code>flutter_edge_ai ^2.8.0</code> and modern FFI native asset hooks.</td>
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
              <td><strong>Physical 64-bit ARM (<code>arm64-v8a</code>) phone</strong> with <strong>4 GB to 6 GB+ RAM</strong> and <strong>4.0 GB+ free storage</strong></td>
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
              <td><strong>Dart 3.12.0+</strong> (SDK Flutter stable récent)</td>
              <td>Requis par <code>flutter_edge_ai ^2.8.0</code> et les hooks FFI d&apos;assets natifs.</td>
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
              <td><strong>Smartphone physique ARM 64-bit (<code>arm64-v8a</code>)</strong> avec <strong>4 Go à 6 Go+ de RAM</strong> et <strong>4,0 Go+ d&apos;espace libre</strong></td>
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
        code={"# 1. Verify Flutter, Dart (>= 3.12.0), Android toolchain & JDK 17\nflutter doctor -v\n\n# 2. Verify your physical 64-bit ARM Android phone is connected with USB Debugging enabled\nflutter devices"}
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
        code={"[ Farmer / User in the Field (Airplane Mode ON) ]\n       |\n       +-- 1. Captures Leaf Photo OR Asks Question\n       v\n+----------------------------------------------------------------------+\n| 1. LOCAL RAG ENGINE (SQLite FTS5 + BM25 Ranking)                     |\n| - Searches indexed FAO & IITA agronomic manuals on disk              |\n| - Extracts verified pathogen symptoms, organic dosages & seasons     |\n+------------------------------+---------------------------------------+\n                               | 2. Injects Factual Grounding Context\n                               v\n+----------------------------------------------------------------------+\n| 2. ON-DEVICE ENGINE (flutter_edge_ai 2.8 + LiteRT-LM Runtime)        |\n| - GemmaEngineManager: Single-threaded FFI Mutex + 15s Timeout Lock   |\n| - Vision VLM: 512px image + openSession() + guaranteed close()       |\n| - Chat + Tools: openChat(tools: [...]) + generateChatResponseWithTools\n+------------------------------+---------------------------------------+\n                               | 3. Streams Sanitized Text & Tool Calls\n                               v\n+----------------------------------------------------------------------+\n| 3. FLUTTER UI & OS DIAGNOSTICS                                       |\n| - Accumulated-buffer LaTeX sanitizer ($NaHCO_3$ -> plain text)       |\n| - Real on-device Tool Calling (updates SQLite irrigation calendar)   |\n| - Real OS memory telemetry via flutter_edge_ai_diagnostics           |\n+----------------------------------------------------------------------+"}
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
        code={"lib/\n|-- core/\n|   |-- services/\n|   |   `-- gemma_engine_manager.dart    # Step 4: Native FFI Mutex & Hot-Reload Lock\n|   `-- utils/\n|       `-- text_sanitizer.dart          # Step 7: Accumulated-Buffer LaTeX Sanitizer\n|-- data/\n|   |-- datasources/\n|   |   |-- gemma_local_source.dart      # Step 5: 512px Vision VLM & openSession/close\n|   |   `-- sqlite_helper.dart           # Step 6: Disk-Backed SQLite FTS5 + BM25 RAG\n|   `-- repositories/\n|       `-- chat_repository_impl.dart    # Steps 3 & 7: Resumable Install + Real Tool Loop\n`-- main.dart                            # Step 9: Minimal Runnable App + OS Diagnostics"}
      />
      <h3><Bilingual en={<>2. Replace <code>pubspec.yaml</code> &amp; fetch packages</>} fr={<>2. Remplacer <code>pubspec.yaml</code> et installer les paquets</>} /></h3>
      <CodeWindow
        filename={"pubspec.yaml"}
        lang={"YAML"}
        code={"name: gemmea\ndescription: \"Offline-first AI agronomic assistant powered by flutter_edge_ai (LiteRT-LM) & SQLite FTS5 RAG.\"\npublish_to: 'none'\nversion: 0.2.0+1\n\nenvironment:\n  sdk: '>=3.12.0 <4.0.0'\n\ndependencies:\n  flutter:\n    sdk: flutter\n\n  # On-device Edge AI runtime (LiteRT-LM native bindings & OS diagnostics)\n  flutter_edge_ai: ^2.8.0\n  flutter_edge_ai_litertlm: ^1.22.2\n  flutter_edge_ai_diagnostics: ^0.6.1\n\n  # Local FTS5 RAG database & multimodal camera/gallery input\n  sqflite: ^2.4.2\n  path: ^1.9.1\n  image_picker: ^1.1.2\n\ndev_dependencies:\n  flutter_test:\n    sdk: flutter\n  flutter_lints: ^6.0.0\n\nflutter:\n  uses-material-design: true"}
      />
      <h3><Bilingual en={<>3. Android (<code>minSdk = 30</code>) &amp; iOS platform setup</>} fr={<>3. Configuration Android (<code>minSdk = 30</code>) et iOS</>} /></h3>
      <p className={"lang-en"}>
        Update <code>android/app/build.gradle.kts</code> to <strong><code>minSdk = 30</code></strong> (required by LiteRT-LM in <code>flutter_edge_ai_litertlm</code>), add <code>INTERNET</code> and <code>CAMERA</code> permissions in <code>AndroidManifest.xml</code>, and configure static frameworks + memory entitlements on iOS:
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
        code={"<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\">\n    <uses-permission android:name=\"android.permission.INTERNET\" />\n    <uses-permission android:name=\"android.permission.CAMERA\" />\n\n    <application\n        android:label=\"Gemmea\"\n        android:name=\"${applicationName}\"\n        android:icon=\"@mipmap/ic_launcher\">\n        <activity\n            android:name=\".MainActivity\"\n            android:exported=\"true\"\n            android:launchMode=\"singleTop\"\n            android:taskAffinity=\"\"\n            android:theme=\"@style/LaunchTheme\"\n            android:configChanges=\"orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode\"\n            android:hardwareAccelerated=\"true\"\n            android:windowSoftInputMode=\"adjustResize\">\n            <meta-data\n              android:name=\"io.flutter.embedding.android.NormalTheme\"\n              android:resource=\"@style/NormalTheme\"\n              />\n            <intent-filter>\n                <action android:name=\"android.intent.action.MAIN\"/>\n                <category android:name=\"android.intent.category.LAUNCHER\"/>\n            </intent-filter>\n        </activity>\n        <meta-data\n            android:name=\"flutterEmbedding\"\n            android:value=\"2\" />\n    </application>\n</manifest>"}
      />
      <CodeWindow
        filename={"iOS Podfile, Runner.entitlements & Info.plist"}
        lang={"RUBY / XML"}
        code={"# ios/Podfile\nplatform :ios, '15.0'\nuse_frameworks! :linkage => :static\n\n<!-- ios/Runner/Runner.entitlements (required for large model memory mapping on iOS) -->\n<key>com.apple.developer.kernel.extended-virtual-addressing</key>\n<true/>\n<key>com.apple.developer.kernel.increased-memory-limit</key>\n<true/>\n\n<!-- ios/Runner/Info.plist (required by image_picker for crop leaf scans) -->\n<key>NSCameraUsageDescription</key>\n<string>Gemmea uses the camera to photograph crop leaves for offline diagnosis.</string>\n<key>NSPhotoLibraryUsageDescription</key>\n<string>Gemmea accesses your gallery to analyze saved crop leaf photos offline.</string>"}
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
          <span className={"metric-label"}>Verified size of <code>gemma-4-E2B-it.litertlm</code> (2 468 MiB on Hugging Face)</span>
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
      <h3><Bilingual en={"Resumable installation via FlutterEdgeAi.installModel"} fr={"Installation avec reprise via FlutterEdgeAi.installModel"} /></h3>
      <p className={"lang-en"}>
        In <code>flutter_edge_ai ^2.8.0</code>, <code>FlutterEdgeAi.installModel(...).fromNetwork(url).withProgress(...)</code> uses <code>background_downloader</code> under the hood for chunked, resumable downloads on unstable 3G/4G networks. When distributing in zero-connectivity rural zones, you can also pass a local path (copied via USB or Nearby Share) directly to <code>.fromFile(localFilePath).install()</code>.
      </p>
      <p className={"lang-fr"}>
        Dans <code>flutter_edge_ai ^2.8.0</code>, <code>FlutterEdgeAi.installModel(...).fromNetwork(url).withProgress(...)</code> s&apos;appuie sur <code>background_downloader</code> pour gérer nativement les téléchargements par blocs avec reprise sur coupure 3G/4G. En zone totalement hors réseau, vous pouvez aussi installer un fichier transféré par USB ou Nearby Share via <code>.fromFile(localFilePath).install()</code>.
      </p>
      <CodeWindow
        filename={"lib/data/repositories/chat_repository_impl.dart (Model install excerpt)"}
        lang={"DART"}
        code={"// Inside ChatRepositoryImpl (complete file in Step 7)\nstatic const String defaultModelUrl =\n    'https://huggingface.co/litert-community/'\n    'gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it.litertlm';\n\nFuture<void> initializeGemma(\n  void Function(int progressPct) onProgress, {\n  String? localFilePath,\n}) async {\n  return GemmaEngineManager.runWithLock(() async {\n    await GemmaEngineManager.ensureInitialized();\n    if (await FlutterEdgeAi.hasActiveModel()) {\n      onProgress(100);\n      return;\n    }\n\n    final builder = FlutterEdgeAi.installModel(\n      modelType: ModelType.gemma4,\n      fileType: ModelFileType.litertlm,\n    );\n\n    // Offline sideload path (e.g. file transferred via Nearby Share or USB)\n    if (localFilePath != null && localFilePath.isNotEmpty) {\n      await builder.fromFile(localFilePath).install();\n      onProgress(100);\n      return;\n    }\n\n    // Built-in resumable background download via `flutter_edge_ai`\n    await builder\n        .fromNetwork(defaultModelUrl)\n        .withProgress(onProgress)\n        .install();\n  });\n}"}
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
        titleEn={"Production failure #1: concurrent native sessions & leaked handles"}
        titleFr={"Défaillance terrain #1 : sessions natives concurrentes et poignées non fermées"}
      >
        <p className={"lang-en"}>
          Calling a vision scan and a chat turn concurrently on a single native LiteRT-LM model, or forgetting to call <code>close()</code> on old sessions/chats, causes native deadlocks, <code>PlatformException(channel-error)</code>, or steady C++ RAM growth until <code>lmkd</code> kills the process.
        </p>
        <p className={"lang-fr"}>
          Lancer un scan photo et un tour de chat simultanément sur un même modèle LiteRT-LM natif, ou oublier d&apos;appeler <code>close()</code> sur les anciennes sessions, provoque des deadlocks natifs, des <code>PlatformException(channel-error)</code> ou une fuite RAM C++ jusqu&apos;à l&apos;arrêt par <code>lmkd</code>.
        </p>
      </Callout>
      <h3><Bilingual en={<>1. Serialize access with <code>GemmaEngineManager</code></>} fr={<>1. Sérialiser l&apos;accès avec <code>GemmaEngineManager</code></>} /></h3>
      <CodeWindow
        filename={"lib/core/services/gemma_engine_manager.dart"}
        lang={"DART"}
        code={"// lib/core/services/gemma_engine_manager.dart\nimport 'dart:async';\nimport 'dart:developer' as dev;\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:flutter_edge_ai_litertlm/flutter_edge_ai_litertlm.dart';\n\nclass GemmaEngineManager {\n  static bool _isInitialized = false;\n  static Completer<void>? _initCompleter;\n  static Future<void>? _activeExecution;\n  static Future<void> Function()? _onResetChatCallback;\n\n  static bool get isInitialized => _isInitialized;\n  static bool get isBusy => _activeExecution != null;\n\n  static void setResetChatCallback(Future<void> Function() callback) {\n    _onResetChatCallback = callback;\n  }\n\n  static Future<void> resetChatSession() async {\n    await _onResetChatCallback?.call();\n  }\n\n  /// Force-clears stale lock state and closes active chat handles on Hot Reload or FFI errors.\n  static Future<void> forceResetLockState() async {\n    dev.log('Force resetting GemmaEngineManager lock state & session handles.');\n    _activeExecution = null;\n    _initCompleter = null;\n    await resetChatSession();\n  }\n\n  static Future<void> ensureInitialized() async {\n    if (_isInitialized) return;\n    if (_initCompleter != null) return _initCompleter!.future;\n\n    _initCompleter = Completer<void>();\n    try {\n      await FlutterEdgeAi.initialize(\n        inferenceEngines: const [LiteRtLmEngine()],\n      );\n      _isInitialized = true;\n      _initCompleter!.complete();\n    } catch (e) {\n      // Native FFI engine may already be bound across a Flutter Hot Reload.\n      _isInitialized = true;\n      if (!(_initCompleter?.isCompleted ?? true)) _initCompleter!.complete();\n    } finally {\n      _initCompleter = null;\n    }\n  }\n\n  /// Serializes Future operations against the single native LiteRT-LM execution graph.\n  static Future<T> runWithLock<T>(Future<T> Function() action) async {\n    final previousExecution = _activeExecution;\n    final completer = Completer<void>();\n    _activeExecution = completer.future;\n\n    if (previousExecution != null) {\n      try {\n        await previousExecution.timeout(const Duration(seconds: 15));\n      } on TimeoutException {\n        await forceResetLockState();\n      } catch (_) {}\n    }\n\n    try {\n      return await action();\n    } catch (e) {\n      if (e.toString().contains('channel-error') ||\n          e.toString().contains('PlatformException')) {\n        await forceResetLockState();\n      }\n      rethrow;\n    } finally {\n      if (!completer.isCompleted) completer.complete();\n      if (_activeExecution == completer.future) _activeExecution = null;\n    }\n  }\n\n  /// Serializes Stream operations with the same FFI mutex & deadlock protection.\n  static Stream<T> runStreamWithLock<T>(\n    Stream<T> Function() streamFactory,\n  ) async* {\n    final previousExecution = _activeExecution;\n    final completer = Completer<void>();\n    _activeExecution = completer.future;\n\n    if (previousExecution != null) {\n      try {\n        await previousExecution.timeout(const Duration(seconds: 15));\n      } on TimeoutException {\n        await forceResetLockState();\n      } catch (_) {}\n    }\n\n    try {\n      await for (final value in streamFactory()) {\n        yield value;\n      }\n    } catch (e) {\n      if (e.toString().contains('channel-error') ||\n          e.toString().contains('PlatformException')) {\n        await forceResetLockState();\n      }\n      rethrow;\n    } finally {\n      if (!completer.isCompleted) completer.complete();\n      if (_activeExecution == completer.future) _activeExecution = null;\n    }\n  }\n}"}
      />
      <h3><Bilingual en={"2. Hardware backend strategy: CPU vs. GPU on Android"} fr={"2. Stratégie matérielle : CPU vs GPU sur Android"} /></h3>
      <p className={"lang-en"}>
        <code>flutter_edge_ai</code> lets you select <code>PreferredBackend.cpu</code> or <code>PreferredBackend.gpu</code> in <code>FlutterEdgeAi.getActiveModel()</code>. Across heterogeneous East African Android fleets (MediaTek Helio / Unisoc chipsets with Mali or PowerVR GPUs), starting with CPU avoids Vulkan/OpenCL driver segmentation faults and lets the Linux kernel page weights via <code>mmap()</code>, while mid-range and flagship Snapdragon / Apple Metal devices benefit from GPU acceleration.
      </p>
      <p className={"lang-fr"}>
        <code>flutter_edge_ai</code> permet de choisir <code>PreferredBackend.cpu</code> ou <code>PreferredBackend.gpu</code> dans <code>FlutterEdgeAi.getActiveModel()</code>. Sur un parc Android hétérogène (puces MediaTek Helio / Unisoc avec GPU Mali ou PowerVR), privilégier le CPU évite les crashs natifs de pilotes Vulkan/OpenCL et laisse le noyau Linux paginer les poids via <code>mmap()</code>, tandis que les appareils Snapdragon récents et Apple Metal profitent de l&apos;accélération GPU.
      </p>
      <CodeWindow
        filename={"Resilient backend initialization (CPU first with GPU fallback)"}
        lang={"DART"}
        code={"InferenceModel model;\ntry {\n  // 1. Prefer CPU first for deterministic stability across fragmented Android GPU drivers\n  model = await FlutterEdgeAi.getActiveModel(\n    supportImage: true,\n    maxTokens: 2048,\n    preferredBackend: PreferredBackend.cpu,\n  );\n} catch (e) {\n  // 2. Fallback to GPU or platform default backend\n  model = await FlutterEdgeAi.getActiveModel(\n    supportImage: true,\n    maxTokens: 2048,\n    preferredBackend: PreferredBackend.gpu,\n  );\n}"}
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
        titleEn={"Production failures #2 & #3: 12 MP camera OOMs & non-leaf compute waste"}
        titleFr={"Défaillances terrain #2 et #3 : crashs OOM caméra 12 MP et calculs hors sujet"}
      >
        <p className={"lang-en"}>
          Passing raw 4000x3000 photos into vision inference allocates huge RGBA buffers before the vision encoder downscales them anyway. Resizing to <code>targetWidth: 512</code> via <code>dart:ui</code>, calling <code>image.dispose()</code> in <code>finally</code>, and enforcing a prompt-level Step 1 Early-Exit cut memory spikes and stop the model from generating long advice on non-plant photos.
        </p>
        <p className={"lang-fr"}>
          Envoyer une photo brute 4000x3000 dans l&apos;encodeur visuel alloue un tampon RGBA massif alors que l&apos;encodeur la redimensionne en interne. Réduire à <code>targetWidth: 512</code> via <code>dart:ui</code>, libérer <code>image.dispose()</code> dans <code>finally</code> et imposer un arrêt anticipé dès l&apos;Étape 1 du prompt limite les pics RAM et évite les réponses hallucinées sur des photos hors sujet.
        </p>
      </Callout>
      <h3><Bilingual en={<>Complete file: <code>lib/data/datasources/gemma_local_source.dart</code></>} fr={<>Fichier complet : <code>lib/data/datasources/gemma_local_source.dart</code></>} /></h3>
      <p className={"lang-en"}>
        Notice we use the non-deprecated <code>model.openSession(enableVisionModality: true)</code> and always call <code>await session?.close()</code> in <code>finally</code> so native C++ memory is reclaimed after every scan:
      </p>
      <p className={"lang-fr"}>
        Remarquez l&apos;usage de la méthode moderne <code>model.openSession(enableVisionModality: true)</code> accompagnée de <code>await session?.close()</code> dans <code>finally</code> pour libérer systématiquement la mémoire native C++ après chaque scan :
      </p>
      <CodeWindow
        filename={"lib/data/datasources/gemma_local_source.dart"}
        lang={"DART"}
        code={"// lib/data/datasources/gemma_local_source.dart\nimport 'dart:io';\nimport 'dart:typed_data';\nimport 'dart:ui' as ui;\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:gemmea/core/services/gemma_engine_manager.dart';\nimport 'package:gemmea/core/utils/text_sanitizer.dart';\nimport 'package:gemmea/data/datasources/sqlite_helper.dart';\n\nclass GemmaLocalSourceImpl {\n  Future<String> evaluateCropImage(File imageFile, String prompt) async {\n    return GemmaEngineManager.runWithLock(() async {\n      await GemmaEngineManager.resetChatSession();\n      InferenceModelSession? session;\n      try {\n        await GemmaEngineManager.ensureInitialized();\n        final rawBytes = await imageFile.readAsBytes();\n\n        // 1. Downsample to 512px max width to reduce vision encoder memory footprint.\n        final imageBytes = await _optimizeImageBytes(rawBytes);\n\n        // 2. Fetch grounded FAO/IITA context from local SQLite FTS5.\n        final faoContext = await _fetchRagContextFromSqlite(\n          imageFile.path,\n          prompt,\n        );\n\n        // 3. Prefer CPU first for driver stability on budget Mali/PowerVR devices,\n        // falling back to platform default / GPU if needed.\n        InferenceModel model;\n        try {\n          model = await FlutterEdgeAi.getActiveModel(\n            supportImage: true,\n            maxTokens: 4096,\n            preferredBackend: PreferredBackend.cpu,\n          );\n        } catch (_) {\n          model = await FlutterEdgeAi.getActiveModel(\n            supportImage: true,\n            maxTokens: 4096,\n          );\n        }\n\n        // 4. Use modern `openSession` and ALWAYS close it in `finally` to prevent native C++ leaks.\n        session = await model.openSession(enableVisionModality: true);\n\n        final vlmPrompt = '''\nYou are Gemmea, the offline AI agronomist for crop health diagnosis in East Africa.\nExamine the provided image carefully.\n\nABSOLUTE RULE (IMMEDIATE EVALUATION):\nStep 1: Look at the image. If it is NOT a plant leaf or agricultural crop\n(e.g., human face, phone, shoe, furniture, animal, non-plant object):\nImmediately STOP generation and reply ONLY with this exact sentence:\n\"The captured image does not appear to be a plant leaf. Please retake a photo clearly targeting a leaf from your crop.\"\nDO NOT GENERATE ANY HEADINGS AND DO NOT USE THE RAG CONTEXT BELOW.\n\nStep 2: IF AND ONLY IF THE IMAGE IS A PLANT LEAF OR CROP:\nProvide a structured agronomic analysis organized into these 7 sections (no emojis):\n### 1. Primary diagnosis & hypotheses\n### 2. Detailed observed symptoms\n### 3. Causes & vectors (IITA standards)\n### 4. Step-by-step organic remedies & treatment\n### 5. Soil management, nutrients & irrigation\n### 6. Immediate 3-step action plan\n### 7. Official FAO & IITA references\n\nREFERENCE RAG CONTEXT (IGNORE IF NOT A PLANT):\n$faoContext\n\nUser instruction: $prompt\n''';\n\n        await session.addQueryChunk(\n          Message.withImage(\n            text: vlmPrompt,\n            imageBytes: imageBytes,\n            isUser: true,\n          ),\n        );\n\n        final response = await session.getResponse();\n        return TextSanitizer.cleanLatexAndFormatting(response);\n      } finally {\n        await session?.close();\n        await GemmaEngineManager.resetChatSession();\n      }\n    });\n  }\n\n  Future<String> _fetchRagContextFromSqlite(\n    String imagePath,\n    String prompt,\n  ) async {\n    try {\n      final docs = await SQLiteHelper.instance.searchFAOKnowledge(\n        '$imagePath $prompt',\n      );\n      if (docs.isEmpty) {\n        return 'Standard East African FAO/IITA visual crop pathology guidelines.';\n      }\n      return docs.map((d) {\n        return \"- ${d['topic']} (${d['crop_name']}): ${d['content']} \"\n            \"Organic remedy: ${d['organic_remedy']} (Source: ${d['source_citation']})\";\n      }).join('\\n');\n    } catch (_) {\n      return 'Standard East African FAO/IITA visual crop pathology guidelines.';\n    }\n  }\n\n  Future<Uint8List> _optimizeImageBytes(Uint8List inputBytes) async {\n    ui.Image? image;\n    try {\n      final codec = await ui.instantiateImageCodec(\n        inputBytes,\n        targetWidth: 512,\n      );\n      final frameInfo = await codec.getNextFrame();\n      image = frameInfo.image;\n      final byteData = await image.toByteData(format: ui.ImageByteFormat.png);\n      if (byteData != null) {\n        return byteData.buffer.asUint8List();\n      }\n    } catch (_) {\n      // Fallback to original bytes if codec decoding fails.\n    } finally {\n      image?.dispose(); // Release native Skia/Impeller texture immediately.\n    }\n    return inputBytes;\n  }\n}"}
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
        titleEn={"Disk-backed SQLite FTS5 + BM25 local RAG"}
        titleFr={"RAG local sur disque avec SQLite FTS5 et BM25"}
      >
        <p className={"lang-en"}>
          SQLite&apos;s native C <strong>FTS5</strong> engine ranks agronomic manuals on disk using <strong>BM25</strong> with zero neural embedding RAM overhead, backed by a deterministic field-weighted fallback if an OEM SQLite build omits FTS5.
        </p>
        <p className={"lang-fr"}>
          Le moteur C natif <strong>FTS5</strong> de SQLite classe les manuels agronomiques sur disque avec <strong>BM25</strong> sans surcoût RAM d&apos;embeddings neuronaux, avec un repli déterministe pondéré si une ROM Android OEM n&apos;inclut pas FTS5.
        </p>
      </Callout>
      <h3><Bilingual en={<>Complete file: <code>lib/data/datasources/sqlite_helper.dart</code></>} fr={<>Fichier complet : <code>lib/data/datasources/sqlite_helper.dart</code></>} /></h3>
      <CodeWindow
        filename={"lib/data/datasources/sqlite_helper.dart"}
        lang={"DART / SQL"}
        code={"import 'package:path/path.dart';\nimport 'package:sqflite/sqflite.dart';\n\nclass SQLiteHelper {\n  static final SQLiteHelper instance = SQLiteHelper._init();\n  static Database? _database;\n\n  SQLiteHelper._init();\n\n  Future<Database> get database async {\n    if (_database != null) return _database!;\n    final dbPath = await getDatabasesPath();\n    _database = await openDatabase(\n      join(dbPath, 'gemmea.db'),\n      version: 1,\n      onCreate: _createDB,\n    );\n    return _database!;\n  }\n\n  Future<void> _createDB(Database db, int version) async {\n    // 1. Irrigation Calendar table for Autonomous Function Calling\n    await db.execute('''\n      CREATE TABLE IF NOT EXISTS calendar (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        title TEXT NOT NULL,\n        event_date TEXT NOT NULL,\n        description TEXT NOT NULL,\n        is_rainy INTEGER NOT NULL DEFAULT 0\n      )\n    ''');\n\n    await db.insert('calendar', {\n      'title': 'Cassava & Maize Irrigation',\n      'event_date': DateTime.now().toIso8601String().split('T')[0],\n      'description': 'Regular morning root-zone watering cycle.',\n      'is_rainy': 0,\n    });\n\n    await _createFAOTables(db);\n  }\n\n  Future<void> _createFAOTables(Database db) async {\n    // 2. Base table storing official FAO & IITA East African agronomic guidelines\n    await db.execute('''\n      CREATE TABLE IF NOT EXISTS fao_knowledge_base (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        topic TEXT NOT NULL,\n        crop_name TEXT NOT NULL,\n        keywords TEXT NOT NULL,\n        content TEXT NOT NULL,\n        organic_remedy TEXT NOT NULL,\n        estimated_loss_pct REAL NOT NULL,\n        source_citation TEXT NOT NULL\n      )\n    ''');\n\n    // 3. SQLite FTS5 Virtual Table for sub-2ms BM25 full-text ranking\n    try {\n      await db.execute('''\n        CREATE VIRTUAL TABLE IF NOT EXISTS fao_knowledge_fts USING fts5(\n          topic, crop_name, keywords, content, organic_remedy, source_citation,\n          content='fao_knowledge_base', content_rowid='id'\n        )\n      ''');\n\n      // Trigger to keep FTS5 index automatically synchronized on insert\n      await db.execute('''\n        CREATE TRIGGER IF NOT EXISTS fao_ai AFTER INSERT ON fao_knowledge_base BEGIN\n          INSERT INTO fao_knowledge_fts(\n            rowid, topic, crop_name, keywords, content, organic_remedy, source_citation\n          ) VALUES (\n            new.id, new.topic, new.crop_name, new.keywords,\n            new.content, new.organic_remedy, new.source_citation\n          );\n        END;\n      ''');\n    } catch (_) {\n      // Fallback to weighted field scorer if custom OEM SQLite lacks FTS5\n    }\n\n    // 4. Seed verified East African FAO / IITA knowledge records\n    final initialEntries = [\n      {\n        'topic': 'Cassava Mosaic Disease (CMD)',\n        'crop_name': 'Cassava',\n        'keywords': 'cassava manioc mosaic cmd leaf yellowing mottling curl whitefly bemisia',\n        'content': 'Caused by a geminivirus transmitted by the whitefly (Bemisia tabaci). '\n            'Symptoms: chlorotic yellow-green mosaic pattern, leaf distortion, stunting, '\n            'reducing tuber yield by 40% to 70%.',\n        'organic_remedy': '1. Uproot and burn infected plants immediately. '\n            '2. Plant FAO/IITA certified resistant cuttings (TME 419, NAROCASS 1, SAWASA). '\n            '3. Spray aqueous Neem leaf extract (200g/L) or dust wood ash to repel whiteflies.',\n        'estimated_loss_pct': 55.0,\n        'source_citation': 'FAO East Africa Crop Protection Guide (2024), Chap. 4, pp. 28-32',\n      },\n      {\n        'topic': 'Banana Bacterial Wilt (BXW / Kayovu)',\n        'crop_name': 'Banana',\n        'keywords': 'banana matooke bxw kayovu bacterial wilt yellowing male bud ooze',\n        'content': 'Caused by Xanthomonas vasicola. Rapid yellowing and wilting of leaves, '\n            'yellow bacterial ooze when pseudostem is cut, premature ripening and rotting of bunches.',\n        'organic_remedy': '1. Sterilize cutting machetes over fire or with 10% sodium hypochlorite (Jik). '\n            '2. Break off the male bud using a forked wooden stick as soon as the last hand forms. '\n            '3. Uproot and bury infected mats.',\n        'estimated_loss_pct': 80.0,\n        'source_citation': 'FAO/IITA Great Lakes Banana Emergency Bulletin (2024), p. 12',\n      },\n      {\n        'topic': 'Maize Rust & Fall Armyworm (FAW)',\n        'crop_name': 'Maize',\n        'keywords': 'maize corn rust pustules armyworm faw whorl holes spacing neem ash',\n        'content': 'Maize rust (Puccinia sorghi) forms orange-brown pustules on leaves. '\n            'Fall Armyworm (Spodoptera frugiperda) perforates young whorls. Standard spacing: 75cm x 25cm.',\n        'organic_remedy': '1. Pour dry wood ash or fine sand into the maize whorl early morning. '\n            '2. Spray Neem leaf extract (200g/L) or Tithonia diversifolia liquid manure. '\n            '3. Intercrop with beans to fix nitrogen and reduce pest pressure.',\n        'estimated_loss_pct': 45.0,\n        'source_citation': 'FAO/IITA Cereal Protection Manual (2024), Section 2.1, pp. 8-14',\n      },\n    ];\n\n    for (final entry in initialEntries) {\n      await db.insert('fao_knowledge_base', entry);\n    }\n  }\n\n  /// Searches the local FAO/IITA knowledge base using FTS5 BM25 with scored fallback\n  Future<List<Map<String, dynamic>>> searchFAOKnowledge(String query) async {\n    final db = await database;\n    final normalized = _stripAccents(query.toLowerCase())\n        .replaceAll(RegExp(r'[^a-z0-9\\s]'), ' ');\n    final terms = normalized\n        .split(RegExp(r'\\s+'))\n        .where((t) => t.length > 2 && !_stopWords.contains(t))\n        .toList();\n\n    if (terms.isEmpty) {\n      return await db.query('fao_knowledge_base', limit: 3);\n    }\n\n    // Primary Path: Native C FTS5 MATCH ordered by BM25 relevance score\n    try {\n      final ftsQuery = terms.map((t) => '\"$t*\"').join(' OR ');\n      final ftsResults = await db.rawQuery('''\n        SELECT k.* FROM fao_knowledge_base k\n        JOIN fao_knowledge_fts fts ON k.id = fts.rowid\n        WHERE fao_knowledge_fts MATCH ?\n        ORDER BY bm25(fao_knowledge_fts) ASC\n        LIMIT 3\n      ''', [ftsQuery]);\n\n      if (ftsResults.isNotEmpty) return ftsResults;\n    } catch (_) {\n      // Fallback to weighted field scoring if OEM SQLite lacks FTS5 module\n    }\n\n    return await _scoredFallbackSearch(db, terms);\n  }\n\n  Future<List<Map<String, dynamic>>> _scoredFallbackSearch(\n    Database db,\n    List<String> terms,\n  ) async {\n    final allRows = await db.query('fao_knowledge_base');\n    final scoredRows = <Map<String, dynamic>, int>{};\n\n    for (final row in allRows) {\n      int score = 0;\n      final crop = _stripAccents((row['crop_name'] ?? '').toString().toLowerCase());\n      final topic = _stripAccents((row['topic'] ?? '').toString().toLowerCase());\n      final keywords = _stripAccents((row['keywords'] ?? '').toString().toLowerCase());\n      final content = _stripAccents((row['content'] ?? '').toString().toLowerCase());\n\n      for (final term in terms) {\n        if (crop.contains(term)) score += 8;\n        if (topic.contains(term)) score += 6;\n        if (keywords.contains(term)) score += 4;\n        if (content.contains(term)) score += 1;\n      }\n      if (score > 0) scoredRows[row] = score;\n    }\n\n    if (scoredRows.isNotEmpty) {\n      final sorted = scoredRows.entries.toList()\n        ..sort((a, b) => b.value.compareTo(a.value));\n      return sorted.take(3).map((e) => e.key).toList();\n    }\n    return await db.query('fao_knowledge_base', limit: 3);\n  }\n\n  Future<int> updateRainStatus(String date, int isRainy) async {\n    final db = await database;\n    return await db.update(\n      'calendar',\n      {'is_rainy': isRainy},\n      where: 'event_date = ?',\n      whereArgs: [date],\n    );\n  }\n\n  static const Set<String> _stopWords = {\n    'the', 'and', 'for', 'with', 'how', 'what', 'when', 'why', 'can', 'you',\n    'tell', 'about', 'from', 'this', 'that', 'have', 'has', 'are', 'was',\n    'le', 'la', 'les', 'des', 'dans', 'pour', 'avec', 'comment', 'quel',\n  };\n\n  static String _stripAccents(String input) {\n    const map = {\n      '\u00e0': 'a', '\u00e2': 'a', '\u00e4': 'a', '\u00e9': 'e', '\u00e8': 'e', '\u00ea': 'e', '\u00eb': 'e',\n      '\u00ee': 'i', '\u00ef': 'i', '\u00f4': 'o', '\u00f6': 'o', '\u00f9': 'u', '\u00fb': 'u', '\u00fc': 'u', '\u00e7': 'c',\n    };\n    return input.split('').map((c) => map[c] ?? c).join();\n  }\n}"}
      />
    </>
  );
}

function Step7() {
  return (
    <>
      <p className={"lang-en"}>
        In conversational mode, we apply three production invariants verified against <code>flutter_edge_ai ^2.8.0</code>:
      </p>
      <ol className={"lang-en"}>
        <li><strong>Clean session lifecycle:</strong> Always close the active <code>InferenceChat</code> before calling <code>model.openChat(...)</code> so native KV-cache buffers never leak.</li>
        <li><strong>Real on-device Function Calling:</strong> Declare a typed <code>Tool(name: &apos;update_irrigation_schedule&apos;, ...)</code> and drive <code>_chat!.generateChatResponseWithTools(onToolCall: ...)</code> instead of brittle keyword <code>if (text.contains(&apos;rain&apos;))</code> checks (which misfire on sentences like &quot;it did not rain&quot;).</li>
        <li><strong>Accumulated-buffer LaTeX sanitization:</strong> Because tokenizers split formulas like <code>$NaHCO_3$</code> across multiple tokens, sanitize the accumulated <code>StringBuffer</code> rather than individual token fragments.</li>
      </ol>
      <p className={"lang-fr"}>
        En mode conversationnel, nous appliquons trois invariants de production vérifiés sur <code>flutter_edge_ai ^2.8.0</code> :
      </p>
      <ol className={"lang-fr"}>
        <li><strong>Cycle de vie strict des sessions :</strong> Fermez systématiquement le <code>InferenceChat</code> actif avant d&apos;appeler <code>model.openChat(...)</code> afin de ne jamais fuir le cache KV natif.</li>
        <li><strong>Vrai Function Calling embarqué :</strong> Déclarez un <code>Tool(name: &apos;update_irrigation_schedule&apos;, ...)</code> et pilotez la boucle officielle <code>_chat!.generateChatResponseWithTools(onToolCall: ...)</code> au lieu d&apos;un simple <code>contains(&apos;rain&apos;)</code> fragile (qui se déclenche à tort sur « il n&apos;a pas plu »).</li>
        <li><strong>Assainissement LaTeX sur tampon accumulé :</strong> Comme les tokenizers découpent <code>$NaHCO_3$</code> sur plusieurs tokens, appliquez les regex sur le <code>StringBuffer</code> cumulé plutôt que token par token.</li>
      </ol>
      <h3><Bilingual en={<>1. Complete file: <code>lib/data/repositories/chat_repository_impl.dart</code></>} fr={<>1. Fichier complet : <code>lib/data/repositories/chat_repository_impl.dart</code></>} /></h3>
      <CodeWindow
        filename={"lib/data/repositories/chat_repository_impl.dart"}
        lang={"DART"}
        code={"// lib/data/repositories/chat_repository_impl.dart\nimport 'dart:async';\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:gemmea/core/services/gemma_engine_manager.dart';\nimport 'package:gemmea/core/utils/text_sanitizer.dart';\nimport 'package:gemmea/data/datasources/sqlite_helper.dart';\n\nclass ChatRepositoryImpl {\n  final SQLiteHelper dbHelper = SQLiteHelper.instance;\n  InferenceChat? _chat;\n\n  /// Official Gemma 4 E2B INT4 LiteRT-LM artifact (2.59 GB / 2 468 MiB).\n  static const String defaultModelUrl =\n      'https://huggingface.co/litert-community/'\n      'gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it.litertlm';\n\n  /// Real on-device tool declaration passed to `openChat(tools: [...])`.\n  static const Tool _updateIrrigationTool = Tool(\n    name: 'update_irrigation_schedule',\n    description:\n        'Pauses or resumes today\\'s local SQLite irrigation schedule when the '\n        'farmer explicitly reports active rainfall or dry weather.',\n    parameters: {\n      'type': 'object',\n      'properties': {\n        'is_rainy': {\n          'type': 'boolean',\n          'description': 'True to pause irrigation for rain; false to resume for dry weather.',\n        },\n      },\n      'required': ['is_rainy'],\n    },\n  );\n\n  ChatRepositoryImpl() {\n    GemmaEngineManager.setResetChatCallback(_closeActiveChat);\n  }\n\n  Future<void> _closeActiveChat() async {\n    final active = _chat;\n    _chat = null;\n    if (active != null) {\n      await active.close();\n    }\n  }\n\n  Future<bool> checkModelInstalled() async {\n    await GemmaEngineManager.ensureInitialized();\n    return FlutterEdgeAi.hasActiveModel();\n  }\n\n  /// Installs the `.litertlm` model using `flutter_edge_ai`'s built-in resumable\n  /// downloader (`background_downloader`), or pass `localFilePath` for offline sideloading.\n  Future<void> initializeGemma(\n    void Function(int progressPct) onProgress, {\n    String? localFilePath,\n  }) async {\n    return GemmaEngineManager.runWithLock(() async {\n      await GemmaEngineManager.ensureInitialized();\n      if (await FlutterEdgeAi.hasActiveModel()) {\n        onProgress(100);\n        return;\n      }\n\n      final builder = FlutterEdgeAi.installModel(\n        modelType: ModelType.gemma4,\n        fileType: ModelFileType.litertlm,\n      );\n\n      if (localFilePath != null && localFilePath.isNotEmpty) {\n        await builder.fromFile(localFilePath).install();\n        onProgress(100);\n        return;\n      }\n\n      await builder\n          .fromNetwork(defaultModelUrl)\n          .withProgress(onProgress)\n          .install();\n    });\n  }\n\n  /// Streams the cumulative sanitized reply while executing real on-device\n  /// `Tool` calls via `generateChatResponseWithTools`.\n  Stream<String> getGemmaResponseStream(\n    String text, {\n    List<Message>? history,\n    void Function(String notice)? onToolNotice,\n  }) async* {\n    yield* GemmaEngineManager.runStreamWithLock(() async* {\n      await GemmaEngineManager.ensureInitialized();\n\n      // 1. Retrieve top-3 FAO/IITA facts via SQLite FTS5 (skip for simple greetings).\n      var faoContext = '';\n      if (!_isSimpleGreeting(text)) {\n        final faoDocs = await dbHelper.searchFAOKnowledge(text);\n        if (faoDocs.isNotEmpty) {\n          faoContext = faoDocs.map((d) {\n            final content = (d['content'] ?? '').toString();\n            final trimmed = content.length > 400\n                ? '${content.substring(0, 400)}...'\n                : content;\n            return \"- ${d['topic']}: $trimmed Remedy: ${d['organic_remedy']} \"\n                \"(Source: ${d['source_citation']})\";\n          }).join('\\n');\n        }\n      }\n\n      // 2. Cap history to the last 5 messages (max 250 chars each) to bound KV-cache RAM.\n      final recentHistory = _getRecentHistoryWindow(history);\n      final historyBlock = recentHistory.isEmpty\n          ? ''\n          : '\\n\\nRECENT CONVERSATION (LAST 5 TURNS):\\n'\n              '${recentHistory.map((m) => \"- ${m.isUser ? 'Farmer' : 'Gemmea'}: ${m.text}\").join('\\n')}';\n\n      final systemPrompt = '''\nYou are Gemmea, an offline field AI agronomist for East Africa and the Great Lakes region\n(Uganda, DRC/Kivu, Rwanda, Burundi).\n\nProvide concrete, practical instructions grounded in FAO/IITA agronomy manuals.\n- Bimodal Rainy Seasons: Season A (mid-September to early October), Season B (March to early April).\n- Standard spacing: Maize (75cm x 25cm), Beans (40cm x 10cm), Cassava (1m x 1m).\n- If the farmer reports rain or dry weather affecting today's watering, call `update_irrigation_schedule`.\n- Formatting: Clear Markdown (**bold**, numbered steps). No emojis.\n$historyBlock\n${faoContext.isNotEmpty ? '\\n\\nOFFICIAL FAO/IITA REFERENCE DATA:\\n$faoContext' : ''}\n''';\n\n      InferenceModel model;\n      try {\n        model = await FlutterEdgeAi.getActiveModel(\n          supportImage: true,\n          maxTokens: 2048,\n          preferredBackend: PreferredBackend.cpu,\n        );\n      } catch (_) {\n        model = await FlutterEdgeAi.getActiveModel(\n          supportImage: true,\n          maxTokens: 2048,\n          preferredBackend: PreferredBackend.gpu,\n        );\n      }\n\n      // 3. Always close the previous chat before opening a fresh native chat session.\n      await _closeActiveChat();\n      _chat = await model.openChat(\n        modelType: ModelType.gemma4,\n        systemInstruction: systemPrompt,\n        tools: const [_updateIrrigationTool],\n        supportsFunctionCalls: true,\n      );\n\n      await _chat!.addQuery(Message.text(text: text, isUser: true));\n\n      // 4. Drive the reference tool loop and sanitize the accumulated text buffer.\n      final rawBuffer = StringBuffer();\n      await for (final chunk in _chat!.generateChatResponseWithTools(\n        onToolCall: (FunctionCallResponse call) async {\n          if (call.name == 'update_irrigation_schedule') {\n            final isRainy = call.args['is_rainy'] == true;\n            final today = DateTime.now().toIso8601String().split('T')[0];\n            await dbHelper.updateRainStatus(today, isRainy ? 1 : 0);\n            final statusMsg = isRainy\n                ? 'Calendar tool executed: irrigation paused in SQLite for $today.'\n                : 'Calendar tool executed: irrigation resumed in SQLite for $today.';\n            onToolNotice?.call(statusMsg);\n            return {'status': 'updated', 'date': today, 'is_rainy': isRainy};\n          }\n          return {'error': 'Unknown tool: ${call.name}'};\n        },\n      )) {\n        if (chunk is TextResponse) {\n          rawBuffer.write(chunk.token);\n          yield TextSanitizer.cleanLatexAndFormatting(\n            rawBuffer.toString(),\n            preserveWhitespace: true,\n          );\n        }\n      }\n    });\n  }\n\n  Future<void> dispose() => _closeActiveChat();\n\n  bool _isSimpleGreeting(String input) {\n    final clean = input.trim().toLowerCase().replaceAll(RegExp(r'[^\\w\\s]'), '');\n    const greetings = {\n      'hello',\n      'hi',\n      'jambo',\n      'habari',\n      'webale',\n      'salut',\n      'bonjour',\n      'thanks',\n    };\n    return greetings.contains(clean) ||\n        (clean.split(' ').length <= 2 &&\n            greetings.any((g) => clean.startsWith(g)));\n  }\n\n  List<Message> _getRecentHistoryWindow(List<Message>? history) {\n    if (history == null || history.length <= 1) return [];\n    final past = history.sublist(0, history.length - 1);\n    final recent = past.length > 5 ? past.sublist(past.length - 5) : past;\n    return recent.map((m) {\n      final t = m.text.length > 250 ? '${m.text.substring(0, 250)}...' : m.text;\n      return Message.text(text: t, isUser: m.isUser);\n    }).toList();\n  }\n}"}
      />
      <h3><Bilingual en={<>2. Complete file: <code>lib/core/utils/text_sanitizer.dart</code></>} fr={<>2. Fichier complet : <code>lib/core/utils/text_sanitizer.dart</code></>} /></h3>
      <CodeWindow
        filename={"lib/core/utils/text_sanitizer.dart"}
        lang={"DART"}
        code={"// lib/core/utils/text_sanitizer.dart\nclass TextSanitizer {\n  /// Sanitizes accumulated model text (not single token fragments) so multi-token\n  /// LaTeX formulas such as `$NaHCO_3$` or `\\text{H}_2\\text{O}` match reliably.\n  static String cleanLatexAndFormatting(\n    String input, {\n    bool preserveWhitespace = false,\n  }) {\n    if (input.isEmpty) return input;\n    var text = input;\n\n    text = text.replaceAll(\n      RegExp(\n        r'\\$?\\\\?text\\{NaHCO\\}_?\\{?3\\}?\\\\?\\$?|\\$NaHCO_3\\\\?\\$?',\n        caseSensitive: false,\n      ),\n      'Baking soda (NaHCO3)',\n    );\n    text = text.replaceAll(\n      RegExp(\n        r'\\$?\\\\?text\\{H\\}_?\\{?2\\}?\\\\?text\\{O\\}\\\\?\\$?|\\$H_2O\\\\?\\$?',\n        caseSensitive: false,\n      ),\n      'water (H2O)',\n    );\n\n    text = text.replaceAllMapped(\n      RegExp(r'\\\\(?:text|mathrm|mathbf)\\{([^}]+)\\}'),\n      (m) => m.group(1) ?? '',\n    );\n    text = text.replaceAllMapped(\n      RegExp(r'([A-Za-z]+)_\\{?(\\d+)\\}?'),\n      (m) => '${m.group(1)}${m.group(2)}',\n    );\n    text = text.replaceAll(r'$', '');\n    return preserveWhitespace ? text : text.trim();\n  }\n}"}
      />
    </>
  );
}

function Step8() {
  return (
    <>
      <p className={"lang-en"}>
        Gemma 4 E2B (<code>2.59 GB</code>) works well on 4 GB to 8 GB phones, but 2 GB to 3 GB Android Go handsets or low-data deployments require a much smaller text SLM (such as <strong>Gemma 3 270M</strong>). Below is the strictly factual, reproducible distillation and LiteRT-LM export pipeline.
      </p>
      <p className={"lang-fr"}>
        Gemma 4 E2B (<code>2,59 Go</code>) convient aux appareils dotés de 4 Go à 8 Go de RAM, mais les smartphones Android Go (2 Go à 3 Go) ou les déploiements à très faible forfait data nécessitent un SLM texte beaucoup plus compact (comme <strong>Gemma 3 270M</strong>). Voici le pipeline strictement factuel et reproductible de distillation et d&apos;export LiteRT-LM.
      </p>
      <Callout
        variant={"warning"}
        iconName={"warning"}
        titleEn={"Critical rule for logit distillation: matching tokenizers"}
        titleFr={"Règle critique de distillation sur logits : tokenizers identiques"}
      >
        <p className={"lang-en"}>
          Never run KL-divergence logit distillation across different tokenizer families (for example, Gemma 2 with a 256 000 vocab into Gemma 3 with a 262 144 vocab): mismatched token IDs make logit KL-divergence mathematically invalid. Always pair Teacher and Student from the <strong>same family</strong> (such as <code>google/gemma-3-4b-it</code> to <code>google/gemma-3-270m-it</code>).
        </p>
        <p className={"lang-fr"}>
          Ne lancez jamais de distillation KL sur logits entre deux familles de tokenizers différentes (par exemple Gemma 2 en 256 000 tokens vers Gemma 3 en 262 144 tokens) : le décalage des identifiants de tokens rend la divergence KL mathématiquement invalide. Associez toujours un Teacher et un Student de la <strong>même famille</strong> (comme <code>google/gemma-3-4b-it</code> vers <code>google/gemma-3-270m-it</code>).
        </p>
      </Callout>
      <h3><Bilingual en={"1. Install PyTorch, TRL & litert-torch (replacing ai-edge-torch)"} fr={"1. Installer PyTorch, TRL et litert-torch (remplaçant ai-edge-torch)"} /></h3>
      <p className={"lang-en"}>
        Google migrated <code>ai-edge-torch</code> to <strong><code>litert-torch</code></strong>, which exports Hugging Face checkpoints directly into the <code>.litertlm</code> container via <code>litert-torch export_hf</code> (do not use MediaPipe&apos;s legacy <code>.task</code> bundler for <code>.litertlm</code> artifacts):
      </p>
      <p className={"lang-fr"}>
        Google a migré <code>ai-edge-torch</code> vers <strong><code>litert-torch</code></strong>, qui exporte directement les checkpoints Hugging Face au format <code>.litertlm</code> via <code>litert-torch export_hf</code> (n&apos;utilisez pas l&apos;ancien bundler MediaPipe <code>.task</code> pour produire du <code>.litertlm</code>) :
      </p>
      <CodeWindow
        filename={"Colab / Terminal | Install distillation & LiteRT export tools"}
        lang={"BASH"}
        code={"# 1. Install PyTorch, Hugging Face TRL, and LiteRT conversion tooling\npip install -U torch transformers datasets trl accelerate huggingface_hub\nuv tool install litert-torch-nightly\nuv tool install litert-lm\n\n# 2. Authenticate to Hugging Face (accept the Gemma license on huggingface.co first)\nhuggingface-cli login"}
      />
      <h3><Bilingual en={"2. Same-family logit distillation script (Gemma 3 4B to Gemma 3 270M)"} fr={"2. Script de distillation même famille (Gemma 3 4B vers Gemma 3 270M)"} /></h3>
      <CodeWindow
        filename={"scripts/distill_gemmea_slm.py"}
        lang={"PYTHON"}
        code={"import torch\nimport torch.nn.functional as F\nfrom datasets import load_dataset\nfrom transformers import AutoModelForCausalLM, AutoTokenizer\nfrom trl import SFTConfig, SFTTrainer\n\n# Teacher and Student MUST share the exact same Gemma 3 tokenizer (262,144 vocab)\n# so token IDs and logit indices align 1-to-1 during KL-divergence distillation.\nTEACHER_MODEL_ID = \"google/gemma-3-4b-it\"\nSTUDENT_MODEL_ID = \"google/gemma-3-270m-it\"\n\ntokenizer = AutoTokenizer.from_pretrained(STUDENT_MODEL_ID)\nteacher = AutoModelForCausalLM.from_pretrained(\n    TEACHER_MODEL_ID, torch_dtype=torch.bfloat16, device_map=\"auto\"\n).eval()\n\nstudent = AutoModelForCausalLM.from_pretrained(\n    STUDENT_MODEL_ID, torch_dtype=torch.bfloat16, device_map=\"auto\"\n)\n\n\nclass GemmaDistillationTrainer(SFTTrainer):\n    def __init__(self, teacher_model, temperature=2.0, alpha=0.5, *args, **kwargs):\n        super().__init__(*args, **kwargs)\n        self.teacher = teacher_model\n        self.temperature = temperature\n        self.alpha = alpha\n\n    def compute_loss(self, model, inputs, return_outputs=False, **kwargs):\n        student_outputs = model(**inputs)\n        ce_loss = student_outputs.loss\n        student_logits = student_outputs.logits\n\n        with torch.no_grad():\n            teacher_logits = self.teacher(**inputs).logits\n\n        assert student_logits.size(-1) == teacher_logits.size(-1), (\n            \"Teacher and Student vocab sizes must match for logit distillation.\"\n        )\n\n        temp = self.temperature\n        kl_loss = F.kl_div(\n            F.log_softmax(student_logits / temp, dim=-1),\n            F.softmax(teacher_logits / temp, dim=-1),\n            reduction=\"batchmean\",\n        ) * (temp ** 2)\n\n        total_loss = (self.alpha * ce_loss) + ((1.0 - self.alpha) * kl_loss)\n        return (total_loss, student_outputs) if return_outputs else total_loss\n\n\n# Expected JSONL schema: {\"messages\": [{\"role\": \"user\", \"content\": \"...\"}, {\"role\": \"assistant\", \"content\": \"...\"}]}\ndataset = load_dataset(\n    \"json\", data_files=\"fao_iita_east_africa_instruct.jsonl\", split=\"train\"\n)\n\ntrainer = GemmaDistillationTrainer(\n    teacher_model=teacher,\n    model=student,\n    train_dataset=dataset,\n    processing_class=tokenizer,\n    temperature=2.0,\n    alpha=0.4,\n    args=SFTConfig(\n        output_dir=\"./checkpoints/gemmea-student-270m\",\n        per_device_train_batch_size=4,\n        gradient_accumulation_steps=4,\n        learning_rate=2e-4,\n        num_train_epochs=3,\n        bf16=True,\n        logging_steps=25,\n        save_strategy=\"epoch\",\n    ),\n)\n\ntrainer.train()\nstudent.save_pretrained(\"./checkpoints/gemmea-student-270m-merged\")\ntokenizer.save_pretrained(\"./checkpoints/gemmea-student-270m-merged\")"}
      />
      <h3><Bilingual en={"3. Export to .litertlm & measure real metrics on your device"} fr={"3. Exporter en .litertlm et mesurer les vraies métriques sur appareil"} /></h3>
      <p className={"lang-en"}>
        Instead of trusting generic benchmark numbers, always measure three real figures on your target handset after exporting: (1) exact artifact bytes on disk via <code>ls -lh</code>, (2) prefill latency and tokens/s via <code>litert-lm run</code>, and (3) real process footprint via <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code> before and after model load:
      </p>
      <p className={"lang-fr"}>
        Plutôt que de vous fier à des benchmarks théoriques, mesurez toujours trois grandeurs réelles sur votre téléphone cible après export : (1) la taille exacte sur disque via <code>ls -lh</code>, (2) la latence et le débit tokens/s via <code>litert-lm run</code>, et (3) l&apos;empreinte mémoire réelle du processus avec <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code> avant et après chargement :
      </p>
      <CodeWindow
        filename={"Terminal | Export via litert-torch & benchmark with litert-lm"}
        lang={"BASH"}
        code={"# 1. Export the fine-tuned Gemma 3 270M checkpoint to `.litertlm` via litert-torch\nlitert-torch export_hf \\\n  --model=./checkpoints/gemmea-student-270m-merged \\\n  --output_dir=./dist/gemmea-270m-litertlm \\\n  --externalize_embedder\n\n# 2. Inspect exact artifact size on disk\nls -lh ./dist/gemmea-270m-litertlm/*.litertlm\n\n# 3. Smoke-test inference & measure real TTFT / tokens/s on your target machine\nlitert-lm run ./dist/gemmea-270m-litertlm/model.litertlm \\\n  --prompt=\"List organic remedies for Cassava Mosaic Disease in East Africa.\""}
      />
    </>
  );
}

function Step9() {
  return (
    <>
      <h3><Bilingual en={<>1. Complete file: <code>lib/main.dart</code></>} fr={<>1. Fichier complet : <code>lib/main.dart</code></>} /></h3>
      <p className={"lang-en"}>
        Replace <code>lib/main.dart</code> with this self-contained UI. It disposes controllers and native chats cleanly in <code>dispose()</code>, guards every <code>setState</code> with <code>mounted</code>, and surfaces real OS memory diagnostics via <code>flutter_edge_ai_diagnostics</code>:
      </p>
      <p className={"lang-fr"}>
        Remplacez <code>lib/main.dart</code> par cette interface autonome. Elle libère proprement les contrôleurs et le chat natif dans <code>dispose()</code>, protège chaque <code>setState</code> par <code>mounted</code> et affiche la mémoire OS réelle via <code>flutter_edge_ai_diagnostics</code> :
      </p>
      <CodeWindow
        filename={"lib/main.dart"}
        lang={"DART"}
        code={"// lib/main.dart\nimport 'dart:io';\nimport 'package:flutter/material.dart';\nimport 'package:flutter_edge_ai/flutter_edge_ai.dart';\nimport 'package:flutter_edge_ai_diagnostics/flutter_edge_ai_diagnostics.dart';\nimport 'package:image_picker/image_picker.dart';\nimport 'package:gemmea/data/datasources/gemma_local_source.dart';\nimport 'package:gemmea/data/repositories/chat_repository_impl.dart';\n\nvoid main() {\n  WidgetsFlutterBinding.ensureInitialized();\n  runApp(const MaterialApp(\n    debugShowCheckedModeBanner: false,\n    home: MinimalGemmeaScreen(),\n  ));\n}\n\nclass MinimalGemmeaScreen extends StatefulWidget {\n  const MinimalGemmeaScreen({super.key});\n\n  @override\n  State<MinimalGemmeaScreen> createState() => _MinimalGemmeaScreenState();\n}\n\nclass _MinimalGemmeaScreenState extends State<MinimalGemmeaScreen> {\n  final _chatRepo = ChatRepositoryImpl();\n  final _visionSource = GemmaLocalSourceImpl();\n  final _controller = TextEditingController();\n  final List<Message> _history = [];\n\n  bool _isReady = false;\n  int _downloadProgressPct = 0;\n  String? _calendarBanner;\n  String? _memorySummary;\n  String _output =\n      \"Tap 'Initialize / Download Gemma' once (2.59 GB), then switch on Airplane Mode.\";\n  bool _isBusy = false;\n\n  @override\n  void initState() {\n    super.initState();\n    _checkExistingModel();\n    _refreshMemory();\n  }\n\n  @override\n  void dispose() {\n    _controller.dispose();\n    _chatRepo.dispose();\n    super.dispose();\n  }\n\n  Future<void> _refreshMemory() async {\n    if (!FlutterEdgeAiDiagnostics.isSupported) return;\n    try {\n      final snap = await FlutterEdgeAiDiagnostics.memorySnapshot();\n      if (!mounted) return;\n      final availMb = snap.availableBytes != null\n          ? snap.availableBytes! ~/ (1024 * 1024)\n          : null;\n      final procMb = snap.anonymousBytes != null\n          ? snap.anonymousBytes! ~/ (1024 * 1024)\n          : null;\n      setState(() {\n        _memorySummary =\n            'RAM available: ${availMb ?? \"n/a\"} MiB | App footprint: ${procMb ?? \"n/a\"} MiB';\n      });\n    } on MemoryReadException {\n      // OS diagnostics unavailable on this kernel.\n    }\n  }\n\n  Future<void> _checkExistingModel() async {\n    final installed = await _chatRepo.checkModelInstalled();\n    if (installed && mounted) {\n      await _initModel();\n    }\n  }\n\n  Future<void> _initModel() async {\n    setState(() => _isBusy = true);\n    try {\n      await _chatRepo.initializeGemma((pct) {\n        if (mounted) setState(() => _downloadProgressPct = pct);\n      });\n      if (!mounted) return;\n      setState(() {\n        _isReady = true;\n        _output =\n            'Gemma LiteRT-LM Ready (100% Offline). Ask a question or scan a crop leaf.';\n      });\n      await _refreshMemory();\n    } catch (e) {\n      if (!mounted) return;\n      setState(() => _output = 'Setup error: $e');\n    } finally {\n      if (mounted) setState(() => _isBusy = false);\n    }\n  }\n\n  Future<void> _sendChat() async {\n    final query = _controller.text.trim();\n    if (query.isEmpty || _isBusy) return;\n    _controller.clear();\n    _history.add(Message.text(text: query, isUser: true));\n\n    setState(() {\n      _isBusy = true;\n      _calendarBanner = null;\n      _output = '';\n    });\n    try {\n      await for (final sanitizedReply in _chatRepo.getGemmaResponseStream(\n        query,\n        history: _history,\n        onToolNotice: (notice) {\n          if (mounted) setState(() => _calendarBanner = notice);\n        },\n      )) {\n        if (!mounted) return;\n        setState(() => _output = sanitizedReply);\n      }\n      _history.add(Message.text(text: _output, isUser: false));\n      await _refreshMemory();\n    } catch (e) {\n      if (!mounted) return;\n      setState(() => _output = 'Error: $e');\n    } finally {\n      if (mounted) setState(() => _isBusy = false);\n    }\n  }\n\n  Future<void> _scanLeaf(ImageSource source) async {\n    final picked = await ImagePicker().pickImage(source: source);\n    if (picked == null || !mounted) return;\n    setState(() {\n      _isBusy = true;\n      _calendarBanner = null;\n      _output = 'Analyzing leaf image (512px) + SQLite FTS5 RAG...';\n    });\n    try {\n      final result = await _visionSource.evaluateCropImage(\n        File(picked.path),\n        'Diagnose this leaf and provide FAO/IITA organic remedies.',\n      );\n      if (!mounted) return;\n      setState(() => _output = result);\n      await _refreshMemory();\n    } catch (e) {\n      if (!mounted) return;\n      setState(() => _output = 'Vision error: $e');\n    } finally {\n      if (mounted) setState(() => _isBusy = false);\n    }\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(\n        title: const Text('Gemmea Offline AI Codelab'),\n        actions: [\n          if (_isReady) ...[\n            IconButton(\n              icon: const Icon(Icons.photo_library_outlined),\n              tooltip: 'Pick leaf from gallery',\n              onPressed: _isBusy ? null : () => _scanLeaf(ImageSource.gallery),\n            ),\n            IconButton(\n              icon: const Icon(Icons.camera_alt_outlined),\n              tooltip: 'Scan crop leaf with camera',\n              onPressed: _isBusy ? null : () => _scanLeaf(ImageSource.camera),\n            ),\n          ],\n        ],\n      ),\n      body: Padding(\n        padding: const EdgeInsets.all(16),\n        child: Column(\n          crossAxisAlignment: CrossAxisAlignment.stretch,\n          children: [\n            if (_memorySummary != null)\n              Padding(\n                padding: const EdgeInsets.only(bottom: 10),\n                child: Text(\n                  _memorySummary!,\n                  style: const TextStyle(fontSize: 12, color: Colors.blueGrey),\n                ),\n              ),\n            if (!_isReady) ...[\n              LinearProgressIndicator(\n                value: _downloadProgressPct > 0\n                    ? _downloadProgressPct / 100.0\n                    : null,\n              ),\n              const SizedBox(height: 12),\n              ElevatedButton(\n                onPressed: _isBusy ? null : _initModel,\n                child: Text(\n                  _downloadProgressPct > 0\n                      ? 'Downloading $_downloadProgressPct%...'\n                      : 'Initialize / Download Gemma (.litertlm)',\n                ),\n              ),\n              const Divider(height: 32),\n            ],\n            if (_calendarBanner != null)\n              Container(\n                margin: const EdgeInsets.only(bottom: 12),\n                padding: const EdgeInsets.all(12),\n                decoration: BoxDecoration(\n                  color: const Color(0xFFE0F2FE),\n                  border: Border.all(color: const Color(0xFF0284C7)),\n                  borderRadius: BorderRadius.circular(8),\n                ),\n                child: Text(\n                  _calendarBanner!,\n                  style: const TextStyle(\n                    fontWeight: FontWeight.w600,\n                    color: Color(0xFF0369A1),\n                  ),\n                ),\n              ),\n            Expanded(\n              child: SingleChildScrollView(\n                child: SelectableText(\n                  _output,\n                  style: const TextStyle(fontSize: 15, height: 1.5),\n                ),\n              ),\n            ),\n            if (_isReady)\n              Row(\n                children: [\n                  Expanded(\n                    child: TextField(\n                      controller: _controller,\n                      onSubmitted: (_) => _sendChat(),\n                      decoration: const InputDecoration(\n                        hintText:\n                            'Ask about cassava mosaic, maize spacing, or rain...',\n                      ),\n                    ),\n                  ),\n                  IconButton(\n                    icon: const Icon(Icons.send),\n                    onPressed: _isBusy ? null : _sendChat,\n                  ),\n                ],\n              ),\n          ],\n        ),\n      ),\n    );\n  }\n}"}
      />
      <h3><Bilingual en={"2. End-to-end verification checklist"} fr={"2. Checklist de vérification finale"} /></h3>
      <CodeWindow
        filename={"Terminal | Verify & run in release mode"}
        lang={"BASH"}
        code={"# Verify the 6-file codelab project compiles with zero errors:\nflutter pub get\ndart analyze\nflutter run --release\n\n# Or explore the public Gemmea reference repository:\ngit clone https://github.com/glosings0n/gemmea.git\ncd gemmea\nflutter pub get\nflutter test"}
      />
      <h3><Bilingual en={"3. Key engineering takeaways"} fr={"3. Points clés à retenir"} /></h3>
      <ol className={"lang-en"}>
        <li><strong>Size hardware honestly:</strong> <code>gemma-4-E2B-it.litertlm</code> is 2.59 GB on disk and requires Android <code>minSdk 30</code> (<code>arm64-v8a</code>); use <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code> to measure real RAM impact on target phones.</li>
        <li><strong>Close every native handle:</strong> Use <code>openSession()</code> / <code>openChat()</code> instead of deprecated <code>createSession()</code> / <code>createChat()</code> and always call <code>close()</code> in <code>finally</code> / <code>dispose()</code>.</li>
        <li><strong>Use real on-device Tool Calling:</strong> Drive <code>generateChatResponseWithTools</code> with explicit <code>Tool</code> schemas instead of fragile keyword checks.</li>
        <li><strong>Keep local RAG lightweight:</strong> Disk-backed SQLite FTS5 + BM25 grounds domain answers without loading a second neural embedding model into tight mobile RAM.</li>
        <li><strong>Use same-family tokenizers + <code>litert-torch</code>:</strong> Pair Gemma 3 Teacher and Student models for valid KL distillation and export with <code>litert-torch export_hf</code>.</li>
      </ol>
      <ol className={"lang-fr"}>
        <li><strong>Dimensionner le matériel honnêtement :</strong> <code>gemma-4-E2B-it.litertlm</code> pèse 2,59 Go sur disque et exige Android <code>minSdk 30</code> (<code>arm64-v8a</code>) ; mesurez l&apos;empreinte RAM réelle avec <code>FlutterEdgeAiDiagnostics.memorySnapshot()</code>.</li>
        <li><strong>Fermer chaque session native :</strong> Utilisez <code>openSession()</code> / <code>openChat()</code> au lieu des méthodes dépréciées <code>createSession()</code> / <code>createChat()</code> et appelez toujours <code>close()</code> dans <code>finally</code> / <code>dispose()</code>.</li>
        <li><strong>Utiliser le vrai Function Calling local :</strong> Pilotez <code>generateChatResponseWithTools</code> avec des schémas <code>Tool</code> explicites plutôt que des conditions sur mots-clés.</li>
        <li><strong>Garder un RAG local léger :</strong> SQLite FTS5 + BM25 sur disque ancre les réponses métier sans charger un second modèle neuronal en RAM.</li>
        <li><strong>Aligner les tokenizers et utiliser <code>litert-torch</code> :</strong> Associez Teacher et Student de la même famille Gemma 3 pour une distillation KL valide et exportez avec <code>litert-torch export_hf</code>.</li>
      </ol>
      <h3><Bilingual en={"4. Official documentation & migration"} fr={"4. Ressources officielles et migration"} /></h3>
      <ul className={"lang-en"}>
        <li><strong>Gemmea public reference repo:</strong> <a href={"https://github.com/glosings0n/gemmea"} target={"_blank"} rel={"noopener noreferrer"}>github.com/glosings0n/gemmea</a></li>
        <li><strong>Flutter Edge AI on pub.dev:</strong> <a href={"https://pub.dev/packages/flutter_edge_ai"} target={"_blank"} rel={"noopener noreferrer"}>pub.dev/packages/flutter_edge_ai</a></li>
        <li><strong>Flutter Edge AI documentation:</strong> <a href={"https://flutteredge.ai"} target={"_blank"} rel={"noopener noreferrer"}>flutteredge.ai</a></li>
        <li><strong>Google LiteRT documentation:</strong> <a href={"https://ai.google.dev/edge/litert"} target={"_blank"} rel={"noopener noreferrer"}>ai.google.dev/edge/litert</a></li>
        <li><strong>SQLite FTS5 &amp; BM25 specification:</strong> <a href={"https://www.sqlite.org/fts5.html"} target={"_blank"} rel={"noopener noreferrer"}>sqlite.org/fts5.html</a></li>
      </ul>
      <ul className={"lang-fr"}>
        <li><strong>Dépôt public Gemmea :</strong> <a href={"https://github.com/glosings0n/gemmea"} target={"_blank"} rel={"noopener noreferrer"}>github.com/glosings0n/gemmea</a></li>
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
  slug: "flutter-gemma-droidcon-ug-2026",
  navItems: [
    { index: 0, titleEn: "Overview & prerequisites", titleFr: "Vue d'ensemble et prérequis", time: "4m" },
    { index: 1, titleEn: "Architecture & setup", titleFr: "Architecture et configuration", time: "5m" },
    { index: 2, titleEn: "Sizing & resumable install", titleFr: "Dimensionnement et installation", time: "6m" },
    { index: 3, titleEn: "FFI mutex & CPU vs. GPU", titleFr: "Mutex FFI et CPU vs GPU", time: "7m" },
    { index: 4, titleEn: "512px Vision VLM & cleanup", titleFr: "Vision VLM 512px et nettoyage", time: "6m" },
    { index: 5, titleEn: "SQLite FTS5 + BM25 RAG", titleFr: "RAG local SQLite FTS5 + BM25", time: "6m" },
    { index: 6, titleEn: "Streaming & real Tool Calling", titleFr: "Streaming et vrai Tool Calling", time: "6m" },
    { index: 7, titleEn: "Distillation & litert-torch", titleFr: "Distillation et litert-torch", time: "6m" },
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
      duration: 6,
      stepMetaEn: "Step 3 of 9 | Memory & asset delivery",
      stepMetaFr: "Étape 3 sur 9 | Mémoire et livraison du modèle",
      titleEn: "Real model sizing (2.59 GB) & resumable LiteRT-LM install",
      titleFr: "Dimensionnement réel (2,59 Go) et installation LiteRT-LM avec reprise",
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
      stepMetaEn: "Step 4 of 9 | Native concurrency & hardware",
      stepMetaFr: "Étape 4 sur 9 | Concurrence native et matériel",
      titleEn: "Preventing FFI deadlocks & hardware inference: CPU vs. GPU",
      titleFr: "Prévenir les deadlocks FFI et choisir entre CPU et GPU",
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
      titleEn: "512px image optimization, openSession() & Early-Exit guardrails",
      titleFr: "Optimisation image 512px, openSession() et garde-fous Early-Exit",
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
      titleEn: "Disk-backed local RAG with SQLite FTS5 & BM25",
      titleFr: "RAG local sur disque avec SQLite FTS5 et BM25",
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
      titleEn: "Token streaming, real Tool Calling & accumulated-buffer sanitization",
      titleFr: "Streaming de tokens, vrai Tool Calling et assainissement sur tampon",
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
      stepMetaEn: "Step 8 of 9 | Distillation & export",
      stepMetaFr: "Étape 8 sur 9 | Distillation et export LiteRT-LM",
      titleEn: "Same-family Gemma 3 distillation & litert-torch export pipeline",
      titleFr: "Pipeline de distillation Gemma 3 et export litert-torch",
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
      finalCtaEn: "Explore full repo on GitHub",
      finalCtaFr: "Explorer le dépôt complet sur GitHub",
      render: Step9,
    },
  ],
};
