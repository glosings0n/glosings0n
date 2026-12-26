import { FlutterFireCampWordmark, MusanTekWordmark } from "@repo/ui";
import { Callout } from "@/codelab/components/Callout";
import { CodeWindow } from "@/codelab/components/CodeWindow";
import type { CodelabDefinition } from "./types";

function Step1() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. Context & The &quot;Why&quot;: Transforming Isolated Tools into an Automated Workspace Operating System</h3>        <p>
                            Almost everyone in the digital economy owns a Google or Gmail account, yet very few individuals or organizations ever experience the true, interconnected depth of Google Workspace. Most professionals treat Gmail, Google Sheets, Google Docs, Google Forms, and Google Drive as isolated web applications, manually copying and pasting customer data between browser tabs, retyping attendance lists, or paying for fragile third-party automation tools that break when data formats change.
                        </p>        <p>
                            To bridge this gap and empower developer communities with actionable digital sovereignty, <strong>Georges Byona</strong> (<span className={"font-mono"}>@glosings0n</span>) developed and delivered a comprehensive 5-day intensive masterclass across multiple leading tech hubs, including <strong>GDG Afrique Francophone</strong>, the <strong>GDG Community of Pointe-Noire (Congo-Brazzaville)</strong>, and <strong>GDG on Campus CUEA (Catholic University of Eastern Africa, Nairobi, Kenya)</strong>.
                        </p>        <p>
                            Here is the complete 5-day curriculum structure delivered throughout these community programs:
                        </p>        <ul>
          <li><strong>Day I: Introduction & Google Workspace Fundamentals:</strong> Mastering Gmail communication rules, Calendar scheduling, Google Meet collaboration, and Google Contacts directory hygiene.</li>          <li><strong>Day II: Collaboration and Personal Organization:</strong> Real-time co-authoring in Google Docs, structured task capture in Keep Notes, and multimedia organization in Google Photos.</li>          <li><strong>Day III: Information Gathering and Data Processing:</strong> Designing responsive Google Forms, capturing structured responses, and building analytical formulas, pivot tables, and filters in Google Sheets.</li>          <li><strong>Day IV: Smart Storage and Impactful Presentations:</strong> Cloud storage governance in Google Drive, vector visual storytelling with Google Slides, internal knowledge portals with Google Sites, Drawings, and Video.</li>          <li><strong>Day V: Introduction to Automation with Google Apps Script:</strong> Interconnecting all Workspace applications with serverless JavaScript to eliminate repetitive operational chores.</li>          <li><strong>Bonus Track: The GDE (Google Developer Expert) Program & AI within Google Workspace:</strong> Exploring professional ecosystem pathways and integrating Gemini AI assistance across Google Workspace tools.</li>
        </ul>        <p><strong>This hands-on codelab represents the complete interactive engineering curriculum for Day V.</strong> You will write serverless, event-driven JavaScript directly inside the Google Cloud infrastructure, turning Google Workspace into an automated corporate operating system without hosting or managing external servers.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Contexte & Pourquoi : Transformer des outils isolés en un système opérationnel automatisé</h3>        <p>
                            Presque tout le monde dans l&apos;économie numérique dispose d&apos;un compte Google ou d&apos;une adresse Gmail, mais rares sont les utilisateurs ou les organisations qui tirent réellement parti de toute la puissance interconnectée de Google Workspace. La grande majorité des professionnels utilise Gmail, Google Sheets, Google Docs, Google Forms et Google Drive comme de simples applications web isolées, copiant-collant manuellement des coordonnées d&apos;étudiants entre plusieurs onglets de navigateur, recalculant des listes d&apos;émargement à la main, ou souscrivant à des services tiers d&apos;automatisation fragiles et coûteux.
                        </p>        <p>
                            Pour combler ce fossé et doter les communautés de développeurs d&apos;une véritable souveraineté numérique et opérationnelle, <strong>Georges Byona</strong> (<span className={"font-mono"}>@glosings0n</span>) a conçu et dispensé un cycle intensif de formation de 5 jours auprès de plusieurs communautés technologiques d&apos;envergure, notamment au sein de <strong>GDG Afrique Francophone</strong>, de la communauté <strong>GDG Pointe-Noire (Congo-Brazzaville)</strong>, et du <strong>GDG on Campus CUEA (Catholic University of Eastern Africa à Nairobi, Kenya)</strong>.
                        </p>        <p>
                            Voici le programme pédagogique complet en 5 jours dispensé lors de ces formations communautaires :
                        </p>        <ul>
          <li><strong>Day I : Introduction & Fondamentaux de Google Workspace :</strong> Maîtrise des flux de communication Gmail, gestion d&apos;agenda avec Google Calendar, collaboration vidéo Meet et gestion du carnet d&apos;adresses Google Contacts.</li>          <li><strong>Day II : Collaboration & Organisation Personnelle :</strong> Co-édition en temps réel dans Google Docs, prise de notes structurées dans Google Keep et organisation multimédia avec Google Photos.</li>          <li><strong>Day III : Collecte d&apos;Informations & Traitement de Données :</strong> Conception de formulaires dynamiques avec Google Forms, recueil structuré et calculs analytiques, tableaux croisés et filtres avancés dans Google Sheets.</li>          <li><strong>Day IV : Stockage Intelligent & Présentations Impactantes :</strong> Gouvernance et partage documentaire dans Google Drive, présentations vectorielles avec Google Slides, portails web d&apos;équipe avec Google Sites, Drawings et Vidéos.</li>          <li><strong>Day V : Introduction à l&apos;Automatisation avec Google Apps Script :</strong> Interconnexion programmatique de toutes les applications de la suite via du JavaScript serverless natif pour supprimer les tâches répétitives.</li>          <li><strong>Parcours Bonus : Le programme GDE (Google Developer Expert) & l&apos;IA dans Google Workspace :</strong> Présentation des opportunités de l&apos;écosystème d&apos;expertise Google et intégration des fonctionnalités d&apos;IA Gemini à travers les ateliers pratiques.</li>
        </ul>        <p><strong>Ce codelab interactif constitue l&apos;intégralité du contenu pratique du Jour V.</strong> Vous allez concevoir du code JavaScript serverless exécuté directement sur l&apos;infrastructure Google, transformant Google Workspace en un véritable système d&apos;exploitation d&apos;entreprise sans avoir à louer ou administrer le moindre serveur externe.
                        </p>
      </div>
      <Callout variant={"info"} iconName={"info"} titleEn={"The power of built-in cloud infrastructure"} titleFr={"La puissance d'une infrastructure Cloud native"}>
        <div className={"lang-en"}>          <p>
                                    Google Apps Script runs on modern Google V8 JavaScript runtime engines. It provides zero-configuration access to your Gmail, Drive, Sheets, Docs, Slides, Forms, and Calendar data via secure, built-in global objects (<code>SpreadsheetApp</code>, <code>GmailApp</code>, <code>DriveApp</code>, etc.) governed by OAuth2 scopes.
                                </p>
        </div>
        <div className={"lang-fr"}>          <p>
                                    Google Apps Script s&apos;exécute sur le moteur JavaScript moderne Google V8. Il offre un accès sans aucune configuration complexe à vos données Gmail, Drive, Sheets, Docs, Slides, Forms et Calendar via des classes globales intégrées (<code>SpreadsheetApp</code>, <code>GmailApp</code>, <code>DriveApp</code>, etc.) sécurisées par des jetons OAuth2.
                                </p>
        </div>
      </Callout>
      <div className={"lang-en"}>
        <h3>2. Learning Goals & What You Will Build</h3>        <p>
                            Over the course of this 60-minute engineering workshop, you will build 8 interconnected, production-grade automation workflows:
                        </p>        <ul>
          <li><strong>Practice 1 (Forms & Gmail):</strong> Trigger an instant, personalized, responsive HTML confirmation receipt whenever a student completes a workshop registration or evaluation form.</li>          <li><strong>Practice 2 (Google Contacts & People):</strong> Programmatically ingest and update new student profiles into a designated Google Contacts label group (<code>GDG Workspace Training 2026</code>) with contact deduplication.</li>          <li><strong>Practice 3 (Sheets & Gmail):</strong> Perform an automated attendance audit across 5 training days, calculate percentage metrics, flag at-risk students, and dispatch an analytical HTML digest to course instructors.</li>          <li><strong>Practice 4 (Slides, Drive & Gmail):</strong> Build an automated vector certificate factory using a Google Slides template, replace dynamic tokens (<code>{"{"}{"{"}NAME{"}"}{"}"}</code>, <code>{"{"}{"{"}TRACK{"}"}{"}"}</code>, <code>{"{"}{"{"}DATE{"}"}{"}"}</code>, <code>{"{"}{"{"}CERT_ID{"}"}{"}"}</code>), export to PDF, save to Drive, and email students their verified diploma.</li>          <li><strong>Practice 5 (Calendar & Meet):</strong> Automatically schedule 1-on-1 office hours for students requiring exam remediation, sending Calendar invites with auto-generated Google Meet video conference links.</li>          <li><strong>Practice 6 (Docs & Drive):</strong> Programmatically compile an executive Workshop Retrospective & Evaluation Google Doc with custom table styling, export a PDF copy, and configure granular Drive sharing permissions.</li>          <li><strong>Practice 7 (Web App Dashboard):</strong> Build and deploy a real-time web portal powered by <code>HtmlService</code>, allowing participants and instructors to search attendance and certificate status without accessing the raw spreadsheet.</li>          <li><strong>Practice 8 (Time Triggers & Webhooks):</strong> Configure scheduled daily chronometers and push real-time summaries to external community webhooks (Slack / Discord) and Google Sites portals.</li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Objectifs Pédagogiques & Ce que vous allez construire</h3>        <p>
                            Au cours de ce workshop d&apos;ingénierie de 60 minutes, vous allez implémenter 8 flux d&apos;automatisation interconnectés de niveau production :
                        </p>        <ul>
          <li><strong>Pratique 1 (Forms & Gmail) :</strong> Déclencher l&apos;envoi instantané d&apos;un accusé de réception HTML personnalisé dès qu&apos;un étudiant valide un formulaire d&apos;inscription ou d&apos;évaluation.</li>          <li><strong>Pratique 2 (Google Contacts & Répertoire) :</strong> Ingestion et synchronisation automatique des nouveaux inscrits dans un groupe de contacts dédié (<code>GDG Workspace Training 2026</code>) avec déduplication.</li>          <li><strong>Pratique 3 (Sheets & Gmail) :</strong> Audit d&apos;assiduité automatisé sur les 5 jours de formation, calcul des taux de présence, détection des étudiants en difficulté et envoi d&apos;un rapport de synthèse HTML aux formateurs.</li>          <li><strong>Pratique 4 (Slides, Drive & Gmail) :</strong> Usine d&apos;e-certificats vectoriels basée sur un modèle Google Slides avec substitution de balises (<code>{"{"}{"{"}NAME{"}"}{"}"}</code>, <code>{"{"}{"{"}TRACK{"}"}{"}"}</code>, <code>{"{"}{"{"}DATE{"}"}{"}"}</code>, <code>{"{"}{"{"}CERT_ID{"}"}{"}"}</code>), conversion PDF, archivage Drive et expédition par email.</li>          <li><strong>Pratique 5 (Calendar & Meet) :</strong> Planification automatique de sessions de mentorat individuel pour les étudiants nécessitant un rattrapage, avec invitations Calendar et liens Google Meet générés à la volée.</li>          <li><strong>Pratique 6 (Docs & Drive) :</strong> Génération programmatique d&apos;un rapport officiel d&apos;évaluation dans Google Docs avec mise en page avancée, export PDF et gestion fine des autorisations Drive.</li>          <li><strong>Pratique 7 (Web App Dashboard) :</strong> Déploiement d&apos;un tableau de bord interactif autonome via <code>HtmlService</code> pour consulter les statistiques et certificats en temps réel sans exposer le Google Sheet source.</li>          <li><strong>Pratique 8 (Triggers Horaires & Webhooks) :</strong> Configuration de déclencheurs temporels nocturnes automatiques et synchronisation avec des webhooks externes (Slack / Discord) ou Google Sites.</li>
        </ul>
      </div>
      <div className={"lang-en"}>
        <h3>3. Prerequisites & System Requirements</h3>        <ul>
          <li><strong>Google Account:</strong> A standard personal account (<code>@gmail.com</code>) or a Google Workspace domain account.</li>          <li><strong>Web Browser:</strong> Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari with JavaScript enabled.</li>          <li><strong>Access to Apps Script:</strong> Open <a href={"https://script.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>script.google.com</a>.</li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Prérequis & Configuration Système</h3>        <ul>
          <li><strong>Compte Google :</strong> Un compte personnel (<code>@gmail.com</code>) ou un compte professionnel d&apos;établissement Google Workspace.</li>          <li><strong>Navigateur Web :</strong> Google Chrome, Mozilla Firefox, Microsoft Edge ou Safari.</li>          <li><strong>Accès Apps Script :</strong> Rendez-vous sur <a href={"https://script.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>script.google.com</a>.</li>
        </ul>
      </div>
      <div className={"lang-en"}>
        <h3>4. Step-by-Step Algorithm: How the 1-Click Sandbox Works</h3>        <p>
                            To prevent spending 30 minutes clicking through menus, let&apos;s understand each component of the automated provisioning pipeline before looking at the complete script.
                        </p>        <h4>Step 1.1: Idempotent Folder Creation in Google Drive</h4>        <p>
                            The script queries existing folders by name via <code>DriveApp.getFoldersByName()</code>. If found, it uses the existing folder; otherwise, it creates <code>GDG_Workspace_Workshop_2026</code>. This guarantees idempotency (running the script multiple times won&apos;t flood your Drive with duplicate folders).
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>4. Algorithme Étape par Étape : Fonctionnement du Provisionnement Sandbox</h3>        <p>
                            Pour éviter de passer une demi-heure à créer manuellement des fichiers, comprenons chaque brique de l&apos;algorithme d&apos;initialisation avant d&apos;exécuter le script complet.
                        </p>        <h4>Étape 1.1 : Création Idempotente du Dossier dans Google Drive</h4>        <p>
                            Le script interroge les dossiers existants avec <code>DriveApp.getFoldersByName()</code>. S&apos;il existe déjà, il le réutilise ; sinon, il crée <code>GDG_Workspace_Workshop_2026</code>. Cela garantit l&apos;idempotence (exécuter le script plusieurs fois ne créera pas de doublons).
                        </p>
      </div>
      <CodeWindow
        filename={"Step1_1_Folder.gs"}
        lang={"JAVASCRIPT"}
        code={"// 1. Locate or create a dedicated workshop folder in Google Drive\nconst folderName = 'GDG_Workspace_Workshop_2026';\nconst existingFolders = DriveApp.getFoldersByName(folderName);\nlet workshopFolder;\n\nif (existingFolders.hasNext()) {\n  workshopFolder = existingFolders.next();\n  console.log('Using existing workshop folder ID: ' + workshopFolder.getId());\n} else {\n  workshopFolder = DriveApp.createFolder(folderName);\n  console.log('Created new workshop folder ID: ' + workshopFolder.getId());\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 1.2: Creating the Master Spreadsheet & Defining Header Contracts</h4>        <p>
                            We instantiate a new spreadsheet using <code>SpreadsheetApp.create()</code>, immediately move the file reference into our dedicated Drive folder, and write the 13 required column headers in a single call. We freeze the first row so column headers stay visible when scrolling, and style the headers with our solid theme color (<code>#02569B</code>).
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 1.2 : Création de la Feuille de Calcul et Définition des Contrats de Colonnes</h4>        <p>
                            Nous instancions un nouveau tableur avec <code>SpreadsheetApp.create()</code>, déplaçons la référence dans le dossier Drive dédié et inscrivons les 13 colonnes requises en un seul appel. La première ligne est figée avec <code>setFrozenRows(1)</code> et stylisée avec notre couleur unie de marque (<code>#02569B</code>).
                        </p>
      </div>
      <CodeWindow
        filename={"Step1_2_Spreadsheet.gs"}
        lang={"JAVASCRIPT"}
        code={"// 2. Create the master Google Sheet and move it into the workshop folder\nconst spreadsheetName = 'Students_Attendance_2026';\nconst newSpreadsheet = SpreadsheetApp.create(spreadsheetName);\nconst sheetFile = DriveApp.getFileById(newSpreadsheet.getId());\n\n// Organize within folder\nsheetFile.moveTo(workshopFolder);\n\nconst sheet = newSpreadsheet.getActiveSheet();\nsheet.setName('Attendance_Master');\n\n// Define column contracts\nconst headers = [[\n  'Student ID', 'Full Name', 'Email', 'Track',\n  'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5',\n  'Attendance Rate', 'Exam Score', 'Certificate Status', 'Certificate URL'\n]];\n\nsheet.getRange(1, 1, 1, headers[0].length).setValues(headers);\n\n// Apply solid branding styles (No gradients, no glows)\nconst headerRange = sheet.getRange(1, 1, 1, headers[0].length);\nheaderRange.setBackground('#02569B');\nheaderRange.setFontColor('#FFFFFF');\nheaderRange.setFontWeight('bold');\nheaderRange.setHorizontalAlignment('center');\nsheet.setFrozenRows(1);"}
      />
      <div className={"lang-en"}>
        <h4>Step 1.3: Atomic Batch Ingestion of Sample Cohort Data</h4>        <p>
                            Instead of calling <code>setValue()</code> in a loop, we prepare a 2D array of 8 student records and write the entire block with <code>sheet.getRange(2, 1, 8, 13).setValues(sampleStudents)</code>. This minimizes round-trip latency to the Google Cloud backend.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 1.3 : Ingestion par Lot Atomique des Profils de la Cohorte</h4>        <p>
                            Plutôt que d&apos;appeler <code>setValue()</code> dans une boucle lente, nous préparons une matrice 2D de 8 étudiants et écrivons l&apos;intégralité du bloc via <code>setValues(sampleStudents)</code> en un seul voyage réseau vers les serveurs Google.
                        </p>
      </div>
      <CodeWindow
        filename={"Step1_3_SampleData.gs"}
        lang={"JAVASCRIPT"}
        code={"// 3. Batch insert 8 realistic student records with varied attendance\nconst sampleStudents = [\n  ['STU-001', 'Amina Mwangi', 'amina.mwangi@example.com', 'Cloud & Workspace', 'P', 'P', 'P', 'P', 'P', '', 94, 'PENDING', ''],\n  ['STU-002', 'Jean-Luc Bakala', 'jeanluc.bakala@example.com', 'Cloud & Workspace', 'P', 'P', 'P', 'P', 'P', '', 88, 'PENDING', ''],\n  ['STU-003', 'Koffi Mensah', 'koffi.mensah@example.com', 'Automation & AI', 'P', 'P', 'A', 'P', 'P', '', 82, 'PENDING', ''],\n  ['STU-004', 'Sarah Ochieng', 'sarah.ochieng@example.com', 'Automation & AI', 'P', 'A', 'P', 'P', 'A', '', 65, 'PENDING', ''],\n  ['STU-005', 'Christian Mabiala', 'christian.mabiala@example.com', 'Cloud & Workspace', 'P', 'P', 'P', 'P', 'P', '', 96, 'PENDING', ''],\n  ['STU-006', 'Fatou Diallo', 'fatou.diallo@example.com', 'Cloud & Workspace', 'A', 'A', 'P', 'P', 'P', '', 60, 'PENDING', ''],\n  ['STU-007', 'David Mutua', 'david.mutua@example.com', 'Automation & AI', 'P', 'P', 'P', 'P', 'P', '', 91, 'PENDING', ''],\n  ['STU-008', 'Grace Ndege', 'grace.ndege@example.com', 'Automation & AI', 'P', 'P', 'P', 'A', 'P', '', 85, 'PENDING', '']\n];\n\nsheet.getRange(2, 1, sampleStudents.length, headers[0].length).setValues(sampleStudents);\nsheet.autoResizeColumns(1, headers[0].length);"}
      />
      <div className={"lang-en"}>
        <h4>Step 1.4: Vector Slide Template Creation with Replacement Tokens</h4>        <p>
                            Using <code>SlidesApp.create()</code>, we generate the diploma canvas. We clear default shapes, insert title and body text boxes with the <strong>Figtree</strong> font family, and insert dynamic replacement tokens: <code>{"{"}{"{"}NAME{"}"}{"}"}</code>, <code>{"{"}{"{"}TRACK{"}"}{"}"}</code>, <code>{"{"}{"{"}DATE{"}"}{"}"}</code>, and <code>{"{"}{"{"}CERT_ID{"}"}{"}"}</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 1.4 : Modèle Vectoriel Google Slides avec Balises Dynamiques</h4>        <p>
                            Avec <code>SlidesApp.create()</code>, nous générons le gabarit de diplôme. Nous vidons la diapositive, insérons les zones de texte stylisées avec la police <strong>Figtree</strong> et définissons les balises de fusion : <code>{"{"}{"{"}NAME{"}"}{"}"}</code>, <code>{"{"}{"{"}TRACK{"}"}{"}"}</code>, <code>{"{"}{"{"}DATE{"}"}{"}"}</code> et <code>{"{"}{"{"}CERT_ID{"}"}{"}"}</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step1_4_SlidesTemplate.gs"}
        lang={"JAVASCRIPT"}
        code={"// 4. Create vector Google Slides template with replacement tokens and Figtree font\nconst templateName = 'Certificate_Template_2026';\nconst presentation = SlidesApp.create(templateName);\nconst presentationFile = DriveApp.getFileById(presentation.getId());\n\npresentationFile.moveTo(workshopFolder);\n\nconst slide = presentation.getSlides()[0];\nslide.getShapes().forEach(shape => shape.remove());\n\n// Certificate Title\nconst titleBox = slide.insertTextBox('Certificate of Achievement', 50, 40, 620, 60);\ntitleBox.getText().getTextStyle()\n  .setFontSize(28)\n  .setFontFamily('Figtree')\n  .setBold(true)\n  .setForegroundColor('#02569B');\ntitleBox.getText().getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment.CENTER);\n\n// Dynamic Body with Replacement Tokens\nconst bodyBox = slide.insertTextBox(\n  'This is proudly presented to\\n\\n' +\n  '{{NAME}}\\n\\n' +\n  'for successfully completing the 5-day intensive curriculum in {{TRACK}}.\\n' +\n  'Issued on {{DATE}} | Verification ID: {{CERT_ID}}',\n  50, 130, 620, 200\n);\nbodyBox.getText().getTextStyle()\n  .setFontSize(16)\n  .setFontFamily('Figtree');\nbodyBox.getText().getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment.CENTER);\n\npresentation.saveAndClose();"}
      />
      <div className={"lang-en"}>
        <h4>Step 1.5: Persistent Configuration via ScriptProperties</h4>        <p>
                            Rather than hardcoding Google Drive IDs in every subsequent practice, we persist the generated Folder ID, Sheet ID, and Slide Template ID in <code>PropertiesService.getScriptProperties()</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 1.5 : Sauvegarde Persistante dans ScriptProperties</h4>        <p>
                            Pour éviter d&apos;avoir à copier-coller manuellement des IDs à chaque étape, nous enregistrons les identifiants générés dans <code>PropertiesService.getScriptProperties()</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step1_5_Properties.gs"}
        lang={"JAVASCRIPT"}
        code={"// 5. Persist resource IDs in ScriptProperties for seamless access across practices\nconst scriptProperties = PropertiesService.getScriptProperties();\nscriptProperties.setProperties({\n  WORKSHOP_FOLDER_ID: workshopFolder.getId(),\n  SPREADSHEET_ID: newSpreadsheet.getId(),\n  SLIDES_TEMPLATE_ID: presentation.getId(),\n  ADMIN_EMAIL: Session.getActiveUser().getEmail()\n});"}
      />
      <div className={"lang-en"}>
        <h3>5. The Complete Provisioning Script</h3>        <p>
                            Paste the complete unified script below into your <code>Code.gs</code> file at <a href={"https://script.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>script.google.com</a> and click <strong>Run</strong>:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>5. Script d&apos;Initialisation Complet Unifié</h3>        <p>
                            Collez le code complet ci-dessous dans votre fichier <code>Code.gs</code> sur <a href={"https://script.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>script.google.com</a> et cliquez sur <strong>Exécuter</strong> :
                        </p>
      </div>
      <CodeWindow
        filename={"Code.gs (Complete 1-Click Sandbox Provisioning)"}
        lang={"JAVASCRIPT"}
        code={"/**\n * Google Apps Script Workshop Automation\n * 1-Click Environment Setup & Shared Helpers\n * Track: Google Workspace Training (Day V)\n * Author: Georges Byona (@glosings0n)\n */\n\n/**\n * Escapes HTML special characters in user-supplied strings to prevent injection.\n */\nfunction escapeHtml_(str) {\n  return String(str || '')\n    .replace(/&/g, '&amp;')\n    .replace(/</g, '&lt;')\n    .replace(/>/g, '&gt;')\n    .replace(/\"/g, '&quot;')\n    .replace(/'/g, '&#39;');\n}\n\n/**\n * Normalizes an attendance rate cell read from Google Sheets.\n * When a script writes \"80%\" via setValues(), Google Sheets stores it as the\n * decimal number 0.8. This helper handles both 0..1 decimals and \"80%\" strings.\n */\nfunction parseAttendanceRate_(rawValue) {\n  if (typeof rawValue === 'number') {\n    return rawValue <= 1 ? Math.round(rawValue * 100) : Math.round(rawValue);\n  }\n  const cleaned = String(rawValue || '').replace('%', '').trim();\n  const parsed = parseFloat(cleaned);\n  return isNaN(parsed) ? 0 : Math.round(parsed);\n}\n\nfunction setupWorkshopEnvironment() {\n  console.log('Initiating 1-click sandbox provisioning...');\n\n  // 1. Idempotently locate or create a dedicated Google Drive folder\n  const folderName = 'GDG_Workspace_Workshop_2026';\n  const existingFolders = DriveApp.getFoldersByName(folderName);\n  let workshopFolder;\n\n  if (existingFolders.hasNext()) {\n    workshopFolder = existingFolders.next();\n    console.log('Using existing workshop folder: ' + workshopFolder.getName() + ' (ID: ' + workshopFolder.getId() + ')');\n  } else {\n    workshopFolder = DriveApp.createFolder(folderName);\n    console.log('Created new workshop folder: ' + folderName + ' (ID: ' + workshopFolder.getId() + ')');\n  }\n\n  // 2. Idempotently locate or create the Master Attendance & Grades Google Sheet\n  const spreadsheetName = 'Students_Attendance_2026';\n  const existingSheets = workshopFolder.getFilesByName(spreadsheetName);\n  let spreadsheet;\n\n  if (existingSheets.hasNext()) {\n    spreadsheet = SpreadsheetApp.openById(existingSheets.next().getId());\n    console.log('Reusing existing spreadsheet ID: ' + spreadsheet.getId());\n  } else {\n    spreadsheet = SpreadsheetApp.create(spreadsheetName);\n    DriveApp.getFileById(spreadsheet.getId()).moveTo(workshopFolder);\n    const sheet = spreadsheet.getActiveSheet();\n    sheet.setName('Attendance_Master');\n\n    const headers = [[\n      'Student ID', 'Full Name', 'Email', 'Track',\n      'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5',\n      'Attendance Rate', 'Exam Score', 'Certificate Status', 'Certificate URL'\n    ]];\n\n    sheet.getRange(1, 1, 1, headers[0].length).setValues(headers);\n    const headerRange = sheet.getRange(1, 1, 1, headers[0].length);\n    headerRange.setBackground('#02569B');\n    headerRange.setFontColor('#FFFFFF');\n    headerRange.setFontWeight('bold');\n    headerRange.setHorizontalAlignment('center');\n    sheet.setFrozenRows(1);\n\n    const sampleStudents = [\n      ['STU-001', 'Amina Mwangi', 'amina.mwangi@example.com', 'Cloud & Workspace', 'P', 'P', 'P', 'P', 'P', '', 94, 'PENDING', ''],\n      ['STU-002', 'Jean-Luc Bakala', 'jeanluc.bakala@example.com', 'Cloud & Workspace', 'P', 'P', 'P', 'P', 'P', '', 88, 'PENDING', ''],\n      ['STU-003', 'Koffi Mensah', 'koffi.mensah@example.com', 'Automation & AI', 'P', 'P', 'A', 'P', 'P', '', 82, 'PENDING', ''],\n      ['STU-004', 'Sarah Ochieng', 'sarah.ochieng@example.com', 'Automation & AI', 'P', 'A', 'P', 'P', 'A', '', 65, 'PENDING', ''],\n      ['STU-005', 'Christian Mabiala', 'christian.mabiala@example.com', 'Cloud & Workspace', 'P', 'P', 'P', 'P', 'P', '', 96, 'PENDING', ''],\n      ['STU-006', 'Fatou Diallo', 'fatou.diallo@example.com', 'Cloud & Workspace', 'A', 'A', 'P', 'P', 'P', '', 60, 'PENDING', ''],\n      ['STU-007', 'David Mutua', 'david.mutua@example.com', 'Automation & AI', 'P', 'P', 'P', 'P', 'P', '', 91, 'PENDING', ''],\n      ['STU-008', 'Grace Ndege', 'grace.ndege@example.com', 'Automation & AI', 'P', 'P', 'P', 'A', 'P', '', 85, 'PENDING', '']\n    ];\n\n    sheet.getRange(2, 1, sampleStudents.length, headers[0].length).setValues(sampleStudents);\n    sheet.autoResizeColumns(1, headers[0].length);\n  }\n\n  // 3. Idempotently locate or create the Vector Certificate Google Slides Template\n  const templateName = 'Certificate_Template_2026';\n  const existingTemplates = workshopFolder.getFilesByName(templateName);\n  let templateId;\n\n  if (existingTemplates.hasNext()) {\n    templateId = existingTemplates.next().getId();\n    console.log('Reusing existing Slides template ID: ' + templateId);\n  } else {\n    const presentation = SlidesApp.create(templateName);\n    templateId = presentation.getId();\n    DriveApp.getFileById(templateId).moveTo(workshopFolder);\n\n    const slide = presentation.getSlides()[0];\n    slide.getShapes().forEach(shape => shape.remove());\n\n    const titleBox = slide.insertTextBox('Certificate of Achievement', 50, 40, 620, 60);\n    titleBox.getText().getTextStyle()\n      .setFontSize(28)\n      .setFontFamily('Figtree')\n      .setBold(true)\n      .setForegroundColor('#02569B');\n    titleBox.getText().getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment.CENTER);\n\n    const bodyBox = slide.insertTextBox(\n      'This is proudly presented to\\n\\n' +\n      '{{NAME}}\\n\\n' +\n      'for successfully completing the 5-day intensive curriculum in {{TRACK}}.\\n' +\n      'Issued on {{DATE}} | Verification ID: {{CERT_ID}}',\n      50, 130, 620, 200\n    );\n    bodyBox.getText().getTextStyle()\n      .setFontSize(16)\n      .setFontFamily('Figtree');\n    bodyBox.getText().getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment.CENTER);\n\n    presentation.saveAndClose();\n  }\n\n  // 4. Store generated IDs in ScriptProperties for seamless access across practices\n  const scriptProperties = PropertiesService.getScriptProperties();\n  scriptProperties.setProperties({\n    WORKSHOP_FOLDER_ID: workshopFolder.getId(),\n    SPREADSHEET_ID: spreadsheet.getId(),\n    SLIDES_TEMPLATE_ID: templateId,\n    ADMIN_EMAIL: Session.getActiveUser().getEmail()\n  });\n\n  console.log('=== SANDBOX PROVISIONING SUCCESSFUL ===');\n  console.log('Workshop Folder ID: ' + workshopFolder.getId());\n  console.log('Spreadsheet ID:     ' + spreadsheet.getId());\n  console.log('Slides Template ID: ' + templateId);\n  console.log('Admin Active Email: ' + Session.getActiveUser().getEmail());\n}"}
      />
      <div className={"lang-en"}>
        <h3>6. First-Run OAuth2 Authorization Guide</h3>        <p>
                            When clicking <strong>Run</strong> for the first time, Google displays an authorization prompt:
                        </p>        <ol>
          <li>Click <strong>Review permissions</strong>.</li>          <li>Select your Google account.</li>          <li>When the banner says <em>&quot;Google hasn&apos;t verified this app&quot;</em>, click <strong>Advanced</strong>.</li>          <li>Click <strong>Go to GDG_Workspace_Automation_Master (unsafe)</strong>. This appears because you are the author of a private, custom developer script.</li>          <li>Click <strong>Allow</strong>. The script will execute and output the generated IDs in the execution log.</li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>6. Guide d&apos;Autorisation OAuth2 à la Première Exécution</h3>        <p>
                            Lors du premier clic sur <strong>Exécuter</strong>, Google affiche une modale d&apos;autorisation :
                        </p>        <ol>
          <li>Cliquez sur <strong>Vérifier les autorisations</strong>.</li>          <li>Choisissez votre compte Google.</li>          <li>Lorsque l&apos;écran affiche <em>&quot;Google n&apos;a pas validé cette application&quot;</em>, cliquez sur <strong>Paramètres avancés</strong>.</li>          <li>Cliquez sur <strong>Accéder à GDG_Workspace_Automation_Master (non sécurisé)</strong>. Cet avertissement est standard pour vos scripts privés de développement.</li>          <li>Cliquez sur <strong>Autoriser</strong>. Le script s&apos;exécute et affiche les identifiants générés dans le journal d&apos;exécution.</li>
        </ol>
      </div>
    </>
  );
}

function Step2() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. The Operational Challenge: Eliminating Uncertainty for Students</h3>        <p>
                            When organizing technical workshops, students fill registration or project submission forms and immediately expect proof that their response was received. Leaving attendees without confirmation generates support requests and reduces confidence in event coordination.
                        </p>        <p>
                            Let&apos;s break down the event-driven notification architecture into 4 logical steps before looking at the complete, production-ready script.
                        </p>        <h4>Step 2.1: Intercepting the Event Object (Production Trigger vs Manual Test)</h4>        <p>
                            When a form response is submitted, Apps Script provides an event object <code>e</code>. If linked to a spreadsheet, <code>e.namedValues</code> contains a dictionary mapping question titles to arrays of answers. To allow developers to test the function directly from the editor without waiting for a real form submission, we implement a defensive fallback that grabs the current user&apos;s email.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Le Défi Opérationnel : Rassurer les Participants Dès l&apos;Inscription</h3>        <p>
                            Lors des ateliers technologiques, les participants attendent une confirmation immédiate de leur inscription ou du dépôt de leur livrable. Sans retour automatique, les organisateurs sont submergés de questions et l&apos;engagement s&apos;effrite.
                        </p>        <p>
                            Décomposons l&apos;architecture de cette notification événementielle en 4 étapes logiques avant d&apos;assembler le script complet de production.
                        </p>        <h4>Étape 2.1 : Interception de l&apos;Objet Événement (Trigger Réel vs Test dans l&apos;Éditeur)</h4>        <p>
                            Lors de la soumission d&apos;une réponse, Apps Script injecte un objet événement <code>e</code>. Si le formulaire est lié à un tableur, <code>e.namedValues</code> contient un dictionnaire associant l&apos;intitulé de chaque champ à sa valeur. Pour permettre de tester la fonction directement dans l&apos;éditeur sans remplir un vrai formulaire à chaque fois, nous prévoyons un repli défensif qui cible l&apos;adresse de l&apos;administrateur actif.
                        </p>
      </div>
      <CodeWindow
        filename={"Step2_1_EventParsing.gs"}
        lang={"JAVASCRIPT"}
        code={"// 1. Extract submitted form values for BOTH Spreadsheet triggers (e.namedValues)\n//    and Form triggers (e.response), with a safe fallback for manual editor runs.\nlet studentName = 'Participant';\nlet studentEmail = '';\nlet selectedTrack = 'Google Workspace & Cloud Automation';\n\nif (e && e.namedValues) {\n  // Trigger installed \"From spreadsheet -> On form submit\"\n  studentName = e.namedValues['Full Name'] ? e.namedValues['Full Name'][0] : 'Participant';\n  studentEmail = e.namedValues['Email'] ? e.namedValues['Email'][0] : '';\n  selectedTrack = e.namedValues['Track'] ? e.namedValues['Track'][0] : selectedTrack;\n} else if (e && e.response && typeof e.response.getItemResponses === 'function') {\n  // Trigger installed \"From form -> On form submit\"\n  const answers = {};\n  e.response.getItemResponses().forEach(ir => {\n    answers[ir.getItem().getTitle()] = ir.getResponse();\n  });\n  studentName = answers['Full Name'] || 'Participant';\n  studentEmail = answers['Email'] || e.response.getRespondentEmail() || '';\n  selectedTrack = answers['Track'] || selectedTrack;\n} else {\n  // Direct execution from Apps Script editor\n  console.log('No event object detected. Using active admin email for testing...');\n  studentEmail = PropertiesService.getScriptProperties().getProperty('ADMIN_EMAIL') || Session.getActiveUser().getEmail();\n  studentName = 'Test Student (Editor Run)';\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 2.2: Input Sanitization and Email Validation</h4>        <p>
                            Defensive programming requires checking that the target email address is non-empty and contains an <code>@</code> symbol before attempting to dispatch an email. If invalid, the script logs a warning and exits cleanly without throwing an unhandled exception.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 2.2 : Assainissement des Données et Contrôle de l&apos;Email</h4>        <p>
                            La programmation défensive impose de vérifier que l&apos;adresse du destinataire n&apos;est pas vide et contient bien un symbole <code>@</code> avant tout envoi. Si l&apos;adresse est invalide, le script consigne un avertissement et s&apos;arrête proprement sans générer d&apos;exception bloquante.
                        </p>
      </div>
      <CodeWindow
        filename={"Step2_2_Validation.gs"}
        lang={"JAVASCRIPT"}
        code={"// 2. Validate email syntax before sending\nif (!studentEmail || !studentEmail.includes('@')) {\n  console.warn('Invalid or empty recipient email: \"' + studentEmail + '\". Aborting dispatch.');\n  return;\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 2.3: Responsive HTML Email Design with Figtree Typography</h4>        <p>
                            Email clients (Gmail, Apple Mail, Outlook) ignore external stylesheets. Therefore, every style rule must be written inline on the HTML elements. We use the <strong>Figtree</strong> font family with a solid blue brand banner (<code>#02569B</code>) and high-contrast text.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 2.3 : Gabarit HTML Responsive et Typographie Figtree</h4>        <p>
                            Les clients de messagerie ignorent les feuilles de style externes. Chaque style CSS doit donc être intégré inline directement sur les balises HTML. Nous appliquons la typographie <strong>Figtree</strong> avec un bandeau de marque bleu franc (<code>#02569B</code>) et des contrastes optimaux.
                        </p>
      </div>
      <CodeWindow
        filename={"Step2_3_HtmlTemplate.gs"}
        lang={"JAVASCRIPT"}
        code={"// 3. Escape user-supplied fields and assemble responsive HTML email\nfunction escapeHtml(str) {\n  return String(str || '')\n    .replace(/&/g, '&amp;')\n    .replace(/</g, '&lt;')\n    .replace(/>/g, '&gt;')\n    .replace(/\"/g, '&quot;')\n    .replace(/'/g, '&#39;');\n}\n\nconst safeName = escapeHtml(studentName);\nconst safeTrack = escapeHtml(selectedTrack);\n\nconst htmlBody = [\n  '<div style=\"font-family: Figtree, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; background-color: #ffffff;\">',\n  '  <div style=\"background-color: #02569B; color: #ffffff; padding: 24px; text-align: center;\">',\n  '    <h2 style=\"margin: 0; font-size: 22px;\">GDG - Google Workspace Training</h2>',\n  '    <p style=\"margin: 8px 0 0 0; font-size: 14px; opacity: 0.9;\">Registration confirmation & Day V roadmap</p>',\n  '  </div>',\n  '  <div style=\"padding: 24px; color: #1e293b; line-height: 1.6;\">',\n  '    <p style=\"font-size: 16px; margin-top: 0;\">Hello <strong>' + safeName + '</strong>,</p>',\n  '    <p>Your workshop submission has been recorded in our system.</p>',\n  '    <div style=\"background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 16px; margin: 20px 0;\">',\n  '      <p style=\"margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #02569B;\">Session summary:</p>',\n  '      <ul style=\"margin: 0; padding-left: 20px; font-size: 14px; color: #334155;\">',\n  '        <li><strong>Track:</strong> ' + safeTrack + '</li>',\n  '        <li><strong>Format:</strong> 5-Day Intensive Community Workshop</li>',\n  '        <li><strong>Automated module:</strong> Day V - Google Apps Script Deep Dive</li>',\n  '      </ul>',\n  '    </div>',\n  '    <p style=\"font-size: 14px; color: #64748b;\">Visit <a href=\"https://script.google.com\" style=\"color: #0284c7; text-decoration: none;\">script.google.com</a> before our live session.</p>',\n  '    <hr style=\"border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;\" />',\n  '    <p style=\"font-size: 12px; color: #94a3b8; margin-bottom: 0; text-align: center;\">GDG Afrique Francophone | GDG Pointe-Noire | GDG on Campus CUEA</p>',\n  '  </div>',\n  '</div>'\n].join('\\n');"}
      />
      <div className={"lang-en"}>
        <h4>Step 2.4: Atomic Dispatch via GmailApp with Plain Text Fallback</h4>        <p>
                            We call <code>GmailApp.sendEmail()</code>, providing a mandatory plain-text fallback string for accessibility and screen readers, the custom HTML body, and a clean sender display name (<em>GDG Workspace Automation Lead</em>).
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 2.4 : Expédition Atomique via GmailApp avec Alternative Texte</h4>        <p>
                            Nous appelons <code>GmailApp.sendEmail()</code> en transmettant une version texte brut obligatoire pour l&apos;accessibilité et les montres connectées, le corps HTML complet et un nom d&apos;expéditeur soigné (<em>GDG Workspace Automation Lead</em>).
                        </p>
      </div>
      <CodeWindow
        filename={"Step2_4_SendEmail.gs"}
        lang={"JAVASCRIPT"}
        code={"// 4. Dispatch email with plain text fallback via GmailApp\nconst emailSubject = 'Confirmation: Registration Received | GDG Workspace Training 2026';\nconst plainTextFallback = 'Hello ' + studentName + ',\\n\\nYour registration for GDG - Google Workspace Training (' + selectedTrack + ') has been recorded!\\n\\nSee you at the Day V Google Apps Script session!';\n\nGmailApp.sendEmail(studentEmail, emailSubject, plainTextFallback, {\n  htmlBody: htmlBody,\n  name: 'GDG Workspace Automation Lead'\n});\n\nconsole.log('Confirmation email successfully dispatched to: ' + studentEmail);"}
      />
      <div className={"lang-en"}>
        <h3>2. The Complete Form Notification Script</h3>        <p>
                            Create a new script file in your project named <code>Practice1_FormNotification.gs</code>, paste the code below, and save:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Le Script Complet de Notification de Formulaire</h3>        <p>
                            Créez un nouveau fichier de script nommé <code>Practice1_FormNotification.gs</code>, collez le code ci-dessous et enregistrez :
                        </p>
      </div>
      <CodeWindow
        filename={"Practice1_FormNotification.gs (Complete Script)"}
        lang={"JAVASCRIPT"}
        code={"/**\n * Practice 1: Automated Form Submission Email Receipt\n * Services: FormApp + SpreadsheetApp + GmailApp + LockService\n * Uses shared `escapeHtml_()` defined in Code.gs.\n * Author: Georges Byona (@glosings0n)\n */\n\nfunction handleWorkshopFormSubmission(e) {\n  const lock = LockService.getScriptLock();\n  if (!lock.tryLock(15000)) {\n    console.warn('Could not acquire script lock for concurrent form submission.');\n    return;\n  }\n\n  try {\n    let studentName = 'Participant';\n    let studentEmail = '';\n    let selectedTrack = 'Google Workspace & Cloud Automation';\n\n    // 1. Handle Spreadsheet trigger (e.namedValues), Form trigger (e.response), or Editor run\n    if (e && e.namedValues) {\n      studentName = e.namedValues['Full Name'] ? e.namedValues['Full Name'][0] : 'Participant';\n      studentEmail = e.namedValues['Email'] ? e.namedValues['Email'][0] : '';\n      selectedTrack = e.namedValues['Track'] ? e.namedValues['Track'][0] : selectedTrack;\n    } else if (e && e.response && typeof e.response.getItemResponses === 'function') {\n      const answers = {};\n      e.response.getItemResponses().forEach(ir => {\n        answers[ir.getItem().getTitle()] = ir.getResponse();\n      });\n      studentName = answers['Full Name'] || 'Participant';\n      studentEmail = answers['Email'] || e.response.getRespondentEmail() || '';\n      selectedTrack = answers['Track'] || selectedTrack;\n    } else {\n      console.log('No event object detected. Using active admin email for testing...');\n      const props = PropertiesService.getScriptProperties();\n      studentEmail = props.getProperty('ADMIN_EMAIL') || Session.getActiveUser().getEmail();\n      studentName = 'Test Student (Editor Run)';\n    }\n\n    // 2. Validate email syntax\n    if (!studentEmail || !studentEmail.includes('@')) {\n      console.warn('Invalid or empty recipient email: \"' + studentEmail + '\". Aborting dispatch.');\n      return;\n    }\n\n    const safeName = escapeHtml_(studentName);\n    const safeTrack = escapeHtml_(selectedTrack);\n    const emailSubject = 'Confirmation: Registration Received | GDG Workspace Training 2026';\n\n    // 3. Assemble responsive HTML email\n    const htmlBody = [\n      '<div style=\"font-family: Figtree, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; background-color: #ffffff;\">',\n      '  <div style=\"background-color: #02569B; color: #ffffff; padding: 24px; text-align: center;\">',\n      '    <h2 style=\"margin: 0; font-size: 22px;\">GDG - Google Workspace Training</h2>',\n      '    <p style=\"margin: 8px 0 0 0; font-size: 14px; opacity: 0.9;\">Registration confirmation & Day V roadmap</p>',\n      '  </div>',\n      '  <div style=\"padding: 24px; color: #1e293b; line-height: 1.6;\">',\n      '    <p style=\"font-size: 16px; margin-top: 0;\">Hello <strong>' + safeName + '</strong>,</p>',\n      '    <p>Your workshop submission has been recorded in our system.</p>',\n      '    <div style=\"background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 16px; margin: 20px 0;\">',\n      '      <p style=\"margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #02569B;\">Session summary:</p>',\n      '      <ul style=\"margin: 0; padding-left: 20px; font-size: 14px; color: #334155;\">',\n      '        <li><strong>Registered track:</strong> ' + safeTrack + '</li>',\n      '        <li><strong>Format:</strong> 5-Day Intensive Community Workshop</li>',\n      '        <li><strong>Automated module:</strong> Day V - Google Apps Script Deep Dive</li>',\n      '      </ul>',\n      '    </div>',\n      '    <p style=\"font-size: 14px; color: #64748b;\">Please ensure you have access to <a href=\"https://script.google.com\" style=\"color: #0284c7; text-decoration: none;\">script.google.com</a> before our live session.</p>',\n      '    <hr style=\"border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;\" />',\n      '    <p style=\"font-size: 12px; color: #94a3b8; margin-bottom: 0; text-align: center;\">Organized with GDG Afrique Francophone, GDG Pointe-Noire & GDG on Campus CUEA.<br>Powered by MusanTek & FlutterFire Summer Camp.</p>',\n      '  </div>',\n      '</div>'\n    ].join('\\n');\n\n    const plainTextFallback = 'Hello ' + studentName + ',\\n\\nYour registration for GDG - Google Workspace Training has been confirmed.\\nTrack: ' + selectedTrack + '\\n\\nSee you at the Day V Google Apps Script session.';\n\n    // 4. Send email via GmailApp\n    GmailApp.sendEmail(studentEmail, emailSubject, plainTextFallback, {\n      htmlBody: htmlBody,\n      name: 'GDG Workspace Automation Lead'\n    });\n\n    console.log('Confirmation email dispatched to: ' + studentEmail);\n  } catch (err) {\n    console.error('Failed to execute handleWorkshopFormSubmission: ' + err.message);\n  } finally {\n    lock.releaseLock();\n  }\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Testing in Editor & Attaching the Live Trigger</h3>        <p><strong>To test immediately in the editor:</strong> Select the function <code>handleWorkshopFormSubmission</code> from the toolbar dropdown and click <strong>Run</strong>. Check your Gmail inbox: you will receive the formatted test confirmation email within 3 seconds.
                        </p>        <p><strong>To bind to live Google Form submissions:</strong></p>        <ol>
          <li>Click the clock icon (<strong>Triggers</strong>) in the left sidebar.</li>          <li>Click <strong>+ Add Trigger</strong> (bottom right).</li>          <li>Set <em>Function to run</em> to <code>handleWorkshopFormSubmission</code>.</li>          <li>Set <em>Event source</em> to <strong>From spreadsheet</strong> (or From form).</li>          <li>Set <em>Event type</em> to <strong>On form submit</strong>, and click <strong>Save</strong>.</li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Test dans l&apos;Éditeur & Déclencheur Événementiel Réel</h3>        <p><strong>Pour tester immédiatement dans l&apos;éditeur :</strong> Sélectionnez la fonction <code>handleWorkshopFormSubmission</code> dans la barre d&apos;outils et cliquez sur <strong>Exécuter</strong>. Consultez votre boîte Gmail : vous recevrez l&apos;email de confirmation de test en moins de 3 secondes.
                        </p>        <p><strong>Pour lier aux soumissions réelles de formulaires :</strong></p>        <ol>
          <li>Cliquez sur l&apos;icône d&apos;horloge (<strong>Déclencheurs</strong>) dans la barre latérale gauche.</li>          <li>Cliquez sur <strong>+ Ajouter un déclencheur</strong> (en bas à droite).</li>          <li>Choisissez la fonction <code>handleWorkshopFormSubmission</code>.</li>          <li>Définissez la source de l&apos;événement sur <strong>Depuis la feuille de calcul</strong>.</li>          <li>Définissez le type d&apos;événement sur <strong>Lors de l&apos;envoi du formulaire</strong>, puis cliquez sur <strong>Enregistrer</strong>.</li>
        </ol>
      </div>
    </>
  );
}

function Step3() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. The Operational Challenge: Contact Directory Hygiene</h3>        <p>
                            Organizing community cohorts requires instructors and organizers to maintain up-to-date contact directories. When inviting students to review sessions or creating email distribution lists, typing dozens of addresses by hand is tedious and error-prone.
                        </p>        <p>
                            Let&apos;s break down the automated Google Contacts ingestion pipeline into 4 steps before looking at the complete script.
                        </p>        <h4>Step 3.1: Finding or Creating the Contact Group</h4>        <p>
                            <strong>Important (2025+ migration):</strong> Google permanently shut down the legacy <code>ContactsApp</code> service on January 31, 2025. In the Apps Script editor, click <strong>Services (+) &gt; People API &gt; Add</strong>, then query or create the label group via <code>People.ContactGroups.list()</code> and <code>People.ContactGroups.create()</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Le Défi Opérationnel : Tenue Rigoureuse du Carnet d&apos;Adresses</h3>        <p>
                            L&apos;encadrement de promotions d&apos;étudiants exige des carnets d&apos;adresses constamment à jour. Lorsque les formateurs doivent inviter les participants ou envoyer des consignes, ressaisir des dizaines d&apos;adresses à la main est source de coquilles et d&apos;omissions.
                        </p>        <p>
                            Décomposons le flux d&apos;ingestion automatique dans Google Contacts en 4 étapes logiques avant d&apos;examiner le script unifié.
                        </p>        <h4>Étape 3.1 : Recherche ou Création du Groupe de Contacts</h4>        <p>
                            <strong>Important (migration 2025+) :</strong> Google a définitivement arrêté l&apos;ancien service <code>ContactsApp</code> le 31 janvier 2025. Dans l&apos;éditeur Apps Script, cliquez sur <strong>Services (+) &gt; People API &gt; Ajouter</strong>, puis recherchez ou créez le libellé via <code>People.ContactGroups.list()</code> et <code>People.ContactGroups.create()</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step3_1_GroupLookup.gs"}
        lang={"JAVASCRIPT"}
        code={"// Prerequisite: Enable Advanced Service \"People API\" (Services + > People API)\nconst groupName = 'GDG Workspace Training 2026';\nconst groupsResp = People.ContactGroups.list({ pageSize: 200 });\nconst existingGroups = groupsResp.contactGroups || [];\n\nlet targetGroup = existingGroups.find(g => g.name === groupName);\nif (!targetGroup) {\n  targetGroup = People.ContactGroups.create({\n    contactGroup: { name: groupName }\n  });\n  console.log('Created Contact Group: ' + targetGroup.resourceName);\n} else {\n  console.log('Using existing Contact Group: ' + targetGroup.resourceName);\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 3.2: Batch Reading the Student Roster from Google Sheets</h4>        <p>
                            Using the <code>SPREADSHEET_ID</code> stored in ScriptProperties, we open the master sheet and retrieve all records in a single 2D array via <code>getDataRange().getValues()</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 3.2 : Lecture par Lot de la Liste depuis Google Sheets</h4>        <p>
                            Grâce au <code>SPREADSHEET_ID</code> enregistré dans les ScriptProperties, nous chargeons l&apos;intégralité des lignes en un seul appel via <code>getDataRange().getValues()</code> sous forme de matrice 2D.
                        </p>
      </div>
      <CodeWindow
        filename={"Step3_2_ReadSheet.gs"}
        lang={"JAVASCRIPT"}
        code={"// 2. Read student rows in a single batch call from Google Sheets\nconst spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');\nconst sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Attendance_Master');\nconst data = sheet.getDataRange().getValues(); // 2D array"}
      />
      <div className={"lang-en"}>
        <h4>Step 3.3: Deduplication and Contact Creation</h4>        <p>
                            Before creating a new contact, we search existing entries via <code>{"People.People.searchContacts({ query: email, readMask: 'names,emailAddresses,memberships' })"}</code>. If missing, we create the contact with <code>People.People.createContact()</code> including contextual notes in <code>biographies</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 3.3 : Contrôle anti-doublon et création de contact</h4>        <p>
                            Avant toute création, nous recherchons l&apos;adresse via <code>{"People.People.searchContacts({ query: email, readMask: 'names,emailAddresses,memberships' })"}</code>. Si aucun contact n&apos;existe, nous le créons avec <code>People.People.createContact()</code> en incluant les notes dans <code>biographies</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step3_3_Deduplication.gs"}
        lang={"JAVASCRIPT"}
        code={"// 3. Deduplicate via People API searchContacts before creating\nconst search = People.People.searchContacts({\n  query: email,\n  readMask: 'names,emailAddresses,memberships'\n});\nconst match = (search.results || []).find(r =>\n  (r.person.emailAddresses || []).some(e => (e.value || '').toLowerCase() === email.toLowerCase())\n);\n\nlet personResourceName;\nif (match) {\n  personResourceName = match.person.resourceName;\n} else {\n  const nameParts = fullName.trim().split(/\\s+/);\n  const created = People.People.createContact({\n    names: [{ givenName: nameParts[0] || 'Student', familyName: nameParts.slice(1).join(' ') }],\n    emailAddresses: [{ value: email }],\n    biographies: [{ value: 'Participant ID: ' + studentId + ' | Track: ' + track + ' | GDG Workspace Training 2026' }]\n  });\n  personResourceName = created.resourceName;\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 3.4: Attaching Contextual Metadata and Group Membership</h4>        <p>
                            We assign all resolved student <code>resourceNames</code> to the cohort label in one batch request using <code>People.ContactGroups.Members.modify()</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 3.4 : Métadonnées Métier et Rattachement au Groupe</h4>        <p>
                            Nous rattachons en un seul lot tous les <code>resourceNames</code> d&apos;étudiants au libellé de la promotion via <code>People.ContactGroups.Members.modify()</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step3_4_NotesAndGroup.gs"}
        lang={"JAVASCRIPT"}
        code={"// 4. Batch-attach all cohort contact resourceNames to the target Contact Group\nif (resourceNamesToAdd.length > 0) {\n  People.ContactGroups.Members.modify(\n    { resourceNamesToAdd: resourceNamesToAdd },\n    targetGroup.resourceName\n  );\n  console.log('Attached ' + resourceNamesToAdd.length + ' contacts to group \"' + groupName + '\".');\n}"}
      />
      <div className={"lang-en"}>
        <h3>2. The Complete Contact Synchronization Script</h3>        <p>
                            Create a new script file in your project named <code>Practice2_ContactsSync.gs</code>, paste the code below, and save:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Le Script Complet de Synchronisation de Contacts</h3>        <p>
                            Créez un nouveau fichier de script nommé <code>Practice2_ContactsSync.gs</code>, collez le code ci-dessous et enregistrez :
                        </p>
      </div>
      <CodeWindow
        filename={"Practice2_ContactsSync.gs (Complete Script)"}
        lang={"JAVASCRIPT"}
        code={"/**\n * Practice 2: Batch Student Ingestion into Google Contacts (People API)\n * Services: People API (Advanced Service) + SpreadsheetApp\n * Note: Replaces legacy ContactsApp (shut down by Google on January 31, 2025).\n * Author: Georges Byona (@glosings0n)\n */\n\nfunction syncStudentsToGoogleContacts() {\n  try {\n    const props = PropertiesService.getScriptProperties();\n    const spreadsheetId = props.getProperty('SPREADSHEET_ID');\n    if (!spreadsheetId) {\n      throw new Error('SPREADSHEET_ID not found in ScriptProperties. Run setupWorkshopEnvironment first.');\n    }\n\n    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Attendance_Master');\n    const data = sheet.getDataRange().getValues();\n    if (data.length <= 1) {\n      console.log('No student rows found in Attendance_Master.');\n      return;\n    }\n\n    // 1. Locate or create the targeted Contact Group via People API\n    const groupName = 'GDG Workspace Training 2026';\n    const groupsResp = People.ContactGroups.list({ pageSize: 200 });\n    let targetGroup = (groupsResp.contactGroups || []).find(g => g.name === groupName);\n\n    if (!targetGroup) {\n      targetGroup = People.ContactGroups.create({\n        contactGroup: { name: groupName }\n      });\n      console.log('Created Contact Group: ' + targetGroup.resourceName);\n    }\n\n    let createdCount = 0;\n    let existingCount = 0;\n    const resourceNamesToAdd = [];\n\n    // 2. Iterate student rows (skip header at index 0)\n    for (let i = 1; i < data.length; i++) {\n      const [studentId, fullName, email, track] = data[i];\n      if (!email || !String(email).includes('@')) continue;\n\n      const search = People.People.searchContacts({\n        query: String(email),\n        readMask: 'names,emailAddresses,memberships'\n      });\n      const match = (search.results || []).find(r =>\n        (r.person.emailAddresses || []).some(\n          e => (e.value || '').toLowerCase() === String(email).toLowerCase()\n        )\n      );\n\n      let resourceName;\n      if (match) {\n        resourceName = match.person.resourceName;\n        existingCount++;\n      } else {\n        const nameParts = String(fullName || 'Student').trim().split(/\\s+/);\n        const created = People.People.createContact({\n          names: [{\n            givenName: nameParts[0] || 'Student',\n            familyName: nameParts.slice(1).join(' ')\n          }],\n          emailAddresses: [{ value: String(email) }],\n          biographies: [{\n            value: 'Participant ID: ' + studentId + ' | Track: ' + track + ' | GDG Workspace Training 2026'\n          }]\n        });\n        resourceName = created.resourceName;\n        createdCount++;\n      }\n\n      resourceNamesToAdd.push(resourceName);\n    }\n\n    // 3. Batch-assign all contacts to the group in one API call\n    if (resourceNamesToAdd.length > 0) {\n      People.ContactGroups.Members.modify(\n        { resourceNamesToAdd: resourceNamesToAdd },\n        targetGroup.resourceName\n      );\n    }\n\n    console.log('=== PEOPLE API SYNCHRONIZATION COMPLETE ===');\n    console.log('Newly created contacts:   ' + createdCount);\n    console.log('Existing contacts synced: ' + existingCount);\n  } catch (err) {\n    console.error('Error in syncStudentsToGoogleContacts: ' + err.message);\n  }\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Execution & Visual Verification</h3>        <p>
                            Click <strong>Run</strong> (select function <code>syncStudentsToGoogleContacts</code>). Once completed, open <a href={"https://contacts.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>contacts.google.com</a>. You will see the new label <strong>GDG Workspace Training 2026</strong> containing the 8 student contacts with their respective tracks and student IDs in their notes.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Exécution & Contrôle dans Google Contacts</h3>        <p>
                            Cliquez sur <strong>Exécuter</strong> (fonction <code>syncStudentsToGoogleContacts</code>). Une fois le traitement terminé, ouvrez <a href={"https://contacts.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>contacts.google.com</a>. Vous constaterez l&apos;apparition du libellé <strong>GDG Workspace Training 2026</strong> regroupant les 8 élèves avec leurs identifiants et parcours inscrits dans les notes.
                        </p>
      </div>
    </>
  );
}

function Step4() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. The Operational Challenge: Preventing Student Dropouts</h3>        <p>
                            Instructors need immediate visibility into cohort attendance to identify students falling below the 75% threshold before it is too late to schedule remedial sessions.
                        </p>        <p>
                            Let&apos;s review the 5 algorithmic stages of the attendance audit pipeline before examining the unified script.
                        </p>        <h4>Step 4.1: High-Performance Batch Data Reading</h4>        <p>
                            We retrieve all rows from <code>Attendance_Master</code> into memory with <code>getDataRange().getValues()</code>. Reading data cell-by-cell inside a loop is an anti-pattern that severely degrades performance.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Le Défi Opérationnel : Prévenir le Décrochage Pédagogique</h3>        <p>
                            L&apos;équipe pédagogique a besoin d&apos;une visibilité immédiate sur l&apos;assiduité pour détecter les élèves descendant sous le seuil d&apos;éligibilité de 75% avant la clôture du camp.
                        </p>        <p>
                            Examinons les 5 phases algorithmiques de cet audit avant de déployer le script unifié.
                        </p>        <h4>Étape 4.1 : Lecture par Lot Haute Performance</h4>        <p>
                            Nous chargeons toutes les lignes de la feuille <code>Attendance_Master</code> en mémoire en une seule opération via <code>getDataRange().getValues()</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step4_1_BatchRead.gs"}
        lang={"JAVASCRIPT"}
        code={"// 1. Read the complete attendance table into memory with a single network call\nconst props = PropertiesService.getScriptProperties();\nconst spreadsheetId = props.getProperty('SPREADSHEET_ID');\nconst sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Attendance_Master');\n\nconst values = sheet.getDataRange().getValues(); // 2D matrix"}
      />
      <div className={"lang-en"}>
        <h4>Step 4.2: Computing Attendance Rates & Profile Classification</h4>        <p>
                            We iterate through columns 4 to 8 (Day 1 to Day 5). For each student, we compute <code>(daysPresent / 5) * 100</code> and classify them into 3 status tiers: <strong>Eligible</strong> (&gt;= 80%), <strong>Borderline</strong> (75% to 79%), or <strong>At Risk</strong> (&lt; 75%).
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 4.2 : Calcul des Pourcentages et Classification des Profils</h4>        <p>
                            Nous analysons les colonnes 4 à 8 (Jours 1 à 5). Pour chaque élève, nous calculons <code>(joursPresents / 5) * 100</code> et le catégorisons : <strong>Éligible</strong> (&gt;= 80%), <strong>Passable</strong> (75% à 79%) ou <strong>En Décrochage</strong> (&lt; 75%).
                        </p>
      </div>
      <CodeWindow
        filename={"Step4_2_ComputeRate.gs"}
        lang={"JAVASCRIPT"}
        code={"// 2. Iterate attendance columns (Days 1 to 5) and compute percentage\nconst attendanceRateUpdates = [];\nlet cumulativeRate = 0;\nlet eligibleCount = 0;\nlet atRiskCount = 0;\n\nfor (let i = 1; i < values.length; i++) {\n  const row = values[i];\n  let daysPresent = 0;\n\n  // Columns 4 to 8 correspond to Day 1 through Day 5\n  for (let dayCol = 4; dayCol <= 8; dayCol++) {\n    if (row[dayCol] === 'P') {\n      daysPresent++;\n    }\n  }\n\n  const ratePercentage = Math.round((daysPresent / 5) * 100);\n  cumulativeRate += ratePercentage;\n  attendanceRateUpdates.push([ratePercentage + '%']);\n\n  if (ratePercentage >= 80) eligibleCount++;\n  else if (ratePercentage < 75) atRiskCount++;\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 4.3: Atomic Matrix Update to Google Sheets</h4>        <p>
                            We write the entire calculated attendance rate column back to Column J in a single atomic <code>setValues()</code> call.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 4.3 : Écriture Atomique par Lot dans Google Sheets</h4>        <p>
                            Nous injectons l&apos;intégralité de la colonne calculée des taux de présence dans la colonne J en un seul appel <code>setValues()</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step4_3_AtomicWrite.gs"}
        lang={"JAVASCRIPT"}
        code={"// 3. Write all computed rates back to Column J in a single atomic batch\n// sheet.getRange(startRow, startCol, numRows, numCols)\nsheet.getRange(2, 10, attendanceRateUpdates.length, 1).setValues(attendanceRateUpdates);\nconsole.log('Atomically updated ' + attendanceRateUpdates.length + ' attendance rates in sheet.');"}
      />
      <div className={"lang-en"}>
        <h4>Step 4.4: Executive Analytical HTML Report Assembly</h4>        <p>
                            We build an email layout featuring KPI summary cards (Total Cohort, Average Attendance Rate, Eligible Count, At Risk Count) and a color-coded table using the <strong>Figtree</strong> font family.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 4.4 : Assemblage du Rapport Exécutif HTML</h4>        <p>
                            Nous générons une mise en page d&apos;email intégrant des cartes de synthèse de KPIs et un tableau détaillé stylisé avec la typographie <strong>Figtree</strong>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step4_4_DigestHtml.gs"}
        lang={"JAVASCRIPT"}
        code={"// 4. Construct an executive HTML report with Figtree font and clean labels\nconst averageCohortRate = Math.round(cumulativeRate / (values.length - 1));\n\nconst htmlReport = [\n  '<div style=\"font-family: Figtree, Arial, sans-serif; max-width: 650px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; background-color: #ffffff;\">',\n  '  <div style=\"background-color: #02569B; color: #ffffff; padding: 20px;\">',\n  '    <h2 style=\"margin: 0; font-size: 20px;\">Student attendance & progression audit</h2>',\n  '    <p style=\"margin: 6px 0 0 0; font-size: 13px; opacity: 0.9;\">GDG - Google Workspace Training (Day V audit)</p>',\n  '  </div>',\n  '  <div style=\"padding: 20px; color: #1e293b;\">',\n  '    <div style=\"display: table; width: 100%; margin-bottom: 20px;\">',\n  '      <div style=\"display: table-cell; width: 33%; text-align: center; padding: 12px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;\">',\n  '        <div style=\"font-size: 22px; font-weight: bold; color: #0284c7;\">' + averageCohortRate + '%</div>',\n  '        <div style=\"font-size: 11px; color: #64748b;\">Average rate</div>',\n  '      </div>',\n  '      <div style=\"display: table-cell; width: 33%; text-align: center; padding: 12px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;\">',\n  '        <div style=\"font-size: 22px; font-weight: bold; color: #15803d;\">' + eligibleCount + '</div>',\n  '        <div style=\"font-size: 11px; color: #64748b;\">Certificate ready</div>',\n  '      </div>',\n  '      <div style=\"display: table-cell; width: 33%; text-align: center; padding: 12px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;\">',\n  '        <div style=\"font-size: 22px; font-weight: bold; color: #b91c1c;\">' + atRiskCount + '</div>',\n  '        <div style=\"font-size: 11px; color: #64748b;\">At risk (&lt;75%)</div>',\n  '      </div>',\n  '    </div>',\n  '    <p style=\"font-size: 13px; color: #475569;\">Detailed roster and breakdown are available in the master Google Sheet.</p>',\n  '  </div>',\n  '</div>'\n].join('\\n');"}
      />
      <div className={"lang-en"}>
        <h4>Step 4.5: Delivering the Digest to Instructors</h4>        <p>
                            The report is dispatched directly to the lead instructor email via <code>GmailApp.sendEmail()</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 4.5 : Expédition du Bilan à l&apos;Équipe Enseignante</h4>        <p>
                            Le rapport est transmis directement à l&apos;adresse du formateur référent via <code>GmailApp.sendEmail()</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step4_5_SendDigest.gs"}
        lang={"JAVASCRIPT"}
        code={"// 5. Deliver the digest to course instructors\nconst adminEmail = props.getProperty('ADMIN_EMAIL') || Session.getActiveUser().getEmail();\nconst emailSubject = 'Attendance Audit Digest: ' + averageCohortRate + '% Cohort Avg | GDG Workspace Training';\n\nGmailApp.sendEmail(adminEmail, emailSubject, 'Cohort Attendance Audit: ' + averageCohortRate + '% Average.', {\n  htmlBody: htmlReport,\n  name: 'GDG Attendance Auditor'\n});\n\nconsole.log('Audit digest delivered to: ' + adminEmail);"}
      />
      <div className={"lang-en"}>
        <h3>2. The Complete Attendance Audit Script</h3>        <p>
                            Create a new script file in your project named <code>Practice3_AttendanceAudit.gs</code>, paste the code below, and save:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Le Script Complet d&apos;Audit d&apos;Assiduité</h3>        <p>
                            Créez un nouveau fichier de script nommé <code>Practice3_AttendanceAudit.gs</code>, collez le code ci-dessous et enregistrez :
                        </p>
      </div>
      <CodeWindow
        filename={"Practice3_AttendanceAudit.gs (Complete Script)"}
        lang={"JAVASCRIPT"}
        code={"/**\n * Practice 3: Student Attendance Audit & Teacher Digest Report\n * Services: SpreadsheetApp + GmailApp\n * Uses shared `escapeHtml_()` defined in Code.gs.\n * Author: Georges Byona (@glosings0n)\n */\n\nfunction auditStudentAttendanceAndNotify() {\n  try {\n    const props = PropertiesService.getScriptProperties();\n    const spreadsheetId = props.getProperty('SPREADSHEET_ID');\n    const adminEmail = props.getProperty('ADMIN_EMAIL') || Session.getActiveUser().getEmail();\n\n    if (!spreadsheetId) {\n      throw new Error('SPREADSHEET_ID missing from ScriptProperties.');\n    }\n\n    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);\n    const sheet = spreadsheet.getSheetByName('Attendance_Master');\n    const values = sheet.getDataRange().getValues();\n\n    if (values.length <= 1) {\n      console.log('No data to audit.');\n      return;\n    }\n\n    const attendanceRateUpdates = [];\n    const totalStudents = values.length - 1;\n    let atRiskCount = 0;\n    let eligibleCount = 0;\n    let cumulativeRate = 0;\n    let tableRowsHtml = '';\n\n    for (let i = 1; i < values.length; i++) {\n      const row = values[i];\n      const studentId = escapeHtml_(row[0]);\n      const fullName = escapeHtml_(row[1]);\n      const track = escapeHtml_(row[3]);\n\n      let daysPresent = 0;\n      for (let dayCol = 4; dayCol <= 8; dayCol++) {\n        if (row[dayCol] === 'P') daysPresent++;\n      }\n\n      const ratePercentage = Math.round((daysPresent / 5) * 100);\n      cumulativeRate += ratePercentage;\n      attendanceRateUpdates.push([ratePercentage + '%']);\n\n      let statusBadge = '';\n      if (ratePercentage >= 80) {\n        eligibleCount++;\n        statusBadge = '<span style=\"background-color: #dcfce7; color: #15803d; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;\">Eligible</span>';\n      } else if (ratePercentage >= 75) {\n        statusBadge = '<span style=\"background-color: #fef9c3; color: #a16207; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;\">Borderline</span>';\n      } else {\n        atRiskCount++;\n        statusBadge = '<span style=\"background-color: #fee2e2; color: #b91c1c; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;\">At risk</span>';\n      }\n\n      tableRowsHtml += [\n        '<tr style=\"border-bottom: 1px solid #e2e8f0; font-size: 13px;\">',\n        '  <td style=\"padding: 10px; font-family: monospace;\">' + studentId + '</td>',\n        '  <td style=\"padding: 10px; font-weight: 500;\">' + fullName + '</td>',\n        '  <td style=\"padding: 10px; color: #64748b;\">' + track + '</td>',\n        '  <td style=\"padding: 10px; text-align: center; font-weight: bold;\">' + ratePercentage + '%</td>',\n        '  <td style=\"padding: 10px; text-align: center;\">' + statusBadge + '</td>',\n        '</tr>'\n      ].join('\\n');\n    }\n\n    // Single atomic batch write for all attendance rates (Column J, Row 2 onwards)\n    sheet.getRange(2, 10, attendanceRateUpdates.length, 1).setValues(attendanceRateUpdates);\n    console.log('Updated attendance rate for ' + attendanceRateUpdates.length + ' students.');\n\n    const averageCohortRate = Math.round(cumulativeRate / totalStudents);\n    const emailSubject = 'Attendance Audit Digest: ' + averageCohortRate + '% Cohort Avg | GDG Workspace Training';\n    const htmlReport = [\n      '<div style=\"font-family: Figtree, Arial, sans-serif; max-width: 650px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; background-color: #ffffff;\">',\n      '  <div style=\"background-color: #02569B; color: #ffffff; padding: 20px;\">',\n      '    <h2 style=\"margin: 0; font-size: 20px;\">Student attendance & progression audit</h2>',\n      '    <p style=\"margin: 6px 0 0 0; font-size: 13px; opacity: 0.9;\">GDG - Google Workspace Training (Day V audit)</p>',\n      '  </div>',\n      '  <div style=\"padding: 20px; color: #1e293b;\">',\n      '    <div style=\"display: table; width: 100%; margin-bottom: 20px;\">',\n      '      <div style=\"display: table-cell; width: 25%; text-align: center; padding: 12px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;\">',\n      '        <div style=\"font-size: 22px; font-weight: bold; color: #02569B;\">' + totalStudents + '</div>',\n      '        <div style=\"font-size: 11px; color: #64748b;\">Total cohort</div>',\n      '      </div>',\n      '      <div style=\"display: table-cell; width: 25%; text-align: center; padding: 12px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;\">',\n      '        <div style=\"font-size: 22px; font-weight: bold; color: #0284c7;\">' + averageCohortRate + '%</div>',\n      '        <div style=\"font-size: 11px; color: #64748b;\">Average rate</div>',\n      '      </div>',\n      '      <div style=\"display: table-cell; width: 25%; text-align: center; padding: 12px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;\">',\n      '        <div style=\"font-size: 22px; font-weight: bold; color: #15803d;\">' + eligibleCount + '</div>',\n      '        <div style=\"font-size: 11px; color: #64748b;\">Certificate ready</div>',\n      '      </div>',\n      '      <div style=\"display: table-cell; width: 25%; text-align: center; padding: 12px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;\">',\n      '        <div style=\"font-size: 22px; font-weight: bold; color: #b91c1c;\">' + atRiskCount + '</div>',\n      '        <div style=\"font-size: 11px; color: #64748b;\">At risk (&lt;75%)</div>',\n      '      </div>',\n      '    </div>',\n      '    <table style=\"width: 100%; border-collapse: collapse; margin-top: 10px;\">',\n      '      <thead>',\n      '        <tr style=\"background-color: #f1f5f9; text-align: left; font-size: 12px; color: #475569;\">',\n      '          <th style=\"padding: 10px;\">ID</th>',\n      '          <th style=\"padding: 10px;\">Student name</th>',\n      '          <th style=\"padding: 10px;\">Track</th>',\n      '          <th style=\"padding: 10px; text-align: center;\">Rate</th>',\n      '          <th style=\"padding: 10px; text-align: center;\">Status</th>',\n      '        </tr>',\n      '      </thead>',\n      '      <tbody>',\n      tableRowsHtml,\n      '      </tbody>',\n      '    </table>',\n      '  </div>',\n      '</div>'\n    ].join('\\n');\n\n    GmailApp.sendEmail(adminEmail, emailSubject, 'Cohort Attendance Audit Completed: ' + averageCohortRate + '% Average.', {\n      htmlBody: htmlReport,\n      name: 'GDG Attendance Auditor'\n    });\n\n    console.log('Audit digest sent to instructor at: ' + adminEmail);\n  } catch (err) {\n    console.error('Error in auditStudentAttendanceAndNotify: ' + err.message);\n  }\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Execution & Results Verification</h3>        <p>
                            Click <strong>Run</strong> (function <code>auditStudentAttendanceAndNotify</code>). Return to your Google Sheet: Column J (<em>Attendance Rate</em>) is now populated with percentages (e.g. 100%, 80%, 60%). Next, check your Gmail inbox: you will find the complete attendance digest with the KPI breakdown.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Exécution & Vérification des Résultats</h3>        <p>
                            Cliquez sur <strong>Exécuter</strong> (fonction <code>auditStudentAttendanceAndNotify</code>). Ouvrez votre Google Sheet : la colonne J (<em>Attendance Rate</em>) est désormais remplie avec les pourcentages calculés. Ouvrez ensuite votre boîte Gmail : vous y trouverez le rapport d&apos;audit complet avec les indicateurs visuels.
                        </p>
      </div>
    </>
  );
}

function Step5() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. The Operational Challenge: Industrializing Certificate Delivery</h3>        <p>
                            Manually designing certificates in raster graphic editors for dozens or hundreds of graduates takes hours and produces low-resolution images that blur when printed.
                        </p>        <p>
                            Let&apos;s trace how Google Slides acts as a high-precision vector layout engine through 6 incremental steps.
                        </p>        <h4>Step 5.1: Filtering Candidates Eligible for Graduation</h4>        <p>
                            When a script writes <code>&apos;80%&apos;</code> into Google Sheets, Sheets stores it as the decimal number <code>0.8</code>. Using our shared <code>parseAttendanceRate_()</code> helper from <code>Code.gs</code> normalizes both <code>0.8</code> decimals and <code>&apos;80%&apos;</code> strings before checking <code>&gt;= 80</code> and verifying Column L is not already <code>ISSUED</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Le Défi Opérationnel : Industrialisation de la Remise des Certificats</h3>        <p>
                            Créer des diplômes manuellement dans des éditeurs graphiques matriciels pour des dizaines ou centaines d&apos;étudiants prend des heures et génère des images floues à l&apos;impression.
                        </p>        <p>
                            Voyons comment Google Slides opère comme un moteur de mise en page vectorielle de haute précision en 6 étapes pas à pas.
                        </p>        <h4>Étape 5.1 : Filtrage des Candidats Éligibles</h4>        <p>
                            Lorsque Google Sheets reçoit <code>&apos;80%&apos;</code> via <code>setValues()</code>, il le convertit en nombre décimal <code>0.8</code>. Notre utilitaire partagé <code>parseAttendanceRate_()</code> (défini dans <code>Code.gs</code>) normalise aussi bien les décimaux <code>0..1</code> que les chaînes <code>&apos;80%&apos;</code> avant de tester <code>&gt;= 80</code> et de vérifier que la colonne L n&apos;est pas déjà <code>ISSUED</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step5_1_FilterCandidates.gs"}
        lang={"JAVASCRIPT"}
        code={"// 1. Normalize percentage cells (Google Sheets stores '80%' as 0.8)\nconst rateNumber = parseAttendanceRate_(row[9]);\nconst certificateStatus = row[11];\n\nif (rateNumber >= 80 && certificateStatus !== 'ISSUED') {\n  console.log('Generating certificate for eligible student: ' + fullName + ' (' + studentId + ')...');\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 5.2: Cryptographic-Style Verification ID Generation</h4>        <p>
                            We generate a unique document tracking hash using <code>Utilities.getUuid()</code> to stamp each certificate with a verification code (e.g. <code>GW-2026-A1B2C3D4</code>).
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 5.2 : Génération de l&apos;Identifiant Unique de Traçabilité</h4>        <p>
                            Nous générons un identifiant de contrôle unique à l&apos;aide de <code>Utilities.getUuid()</code> pour apposer un code d&apos;authentification sur chaque attestation (ex : <code>GW-2026-A1B2C3D4</code>).
                        </p>
      </div>
      <CodeWindow
        filename={"Step5_2_UniqueId.gs"}
        lang={"JAVASCRIPT"}
        code={"// 2. Generate a unique cryptographic verification identifier\nconst uniqueVerificationId = 'GW-2026-' + Utilities.getUuid().substring(0, 8).toUpperCase();\nconsole.log('Assigned verification code: ' + uniqueVerificationId);"}
      />
      <div className={"lang-en"}>
        <h4>Step 5.3: Presentation Duplication for Safe Concurrency</h4>        <p>
                            Editing the master template directly would overwrite placeholder tokens and create race conditions. Instead, we duplicate the template presentation for each graduate using <code>templateFile.makeCopy()</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 5.3 : Duplication Isolée du Modèle de Présentation</h4>        <p>
                            Modifier directement le modèle maître écraserait les balises de fusion pour les étudiants suivants. Nous créons donc une copie temporaire pour chaque élève avec <code>templateFile.makeCopy()</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step5_3_SlideDuplication.gs"}
        lang={"JAVASCRIPT"}
        code={"// 3. Duplicate template presentation to isolate concurrent edits\nconst tempPresentationName = 'Temp_Cert_' + studentId;\nconst tempPresentationFile = templateFile.makeCopy(tempPresentationName, certsFolder);\nconst tempPresentation = SlidesApp.openById(tempPresentationFile.getId());\nconst targetSlide = tempPresentation.getSlides()[0];"}
      />
      <div className={"lang-en"}>
        <h4>Step 5.4: Vector Token Replacement & PDF Conversion</h4>        <p>
                            We call <code>targetSlide.replaceAllText()</code> for each token (<code>{"{"}{"{"}NAME{"}"}{"}"}</code>, <code>{"{"}{"{"}TRACK{"}"}{"}"}</code>, <code>{"{"}{"{"}DATE{"}"}{"}"}</code>, <code>{"{"}{"{"}CERT_ID{"}"}{"}"}</code>), flush with <code>saveAndClose()</code>, and convert the presentation into a vector PDF blob via <code>getAs(MimeType.PDF)</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 5.4 : Substitution Vectorielle des Balises et Conversion PDF</h4>        <p>
                            Nous invoquons <code>targetSlide.replaceAllText()</code> pour chaque balise (<code>{"{"}{"{"}NAME{"}"}{"}"}</code>, <code>{"{"}{"{"}TRACK{"}"}{"}"}</code>, etc.), enregistrons les modifications avec <code>saveAndClose()</code> et extrayons le document sous forme de flux PDF vectoriel via <code>getAs(MimeType.PDF)</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step5_4_ReplaceAndPdf.gs"}
        lang={"JAVASCRIPT"}
        code={"// 4. Perform vector text substitutions and export to high-resolution PDF\ntargetSlide.replaceAllText('{{NAME}}', fullName);\ntargetSlide.replaceAllText('{{TRACK}}', track);\ntargetSlide.replaceAllText('{{DATE}}', todayFormatted);\ntargetSlide.replaceAllText('{{CERT_ID}}', uniqueVerificationId);\n\ntempPresentation.saveAndClose();\n\n// Export as PDF blob\nconst pdfBlob = tempPresentationFile.getAs(MimeType.PDF);\npdfBlob.setName('Certificate_' + studentId + '_' + fullName.replace(/\\s+/g, '_') + '.pdf');"}
      />
      <div className={"lang-en"}>
        <h4>Step 5.5: Storing PDF in Drive & Immediate Email Dispatch</h4>        <p>
                            We save the PDF in the <code>Issued_Certificates_PDF</code> folder, record its public link and <code>ISSUED</code> status in the Sheet, and email the graduate with the PDF attached.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 5.5 : Archivage Drive et Expédition Instantanée par Email</h4>        <p>
                            Nous enregistrons le PDF dans le dossier <code>Issued_Certificates_PDF</code>, inscrivons le lien et le statut <code>ISSUED</code> dans le Sheet, et expédions le courriel de félicitations avec la pièce jointe.
                        </p>
      </div>
      <CodeWindow
        filename={"Step5_5_DriveAndEmail.gs"}
        lang={"JAVASCRIPT"}
        code={"// 5. Store PDF in Drive, email graduate, and checkpoint status+URL in one setValues() call\nconst finalPdfFile = certsFolder.createFile(pdfBlob);\nfinalPdfFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);\nconst pdfUrl = finalPdfFile.getUrl();\n\nGmailApp.sendEmail(email, 'Congratulations ' + fullName + ': Your GDG Certificate is Ready', 'Your certificate is attached.', {\n  htmlBody: emailBody,\n  attachments: [pdfBlob],\n  name: 'GDG Certification Office'\n});\n\n// Checkpoint immediately after delivery so a 6-minute execution timeout never sends duplicates on retry\nsheet.getRange(i + 1, 12, 1, 2).setValues([['ISSUED', pdfUrl]]);\nSpreadsheetApp.flush();"}
      />
      <div className={"lang-en"}>
        <h4>Step 5.6: Temporary File Housekeeping</h4>        <p>
                            After exporting the PDF, the temporary Google Slides copy is sent to the trash with <code>tempPresentationFile.setTrashed(true)</code> to keep Drive storage clean.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 5.6 : Purge des Fichiers Temporaires</h4>        <p>
                            Une fois le PDF produit, la présentation Google Slides temporaire est supprimée avec <code>setTrashed(true)</code> afin de ne pas encombrer l&apos;espace Drive.
                        </p>
      </div>
      <CodeWindow
        filename={"Step5_6_Cleanup.gs"}
        lang={"JAVASCRIPT"}
        code={"// 6. Delete temporary Google Slides working copy to keep Drive clean\ntempPresentationFile.setTrashed(true);"}
      />
      <div className={"lang-en"}>
        <h3>2. The Complete Certificate Factory Script</h3>        <p>
                            Create a new script file in your project named <code>Practice4_CertificateFactory.gs</code>, paste the code below, and save:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Le Script Complet de l&apos;Usine d&apos;E-Certificats</h3>        <p>
                            Créez un nouveau fichier de script nommé <code>Practice4_CertificateFactory.gs</code>, collez le code ci-dessous et enregistrez :
                        </p>
      </div>
      <CodeWindow
        filename={"Practice4_CertificateFactory.gs (Complete Script)"}
        lang={"JAVASCRIPT"}
        code={"/**\n * Practice 4: Vector E-Certificate Factory & PDF Dispatch\n * Services: SlidesApp + DriveApp + GmailApp + SpreadsheetApp\n * Uses shared `escapeHtml_()` and `parseAttendanceRate_()` from Code.gs.\n * Author: Georges Byona (@glosings0n)\n */\n\nfunction generateAndDeliverECertificates() {\n  try {\n    const props = PropertiesService.getScriptProperties();\n    const spreadsheetId = props.getProperty('SPREADSHEET_ID');\n    const templateId = props.getProperty('SLIDES_TEMPLATE_ID');\n    const workshopFolderId = props.getProperty('WORKSHOP_FOLDER_ID');\n\n    if (!spreadsheetId || !templateId || !workshopFolderId) {\n      throw new Error('Required IDs missing from ScriptProperties. Run setupWorkshopEnvironment first.');\n    }\n\n    const workshopFolder = DriveApp.getFolderById(workshopFolderId);\n    const certFolderName = 'Issued_Certificates_PDF';\n    const subFolders = workshopFolder.getFoldersByName(certFolderName);\n    let certsFolder;\n    if (subFolders.hasNext()) {\n      certsFolder = subFolders.next();\n    } else {\n      certsFolder = workshopFolder.createFolder(certFolderName);\n      certsFolder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);\n    }\n\n    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Attendance_Master');\n    const data = sheet.getDataRange().getValues();\n    const templateFile = DriveApp.getFileById(templateId);\n    const todayFormatted = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'MMMM dd, yyyy');\n\n    let issuedCount = 0;\n\n    for (let i = 1; i < data.length; i++) {\n      const row = data[i];\n      const studentId = String(row[0]);\n      const fullName = String(row[1]);\n      const email = String(row[2]);\n      const track = String(row[3]);\n      const rateNumber = parseAttendanceRate_(row[9]);\n      const certificateStatus = row[11];\n\n      if (rateNumber >= 80 && certificateStatus !== 'ISSUED' && email.includes('@')) {\n        const uniqueVerificationId = 'GW-2026-' + Utilities.getUuid().substring(0, 8).toUpperCase();\n\n        // 1. Duplicate Slide template to isolate edits\n        const tempPresentationFile = templateFile.makeCopy('Temp_Cert_' + studentId, certsFolder);\n        const tempPresentation = SlidesApp.openById(tempPresentationFile.getId());\n        const targetSlide = tempPresentation.getSlides()[0];\n\n        // 2. Replace tokens and export PDF\n        targetSlide.replaceAllText('{{NAME}}', fullName);\n        targetSlide.replaceAllText('{{TRACK}}', track);\n        targetSlide.replaceAllText('{{DATE}}', todayFormatted);\n        targetSlide.replaceAllText('{{CERT_ID}}', uniqueVerificationId);\n        tempPresentation.saveAndClose();\n\n        const pdfBlob = tempPresentationFile.getAs(MimeType.PDF);\n        pdfBlob.setName('Certificate_' + studentId + '_' + fullName.replace(/\\s+/g, '_') + '.pdf');\n\n        // 3. Save PDF & trash temporary Slide copy\n        const finalPdfFile = certsFolder.createFile(pdfBlob);\n        finalPdfFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);\n        const pdfUrl = finalPdfFile.getUrl();\n        tempPresentationFile.setTrashed(true);\n\n        // 4. Send certificate email\n        const safeName = escapeHtml_(fullName);\n        const emailSubject = 'Congratulations ' + fullName + ': Your GDG Workspace Certificate is Ready';\n        const emailBody = [\n          '<div style=\"font-family: Figtree, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 8px; padding: 24px; color: #1e293b;\">',\n          '  <h2 style=\"color: #02569B; margin-top: 0;\">Certificate of Achievement ready</h2>',\n          '  <p>Dear <strong>' + safeName + '</strong>,</p>',\n          '  <p>Congratulations on completing the 5-day curriculum of <strong>GDG - Google Workspace Training</strong> with an attendance rate of <strong>' + rateNumber + '%</strong>.</p>',\n          '  <p>Your verified certificate is attached in PDF format.<br><strong>Verification ID:</strong> <code style=\"background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px;\">' + uniqueVerificationId + '</code></p>',\n          '  <p>View or download on Google Drive:<br><a href=\"' + pdfUrl + '\" style=\"display: inline-block; margin-top: 12px; background-color: #00B0FF; color: #070a13; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: bold;\">View PDF</a></p>',\n          '  <hr style=\"border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;\" />',\n          '  <p style=\"font-size: 12px; color: #64748b;\">GDG Afrique Francophone | GDG Pointe-Noire | GDG on Campus CUEA.<br>Powered by MusanTek & FlutterFire Summer Camp.</p>',\n          '</div>'\n        ].join('\\n');\n\n        GmailApp.sendEmail(email, emailSubject, 'Congratulations ' + fullName + '! Your certificate is attached.', {\n          htmlBody: emailBody,\n          attachments: [pdfBlob],\n          name: 'GDG Certification Office'\n        });\n\n        // 5. Checkpoint status + URL atomically per delivered graduate (idempotent on timeout)\n        sheet.getRange(i + 1, 12, 1, 2).setValues([['ISSUED', pdfUrl]]);\n        SpreadsheetApp.flush();\n        issuedCount++;\n      }\n    }\n\n    console.log('=== CERTIFICATE RUN COMPLETED ===');\n    console.log('Total certificates issued: ' + issuedCount);\n  } catch (err) {\n    console.error('Error in generateAndDeliverECertificates: ' + err.message);\n  }\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Execution & Verification</h3>        <p>
                            Click <strong>Run</strong> (function <code>generateAndDeliverECertificates</code>). Return to your Google Drive folder: you will discover the sub-folder <code>Issued_Certificates_PDF</code> populated with crisp PDF certificates for all students who met the 80% threshold.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Exécution & Contrôle Documentaire</h3>        <p>
                            Cliquez sur <strong>Exécuter</strong> (fonction <code>generateAndDeliverECertificates</code>). Ouvrez votre dossier Google Drive : vous y découvrirez le sous-dossier <code>Issued_Certificates_PDF</code> rempli avec les diplômes PDF vectoriels de tous les lauréats ayant validé au moins 80% d&apos;assiduité.
                        </p>
      </div>
    </>
  );
}

function Step6() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. The Operational Challenge: Scheduling Remedial Sessions</h3>        <p>
                            When attendance drops below 75%, students need personalized academic coaching. Coordinating multiple calendars manually takes excessive administrative effort.
                        </p>        <p>
                            Let&apos;s examine the 4-step algorithm that automatically books sequential mentoring slots in Google Calendar.
                        </p>        <h4>Step 6.1: Identifying Students Requiring Remediation</h4>        <p>
                            The script inspects both the attendance rate (&lt; 75%) and the exam score (&lt; 70) to identify participants needing 1-on-1 assistance.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Le Défi Opérationnel : Organisation des Sessions de Rattrapage</h3>        <p>
                            Lorsqu&apos;un élève descend sous 75% d&apos;assiduité, un soutien personnalisé s&apos;impose. Convenir manuellement d&apos;un créneau avec chaque élève engendre des frottements d&apos;agenda considérables.
                        </p>        <p>
                            Examinons l&apos;algorithme en 4 étapes qui planifie automatiquement des créneaux de soutien consécutifs dans Google Calendar.
                        </p>        <h4>Étape 6.1 : Détection des Élèves en Besoin de Soutien</h4>        <p>
                            Le script croise le taux d&apos;assiduité (&lt; 75%) et la note d&apos;examen (&lt; 70) pour cibler les profils nécessitant un accompagnement.
                        </p>
      </div>
      <CodeWindow
        filename={"Step6_1_IdentifyNeed.gs"}
        lang={"JAVASCRIPT"}
        code={"// 1. Identify students requiring academic remediation\nconst rateNumber = parseAttendanceRate_(row[9]);\nconst examScore = parseInt(row[10], 10) || 0;\n\nif (rateNumber < 75 || examScore < 70) {\n  console.log('Remedial review required for: ' + fullName + ' (' + email + ')');\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 6.2: Allocating Non-Overlapping Time Slots</h4>        <p>
                            We initialize a base time (tomorrow at 14:00) and allocate 30-minute appointment windows with 10-minute breaks between sessions (<code>slotOffsetMinutes += 40</code>).
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 6.2 : Allocation de Créneaux Non Chevauchants</h4>        <p>
                            Nous définissons une heure de départ (demain à 14h00) et attribuons des plages de 30 minutes espacées de 10 minutes de pause (<code>slotOffsetMinutes += 40</code>).
                        </p>
      </div>
      <CodeWindow
        filename={"Step6_2_TimeSlotAlgorithm.gs"}
        lang={"JAVASCRIPT"}
        code={"// 2. Compute non-overlapping 30-minute meeting slots starting tomorrow at 14:00\nconst baseDate = new Date();\nbaseDate.setDate(baseDate.getDate() + 1); // Tomorrow\nbaseDate.setHours(14, 0, 0, 0); // 2:00 PM\n\nconst slotStart = new Date(baseDate.getTime() + slotOffsetMinutes * 60000);\nconst slotEnd = new Date(slotStart.getTime() + 30 * 60000); // 30-minute duration\n\nslotOffsetMinutes += 40; // 30 min session + 10 min break"}
      />
      <div className={"lang-en"}>
        <h4>Step 6.3: Booking Calendar Events & Sending Guest Invitations</h4>        <p>
                            <strong>Critical API distinction:</strong> Built-in <code>CalendarApp.createEvent()</code> does <strong>not</strong> attach Google Meet links. Enable <strong>Services (+) &gt; Google Calendar API (v3)</strong> and call <code>{"Calendar.Events.insert(eventResource, 'primary', { conferenceDataVersion: 1, sendUpdates: 'all' })"}</code> with <code>conferenceData.createRequest</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 6.3 : Réservation de l&apos;événement et envoi des invitations</h4>        <p>
                            <strong>Distinction API essentielle :</strong> Le service intégré <code>CalendarApp.createEvent()</code> ne génère <strong>pas</strong> de lien Google Meet. Activez <strong>Services (+) &gt; Google Calendar API (v3)</strong> et utilisez <code>{"Calendar.Events.insert(eventResource, 'primary', { conferenceDataVersion: 1, sendUpdates: 'all' })"}</code> avec <code>conferenceData.createRequest</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step6_3_CreateEvent.gs"}
        lang={"JAVASCRIPT"}
        code={"// Prerequisite: Enable Advanced Service \"Google Calendar API\" (Services + > Google Calendar API)\nconst timeZone = Session.getScriptTimeZone();\nconst eventResource = {\n  summary: 'Office Hours: 1-on-1 Mentoring | ' + fullName + ' (' + studentId + ')',\n  description: [\n    'Hello ' + fullName + ',',\n    '',\n    'You have been scheduled for a 1-on-1 review session for GDG - Google Workspace Training (' + track + ').',\n    'Format: 30 minutes via Google Meet',\n    'Instructor: Georges Byona (@glosings0n)'\n  ].join('\\n'),\n  start: { dateTime: slotStart.toISOString(), timeZone: timeZone },\n  end: { dateTime: slotEnd.toISOString(), timeZone: timeZone },\n  attendees: [{ email: email }],\n  colorId: '7',\n  conferenceData: {\n    createRequest: {\n      requestId: Utilities.getUuid(),\n      conferenceSolutionKey: { type: 'hangoutsMeet' }\n    }\n  }\n};\n\nconst createdEvent = Calendar.Events.insert(eventResource, 'primary', {\n  conferenceDataVersion: 1,\n  sendUpdates: 'all'\n});"}
      />
      <div className={"lang-en"}>
        <h4>Step 6.4: Visual Tagging & Google Meet Link Injection</h4>        <p>
                            Passing <code>{"colorId: '7'"}</code> (Peacock/Cyan in Calendar API v3) and reading <code>createdEvent.hangoutLink</code> logs the real Google Meet URL returned by Google Calendar.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 6.4 : Marquage Visuel et Lien de Visioconférence Google Meet</h4>        <p>
                            Le champ <code>{"colorId: '7'"}</code> (cyan dans Calendar API v3) marque visuellement le créneau et <code>createdEvent.hangoutLink</code> retourne la véritable URL Google Meet générée.
                        </p>
      </div>
      <CodeWindow
        filename={"Step6_4_ColorAndMeet.gs"}
        lang={"JAVASCRIPT"}
        code={"// 4. Log the real Google Meet video link returned by Calendar API v3\nconsole.log('Booked office hours for ' + fullName + ' | Meet URL: ' + (createdEvent.hangoutLink || 'pending'));"}
      />
      <div className={"lang-en"}>
        <h3>2. The Complete Mentoring Scheduling Script</h3>        <p>
                            Create a new script file in your project named <code>Practice5_CalendarMeet.gs</code>, paste the code below, and save:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Le Script Complet de Planification de Mentorat</h3>        <p>
                            Créez un nouveau fichier de script nommé <code>Practice5_CalendarMeet.gs</code>, collez le code ci-dessous et enregistrez :
                        </p>
      </div>
      <CodeWindow
        filename={"Practice5_CalendarMeet.gs (Complete Script)"}
        lang={"JAVASCRIPT"}
        code={"/**\n * Practice 5: Schedule Mentoring Office Hours with Real Google Meet Links\n * Services: Advanced Google Calendar API v3 + SpreadsheetApp\n * Prerequisite: Enable \"Google Calendar API\" under Services (+) in Apps Script.\n * Uses shared `parseAttendanceRate_()` defined in Code.gs.\n * Author: Georges Byona (@glosings0n)\n */\n\nfunction scheduleMentoringSessionsWithMeet() {\n  try {\n    const props = PropertiesService.getScriptProperties();\n    const spreadsheetId = props.getProperty('SPREADSHEET_ID');\n    if (!spreadsheetId) {\n      throw new Error('SPREADSHEET_ID missing from ScriptProperties.');\n    }\n\n    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Attendance_Master');\n    const data = sheet.getDataRange().getValues();\n    const timeZone = Session.getScriptTimeZone();\n\n    const baseDate = new Date();\n    baseDate.setDate(baseDate.getDate() + 1);\n    baseDate.setHours(14, 0, 0, 0);\n\n    let slotOffsetMinutes = 0;\n    let scheduledCount = 0;\n\n    for (let i = 1; i < data.length; i++) {\n      const row = data[i];\n      const studentId = String(row[0]);\n      const fullName = String(row[1]);\n      const email = String(row[2]);\n      const track = String(row[3]);\n      const rateNumber = parseAttendanceRate_(row[9]);\n      const examScore = parseInt(row[10], 10) || 0;\n\n      if (!email || !email.includes('@')) continue;\n\n      if (rateNumber < 75 || examScore < 70) {\n        const slotStart = new Date(baseDate.getTime() + slotOffsetMinutes * 60000);\n        const slotEnd = new Date(slotStart.getTime() + 30 * 60000);\n\n        const eventResource = {\n          summary: 'Office Hours: 1-on-1 Mentoring | ' + fullName + ' (' + studentId + ')',\n          description: [\n            'Hello ' + fullName + ',',\n            '',\n            'You have been scheduled for a personalized 1-on-1 review session for GDG - Google Workspace Training (' + track + ').',\n            'We will review missed sessions and finalize your Day V Google Apps Script project.',\n            '',\n            'Format: 30 minutes via Google Meet',\n            'Instructor: Georges Byona (@glosings0n)'\n          ].join('\\n'),\n          start: { dateTime: slotStart.toISOString(), timeZone: timeZone },\n          end: { dateTime: slotEnd.toISOString(), timeZone: timeZone },\n          attendees: [{ email: email }],\n          colorId: '7',\n          conferenceData: {\n            createRequest: {\n              requestId: Utilities.getUuid(),\n              conferenceSolutionKey: { type: 'hangoutsMeet' }\n            }\n          }\n        };\n\n        const createdEvent = Calendar.Events.insert(eventResource, 'primary', {\n          conferenceDataVersion: 1,\n          sendUpdates: 'all'\n        });\n\n        console.log(\n          'Scheduled office hours for ' + fullName + ' (' + email + ') | Meet: ' +\n          (createdEvent.hangoutLink || 'generated asynchronously')\n        );\n\n        slotOffsetMinutes += 40;\n        scheduledCount++;\n      }\n    }\n\n    console.log('=== CALENDAR API V3 SCHEDULING COMPLETE ===');\n    console.log('Total remedial sessions booked: ' + scheduledCount);\n  } catch (err) {\n    console.error('Error in scheduleMentoringSessionsWithMeet: ' + err.message);\n  }\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Execution & Calendar Verification</h3>        <p>
                            Click <strong>Run</strong> (function <code>scheduleMentoringSessionsWithMeet</code>). Open <a href={"https://calendar.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>calendar.google.com</a>: navigate to tomorrow at 14:00, and observe the scheduled 30-minute 1-on-1 review meetings complete with student guests and Google Meet video conference links.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Exécution & Contrôle dans Google Calendar</h3>        <p>
                            Cliquez sur <strong>Exécuter</strong> (fonction <code>scheduleMentoringSessionsWithMeet</code>). Rendez-vous sur <a href={"https://calendar.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>calendar.google.com</a> : observez dès demain à 14h00 les séances de 30 minutes créées avec les invitations étudiants et liens de visioconférence Google Meet.
                        </p>
      </div>
    </>
  );
}

function Step7() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. The Operational Challenge: Assembling Formal Retrospectives</h3>        <p>
                            Following any intensive bootcamp, organizers must compile and submit a formal retrospective document to community sponsors and university partners. Doing this manually in word processors is tedious and delays event reporting.
                        </p>        <p>
                            Let&apos;s walk through the 4 algorithmic steps to programmatically generate an executive Google Doc and export an archival PDF copy.
                        </p>        <h4>Step 7.1: Google Doc Instantiation & Folder Relocation</h4>        <p>
                            We call <code>DocumentApp.create()</code> and immediately relocate the file into our dedicated workshop folder via <code>DriveApp</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Le Défi Opérationnel : Rédaction du Bilan Officiel</h3>        <p>
                            À l&apos;issue du camp, l&apos;équipe organisatrice doit remettre un rapport officiel aux partenaires institutionnels et sponsors. Rédiger ce document à la main après 5 jours d&apos;ateliers est fastidieux.
                        </p>        <p>
                            Voyons les 4 étapes de l&apos;algorithme qui génère automatiquement ce rapport exécutif dans Google Docs et produit sa copie PDF.
                        </p>        <h4>Étape 7.1 : Création du Document et Rangement dans le Dossier</h4>        <p>
                            Nous invoquons <code>DocumentApp.create()</code> et déplaçons immédiatement la référence du document dans notre dossier Drive de formation.
                        </p>
      </div>
      <CodeWindow
        filename={"Step7_1_CreateDoc.gs"}
        lang={"JAVASCRIPT"}
        code={"// 1. Instantiate the Google Doc and move it into the workshop folder\nconst docTitle = 'GDG_Workspace_Training_2026_Final_Report';\nconst doc = DocumentApp.create(docTitle);\nconst docFile = DriveApp.getFileById(doc.getId());\n\nconst workshopFolder = DriveApp.getFolderById(workshopFolderId);\ndocFile.moveTo(workshopFolder);"}
      />
      <div className={"lang-en"}>
        <h4>Step 7.2: Typography, Header & Dynamic Page Numbering</h4>        <p>
                            We configure running page headers and footers via <code>editAsText()</code> (text styling methods live on <code>Text</code>, not on <code>Paragraph</code>) and <code>appendText()</code>. Note: Google Docs Apps Script does not expose a native programmatic page-number method (Google Issue Tracker #36755897); if you require automatic page numbers, copy a pre-formatted Google Doc template via <code>makeCopy()</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 7.2 : Typographie Figtree, En-tête et Pagination Dynamique</h4>        <p>
                            Nous configurons l&apos;en-tête et le pied de page via <code>editAsText()</code> (les méthodes de police appartiennent à <code>Text</code>, pas à <code>Paragraph</code>) et <code>appendText()</code>. À noter : <code>DocumentApp</code> ne propose pas d&apos;API native de numérotation de pages (Google Issue Tracker #36755897) ; pour une pagination dynamique, dupliquez un modèle Google Doc pré-paginé via <code>makeCopy()</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step7_2_HeaderFooter.gs"}
        lang={"JAVASCRIPT"}
        code={"// 2. Configure header and footer using real DocumentApp Text APIs (`editAsText()` + `appendText()`)\nconst header = doc.addHeader();\nconst headerP = header.appendParagraph('GDG - Google Workspace Training 2026 | Official Retrospective');\nheaderP.setAlignment(DocumentApp.HorizontalAlignment.RIGHT);\nheaderP.editAsText().setFontFamily('Figtree').setFontSize(9).setForegroundColor('#64748b');\n\nconst footer = doc.addFooter();\nconst footerP = footer.appendParagraph('Official Report');\nfooterP.appendText(' | Author: Georges Byona (@glosings0n)');\nfooterP.setAlignment(DocumentApp.HorizontalAlignment.CENTER);\nfooterP.editAsText().setFontFamily('Figtree').setFontSize(9).setForegroundColor('#94a3b8');"}
      />
      <div className={"lang-en"}>
        <h4>Step 7.3: Styled Headings, Paragraphs & KPI Metrics Table</h4>        <p>
                            We append formatted headings and compute aggregate cohort metrics, displaying them in a styled table with solid blue header styling (<code>#02569B</code>).
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 7.3 : Titres Hiérarchisés et Tableau de KPIs Stylisé</h4>        <p>
                            Nous générons les paragraphes de synthèse et calculons les métriques globales affichées dans un tableau formatté avec en-tête bleu de marque (<code>#02569B</code>).
                        </p>
      </div>
      <CodeWindow
        filename={"Step7_3_HeadingsAndTable.gs"}
        lang={"JAVASCRIPT"}
        code={"// 3. Append styled headings, summary paragraphs, and KPI table using `editAsText()`\nconst body = doc.getBody();\n\nconst titleP = body.appendParagraph('Executive Summary & Evaluation Report');\ntitleP.setHeading(DocumentApp.ParagraphHeading.HEADING1);\ntitleP.editAsText().setFontFamily('Figtree').setFontSize(22).setBold(true).setForegroundColor('#02569B');\n\nconst introP = body.appendParagraph(\n  'This document summarizes the outcomes of the 5-Day Google Workspace Training curriculum ' +\n  'delivered across GDG Afrique Francophone, GDG Pointe-Noire (Congo-Brazzaville), and GDG on Campus CUEA (Nairobi, Kenya).'\n);\nintroP.setLineSpacing(1.3);\nintroP.editAsText().setFontFamily('Figtree').setFontSize(11);\n\nconst tableData = [\n  ['Evaluation Metric', 'Recorded Value', 'Benchmark Target', 'Compliance Status'],\n  ['Total Enrolled Participants', String(total), '>= 8 per session', 'Optimal'],\n  ['Average Examination Score', avgScore + '/100', '>= 75/100', avgScore >= 75 ? 'Surpassed' : 'Needs review'],\n  ['Graduation & E-Certificate Rate', certPercentage + '% (' + certified + '/' + total + ')', '>= 70%', 'Achieved']\n];\n\nconst table = body.appendTable(tableData);\nconst headerRow = table.getRow(0);\nfor (let c = 0; c < 4; c++) {\n  headerRow.getCell(c).setBackgroundColor('#02569B');\n  headerRow.getCell(c).editAsText().setFontFamily('Figtree').setForegroundColor('#FFFFFF').setBold(true);\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 7.4: Archival PDF Export & Granular Drive Permissions</h4>        <p>
                            We close the document, convert it to a PDF blob (<code>getAs(MimeType.PDF)</code>), archive it in Google Drive, and assign view-only link sharing permissions.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 7.4 : Archivage PDF et Gouvernance des Droits Drive</h4>        <p>
                            Nous enregistrons le document, l&apos;exportons au format PDF (<code>getAs(MimeType.PDF)</code>), l&apos;archivons dans Drive et configurons les droits de consultation en lecture seule.
                        </p>
      </div>
      <CodeWindow
        filename={"Step7_4_PdfAndSharing.gs"}
        lang={"JAVASCRIPT"}
        code={"// 4. Export static PDF archive and configure Drive sharing governance\ndoc.saveAndClose();\n\nconst pdfBlob = docFile.getAs(MimeType.PDF);\npdfBlob.setName(docTitle + '.pdf');\nconst pdfFile = workshopFolder.createFile(pdfBlob);\n\n// Make files accessible via link while protecting edit permissions\ndocFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);\npdfFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);\n\nconsole.log('Archived PDF Report URL: ' + pdfFile.getUrl());"}
      />
      <div className={"lang-en"}>
        <h3>2. The Complete Evaluation Doc Script</h3>        <p>
                            Create a new script file in your project named <code>Practice6_DocsReport.gs</code>, paste the code below, and save:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Le Script Complet de Rapport Google Docs</h3>        <p>
                            Créez un nouveau fichier de script nommé <code>Practice6_DocsReport.gs</code>, collez le code ci-dessous et enregistrez :
                        </p>
      </div>
      <CodeWindow
        filename={"Practice6_DocsReport.gs (Complete Script)"}
        lang={"JAVASCRIPT"}
        code={"/**\n * Practice 6: Programmatic Workshop Evaluation Doc & Drive Sharing\n * Services: DocumentApp + DriveApp + SpreadsheetApp\n * Author: Georges Byona (@glosings0n)\n */\n\nfunction generateWorkshopEvaluationDoc() {\n  try {\n    const props = PropertiesService.getScriptProperties();\n    const spreadsheetId = props.getProperty('SPREADSHEET_ID');\n    const workshopFolderId = props.getProperty('WORKSHOP_FOLDER_ID');\n\n    if (!spreadsheetId || !workshopFolderId) {\n      throw new Error('Required IDs missing from ScriptProperties.');\n    }\n\n    const workshopFolder = DriveApp.getFolderById(workshopFolderId);\n    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Attendance_Master');\n    const data = sheet.getDataRange().getValues();\n\n    const docTitle = 'GDG_Workspace_Training_2026_Final_Report';\n    const doc = DocumentApp.create(docTitle);\n    const docFile = DriveApp.getFileById(doc.getId());\n    docFile.moveTo(workshopFolder);\n\n    const body = doc.getBody();\n\n    // 1. Header & footer (text styling belongs on Text via editAsText())\n    const header = doc.addHeader();\n    const headerP = header.appendParagraph('GDG - Google Workspace Training 2026 | Official Retrospective');\n    headerP.setAlignment(DocumentApp.HorizontalAlignment.RIGHT);\n    headerP.editAsText().setFontFamily('Figtree').setFontSize(9).setForegroundColor('#64748b');\n\n    const footer = doc.addFooter();\n    const footerP = footer.appendParagraph('Official Retrospective');\n    footerP.appendText(' | Author: Georges Byona (@glosings0n)');\n    footerP.setAlignment(DocumentApp.HorizontalAlignment.CENTER);\n    footerP.editAsText().setFontFamily('Figtree').setFontSize(9).setForegroundColor('#94a3b8');\n\n    // 2. Document titles\n    const titleP = body.appendParagraph('Executive Summary & Evaluation Report');\n    titleP.setHeading(DocumentApp.ParagraphHeading.HEADING1);\n    titleP.editAsText().setFontFamily('Figtree').setFontSize(22).setBold(true).setForegroundColor('#02569B');\n\n    const subtitleP = body.appendParagraph('Cohort performance, attendance metrics & certification outcomes');\n    subtitleP.setHeading(DocumentApp.ParagraphHeading.SUBTITLE);\n    subtitleP.editAsText().setFontFamily('Figtree').setFontSize(13).setForegroundColor('#475569');\n\n    body.appendHorizontalRule();\n\n    // 3. Context paragraph\n    const contextP = body.appendParagraph(\n      'This document summarizes the outcomes of the 5-Day Google Workspace Training curriculum ' +\n      'delivered across GDG Afrique Francophone, GDG Pointe-Noire (Congo-Brazzaville), and GDG on Campus CUEA (Nairobi, Kenya). ' +\n      'All attendance records and certifications were processed automatically via Google Apps Script.'\n    );\n    contextP.setLineSpacing(1.3);\n    contextP.editAsText().setFontFamily('Figtree').setFontSize(11);\n\n    // 4. Aggregate metrics\n    const total = Math.max(data.length - 1, 1);\n    let certified = 0;\n    let cumulativeScore = 0;\n\n    for (let i = 1; i < data.length; i++) {\n      if (data[i][11] === 'ISSUED') certified++;\n      cumulativeScore += (parseInt(data[i][10], 10) || 0);\n    }\n\n    const avgScore = Math.round(cumulativeScore / total);\n    const certPercentage = Math.round((certified / total) * 100);\n\n    // 5. KPI table\n    const kpiHeading = body.appendParagraph('Key Performance Indicators');\n    kpiHeading.setHeading(DocumentApp.ParagraphHeading.HEADING2);\n    kpiHeading.editAsText().setFontFamily('Figtree').setFontSize(15).setForegroundColor('#02569B');\n\n    const tableData = [\n      ['Evaluation Metric', 'Recorded Value', 'Benchmark Target', 'Compliance Status'],\n      ['Total Enrolled Participants', String(data.length - 1), '>= 8 per session', 'Optimal'],\n      ['Average Examination Score', avgScore + '/100', '>= 75/100', avgScore >= 75 ? 'Surpassed' : 'Needs review'],\n      ['Graduation & E-Certificate Rate', certPercentage + '% (' + certified + '/' + (data.length - 1) + ')', '>= 70%', certPercentage >= 70 ? 'Achieved' : 'In progress'],\n      ['Automated Infrastructure', 'Google Apps Script (V8)', 'Zero-server stack', 'Verified']\n    ];\n\n    const table = body.appendTable(tableData);\n    const headerRow = table.getRow(0);\n    for (let c = 0; c < 4; c++) {\n      headerRow.getCell(c).setBackgroundColor('#02569B');\n      headerRow.getCell(c).editAsText().setFontFamily('Figtree').setForegroundColor('#FFFFFF').setBold(true);\n    }\n\n    // 6. Export PDF & configure sharing\n    doc.saveAndClose();\n    const pdfBlob = docFile.getAs(MimeType.PDF);\n    pdfBlob.setName(docTitle + '.pdf');\n    const pdfFile = workshopFolder.createFile(pdfBlob);\n\n    docFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);\n    pdfFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);\n\n    console.log('=== EVALUATION DOC GENERATION COMPLETE ===');\n    console.log('Google Doc URL: ' + docFile.getUrl());\n    console.log('Archived PDF URL: ' + pdfFile.getUrl());\n  } catch (err) {\n    console.error('Error in generateWorkshopEvaluationDoc: ' + err.message);\n  }\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Execution & Inspection</h3>        <p>
                            Click <strong>Run</strong> (function <code>generateWorkshopEvaluationDoc</code>). Open your Google Drive folder: you will find both the editable Google Doc and the final archived PDF report ready for distribution to community leads and partners.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Exécution & Inspection Documentaire</h3>        <p>
                            Cliquez sur <strong>Exécuter</strong> (fonction <code>generateWorkshopEvaluationDoc</code>). Ouvrez votre dossier Google Drive : vous y trouverez à la fois le Google Doc éditable et la copie PDF figée prête à être transmise aux responsables GDG et partenaires.
                        </p>
      </div>
    </>
  );
}

function Step8() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. The Operational Challenge: Safe Public Visibility Without Spreadsheet Access</h3>        <p>
                            Sharing raw Google Sheets directly with dozens of students exposes private contact details and risks accidental formula deletions. With Apps Script&apos;s <strong>HtmlService</strong>, we can serve a secure, responsive single-page web app directly from Google Cloud infrastructure.
                        </p>        <p>
                            Let&apos;s examine the 4 core architectural components before assembling the backend and frontend code.
                        </p>        <h4>Step 8.1: The HTTP GET Entry Point (doGet)</h4>        <p>
                            Apps Script invokes <code>doGet(e)</code> whenever a user opens the published Web App URL. We configure mobile responsive viewport tags and enable framing so the application can be cleanly embedded.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Le Défi Opérationnel : Partager les Résultats sans Exposer le Tableur</h3>        <p>
                            Donner un accès direct au Google Sheet présente des risques de fuite de données personnelles ou de suppression involontaire de formules. Avec le service <strong>HtmlService</strong> d&apos;Apps Script, nous déployons une application web monopage sécurisée hébergée sur l&apos;infrastructure Google.
                        </p>        <p>
                            Examinons les 4 briques architecturales clés avant de déployer le code serveur et frontal.
                        </p>        <h4>Étape 8.1 : Point d&apos;Entrée HTTP GET (doGet)</h4>        <p>
                            Apps Script appelle <code>doGet(e)</code> dès qu&apos;un utilisateur consulte l&apos;URL de l&apos;application web. Nous paramétrons les métadonnées de viewport mobile et autorisons l&apos;encapsulation iframe.
                        </p>
      </div>
      <CodeWindow
        filename={"Step8_1_DoGet.gs"}
        lang={"JAVASCRIPT"}
        code={"// 1. HTTP GET Entry Point for Web App requests\nfunction doGet(e) {\n  const htmlOutput = HtmlService.createTemplateFromFile('Index')\n    .evaluate()\n    .setTitle('GDG Workspace Training | Student Portal')\n    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')\n    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);\n  \n  return htmlOutput;\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 8.2: Server RPC Method for Safe Data Serialization</h4>        <p>
                            We write <code>getDashboardData()</code> to query the sheet, calculate totals, and return a clean, JSON-serializable object containing only the necessary student fields.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 8.2 : Méthode Serveur RPC pour la Sérialisation Sécurisée</h4>        <p>
                            Nous concevons <code>getDashboardData()</code> pour interroger la feuille, calculer les moyennes et renvoyer un objet JSON filtré contenant uniquement les attributs requis.
                        </p>
      </div>
      <CodeWindow
        filename={"Step8_2_RpcApi.gs"}
        lang={"JAVASCRIPT"}
        code={"// 2. Remote Procedure Call (RPC) returning public-safe fields only (no private emails exposed)\nfunction getDashboardData() {\n  const props = PropertiesService.getScriptProperties();\n  const spreadsheetId = props.getProperty('SPREADSHEET_ID');\n  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Attendance_Master');\n  const values = sheet.getDataRange().getValues();\n\n  const students = [];\n  let eligibleCount = 0;\n  let totalScore = 0;\n\n  for (let i = 1; i < values.length; i++) {\n    const row = values[i];\n    const rateNum = parseAttendanceRate_(row[9]);\n    const score = parseInt(row[10], 10) || 0;\n    if (rateNum >= 80) eligibleCount++;\n    totalScore += score;\n\n    // Deliberately omit row[2] (student email) to protect participant privacy on public Web Apps\n    students.push({\n      id: String(row[0] || ''),\n      name: String(row[1] || ''),\n      track: String(row[3] || ''),\n      rate: rateNum,\n      score: score,\n      status: String(row[11] || 'PENDING'),\n      certUrl: String(row[12] || '')\n    });\n  }\n\n  return {\n    success: true,\n    totalStudents: students.length,\n    eligibleStudents: eligibleCount,\n    averageScore: students.length ? Math.round(totalScore / students.length) : 0,\n    students: students\n  };\n}"}
      />
      <div className={"lang-en"}>
        <h4>Step 8.3: Frontend Typography & Google Fonts Figtree Setup</h4>        <p>
                            In <code>Index.html</code>, we import the <strong>Figtree</strong> and <strong>JetBrains Mono</strong> font families directly from Google Fonts, applying them to the body text, cards, and data tables.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 8.3 : Typographie et Importation Google Fonts Figtree</h4>        <p>
                            Dans <code>Index.html</code>, nous importons les polices <strong>Figtree</strong> et <strong>JetBrains Mono</strong> depuis Google Fonts pour les appliquer au corps de page, aux cartes et aux tableaux de données.
                        </p>
      </div>
      <CodeWindow
        filename={"Step8_3_FontImport.html"}
        lang={"HTML"}
        code={"<!-- 3. Google Fonts Figtree & JetBrains Mono imports in Index.html -->\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link href=\"https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&family=JetBrains+Mono:wght@400;600&display=swap\" rel=\"stylesheet\">\n<style>\n  body {\n    font-family: 'Figtree', system-ui, -apple-system, sans-serif;\n    margin: 0;\n    padding: 24px;\n    background-color: #070a13;\n    color: #f8fafc;\n  }\n  .card-num {\n    font-family: 'JetBrains Mono', monospace;\n    font-size: 28px;\n    font-weight: bold;\n    color: #00B0FF;\n  }\n</style>"}
      />
      <div className={"lang-en"}>
        <h4>Step 8.4: Client-Side Asynchronous Dispatch (google.script.run)</h4>        <p>
                            The browser client executes <code>google.script.run.withSuccessHandler(renderDashboard).getDashboardData()</code>, rendering the live data into cards and a table with instant client-side filtering.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 8.4 : Appel Client Asynchrone (google.script.run)</h4>        <p>
                            Le navigateur invoque <code>google.script.run.withSuccessHandler(renderDashboard).getDashboardData()</code>, affichant les données en temps réel dans les cartes et permettant une recherche instantanée.
                        </p>
      </div>
      <CodeWindow
        filename={"Step8_4_ClientJs.js"}
        lang={"JAVASCRIPT"}
        code={"// 4. Asynchronous Client-Side Call via google.script.run\ngoogle.script.run\n  .withSuccessHandler(renderDashboard)\n  .withFailureHandler(handleError)\n  .getDashboardData();\n\nfunction renderDashboard(res) {\n  document.getElementById('stat-total').innerText = res.totalStudents;\n  document.getElementById('stat-eligible').innerText = res.eligibleStudents;\n  document.getElementById('stat-score').innerText = res.averageScore + '/100';\n  displayStudentList(res.students);\n}"}
      />
      <div className={"lang-en"}>
        <h3>2. The Complete Backend & Frontend Files</h3>        <p>
                            First, create <code>WebApp_Server.gs</code> and paste the backend server code:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Les Fichiers Complets Serveur & Front-End</h3>        <p>
                            Créez tout d&apos;abord <code>WebApp_Server.gs</code> et collez le script serveur ci-dessous :
                        </p>
      </div>
      <CodeWindow
        filename={"WebApp_Server.gs (Complete Backend Script)"}
        lang={"JAVASCRIPT"}
        code={"/**\n * Practice 7: Web App Server Backend\n * Services: HtmlService + SpreadsheetApp\n * Uses shared `parseAttendanceRate_()` defined in Code.gs.\n * Author: Georges Byona (@glosings0n)\n */\n\nfunction doGet(e) {\n  return HtmlService.createTemplateFromFile('Index')\n    .evaluate()\n    .setTitle('GDG Workspace Training | Student Portal')\n    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')\n    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);\n}\n\n// Public RPC: omits private email addresses (row[2]) to protect participant PII\nfunction getDashboardData() {\n  try {\n    const props = PropertiesService.getScriptProperties();\n    const spreadsheetId = props.getProperty('SPREADSHEET_ID');\n    if (!spreadsheetId) {\n      return { error: 'Spreadsheet ID not initialized in ScriptProperties.' };\n    }\n\n    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Attendance_Master');\n    const values = sheet.getDataRange().getValues();\n\n    const students = [];\n    let eligibleCount = 0;\n    let totalScore = 0;\n\n    for (let i = 1; i < values.length; i++) {\n      const row = values[i];\n      const rateNum = parseAttendanceRate_(row[9]);\n      const score = parseInt(row[10], 10) || 0;\n      if (rateNum >= 80) eligibleCount++;\n      totalScore += score;\n\n      students.push({\n        id: String(row[0] || ''),\n        name: String(row[1] || ''),\n        track: String(row[3] || ''),\n        rate: rateNum,\n        score: score,\n        status: String(row[11] || 'PENDING'),\n        certUrl: String(row[12] || '')\n      });\n    }\n\n    return {\n      success: true,\n      totalStudents: students.length,\n      eligibleStudents: eligibleCount,\n      averageScore: students.length ? Math.round(totalScore / students.length) : 0,\n      students: students\n    };\n  } catch (err) {\n    return { error: err.message };\n  }\n}"}
      />
      <div className={"lang-en"}>
        <p>
                            Next, create an HTML file in your Apps Script project by clicking <strong>+ &gt; HTML</strong>, name it <code>Index</code>, and paste the code below:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <p>
                            Créez ensuite le fichier HTML frontal en cliquant sur <strong>+ &gt; HTML</strong>, nommez-le <code>Index</code> et collez le code complet ci-dessous :
                        </p>
      </div>
      <CodeWindow
        filename={"Index.html (Complete Frontend Single Page Application)"}
        lang={"HTML"}
        code={"<!DOCTYPE html>\n<html>\n<head>\n  <base target=\"_top\">\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n  <link href=\"https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&family=JetBrains+Mono:wght@400;600&display=swap\" rel=\"stylesheet\">\n  <style>\n    body { font-family: 'Figtree', sans-serif; margin: 0; padding: 24px; background-color: #070a13; color: #f8fafc; }\n    .container { max-width: 900px; margin: 0 auto; }\n    .header { border-bottom: 1px solid #202b46; padding-bottom: 16px; margin-bottom: 24px; }\n    h1 { margin: 0; font-size: 22px; color: #00B0FF; }\n    .subtitle { margin: 4px 0 0 0; color: #94a3b8; font-size: 14px; }\n    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px; }\n    .card { background: #0f1424; border: 1px solid #202b46; border-radius: 8px; padding: 16px; text-align: center; }\n    .card-num { font-size: 28px; font-weight: bold; color: #00B0FF; font-family: 'JetBrains Mono', monospace; }\n    .card-label { font-size: 12px; color: #94a3b8; margin-top: 4px; }\n    .search-box { width: 100%; padding: 12px 16px; background: #0f1424; border: 1px solid #202b46; border-radius: 6px; color: #ffffff; font-family: 'Figtree', sans-serif; font-size: 14px; box-sizing: border-box; margin-bottom: 20px; }\n    table { width: 100%; border-collapse: collapse; background: #0f1424; border: 1px solid #202b46; border-radius: 8px; overflow: hidden; }\n    th { background: #171d32; color: #94a3b8; font-size: 12px; text-align: left; padding: 12px; }\n    td { padding: 12px; border-top: 1px solid #202b46; font-size: 13px; }\n    .mono { font-family: 'JetBrains Mono', monospace; }\n    .badge { display: inline-block; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; }\n    .badge-issued { background: rgba(34, 197, 94, 0.2); color: #4ade80; border: 1px solid #22c55e; }\n    .badge-pending { background: rgba(234, 179, 8, 0.2); color: #facc15; border: 1px solid #eab308; }\n    .btn-cert { color: #00B0FF; text-decoration: none; font-weight: bold; }\n    .loading { text-align: center; padding: 40px; color: #94a3b8; }\n  </style>\n</head>\n<body>\n  <div class=\"container\">\n    <div class=\"header\">\n      <h1>GDG Workspace Training Portal</h1>\n      <p class=\"subtitle\">Real-time student dashboard & certificate verification</p>\n    </div>\n\n    <div class=\"stats-grid\">\n      <div class=\"card\"><div class=\"card-num\" id=\"stat-total\">--</div><div class=\"card-label\">Total students</div></div>\n      <div class=\"card\"><div class=\"card-num\" id=\"stat-eligible\">--</div><div class=\"card-label\">Certificate eligible</div></div>\n      <div class=\"card\"><div class=\"card-num\" id=\"stat-score\">--</div><div class=\"card-label\">Average exam score</div></div>\n    </div>\n\n    <input type=\"text\" id=\"search-input\" class=\"search-box\" placeholder=\"Search by name, student ID, or track...\" oninput=\"filterTable()\">\n\n    <div id=\"table-container\">\n      <div class=\"loading\">Connecting to Google Sheets backend...</div>\n    </div>\n  </div>\n\n  <script>\n    let allStudents = [];\n\n    google.script.run\n      .withSuccessHandler(renderDashboard)\n      .withFailureHandler(handleError)\n      .getDashboardData();\n\n    function renderDashboard(res) {\n      const container = document.getElementById('table-container');\n      if (res.error) {\n        container.textContent = 'Error: ' + res.error;\n        container.style.color = '#ef4444';\n        return;\n      }\n      document.getElementById('stat-total').textContent = res.totalStudents;\n      document.getElementById('stat-eligible').textContent = res.eligibleStudents;\n      document.getElementById('stat-score').textContent = res.averageScore + '/100';\n      allStudents = res.students || [];\n      displayStudentList(allStudents);\n    }\n\n    // Safe DOM construction (textContent only, preventing DOM XSS)\n    function displayStudentList(students) {\n      const container = document.getElementById('table-container');\n      container.replaceChildren();\n\n      if (students.length === 0) {\n        const empty = document.createElement('div');\n        empty.className = 'loading';\n        empty.textContent = 'No matching records found.';\n        container.appendChild(empty);\n        return;\n      }\n\n      const table = document.createElement('table');\n      const thead = document.createElement('thead');\n      const headRow = document.createElement('tr');\n      ['ID', 'Name', 'Track', 'Attendance', 'Exam', 'Status', 'Certificate'].forEach(label => {\n        const th = document.createElement('th');\n        th.textContent = label;\n        headRow.appendChild(th);\n      });\n      thead.appendChild(headRow);\n      table.appendChild(thead);\n\n      const tbody = document.createElement('tbody');\n      students.forEach(s => {\n        const tr = document.createElement('tr');\n\n        const tdId = document.createElement('td');\n        tdId.className = 'mono';\n        tdId.textContent = s.id;\n        tr.appendChild(tdId);\n\n        const tdName = document.createElement('td');\n        tdName.textContent = s.name;\n        tr.appendChild(tdName);\n\n        const tdTrack = document.createElement('td');\n        tdTrack.style.color = '#94a3b8';\n        tdTrack.textContent = s.track;\n        tr.appendChild(tdTrack);\n\n        const tdRate = document.createElement('td');\n        tdRate.className = 'mono';\n        tdRate.textContent = s.rate + '%';\n        tr.appendChild(tdRate);\n\n        const tdScore = document.createElement('td');\n        tdScore.className = 'mono';\n        tdScore.textContent = String(s.score);\n        tr.appendChild(tdScore);\n\n        const tdStatus = document.createElement('td');\n        const badge = document.createElement('span');\n        badge.className = 'badge ' + (s.status === 'ISSUED' ? 'badge-issued' : 'badge-pending');\n        badge.textContent = s.status === 'ISSUED' ? 'Issued' : 'Pending';\n        tdStatus.appendChild(badge);\n        tr.appendChild(tdStatus);\n\n        const tdCert = document.createElement('td');\n        if (s.certUrl && s.certUrl.startsWith('https://')) {\n          const link = document.createElement('a');\n          link.className = 'btn-cert';\n          link.href = s.certUrl;\n          link.target = '_blank';\n          link.rel = 'noopener noreferrer';\n          link.textContent = 'View PDF';\n          tdCert.appendChild(link);\n        } else {\n          const span = document.createElement('span');\n          span.style.color = '#64748b';\n          span.textContent = 'In progress';\n          tdCert.appendChild(span);\n        }\n        tr.appendChild(tdCert);\n        tbody.appendChild(tr);\n      });\n\n      table.appendChild(tbody);\n      container.appendChild(table);\n    }\n\n    function filterTable() {\n      const q = document.getElementById('search-input').value.toLowerCase();\n      const filtered = allStudents.filter(s =>\n        s.name.toLowerCase().includes(q) ||\n        s.id.toLowerCase().includes(q) ||\n        s.track.toLowerCase().includes(q)\n      );\n      displayStudentList(filtered);\n    }\n\n    function handleError(err) {\n      const container = document.getElementById('table-container');\n      container.textContent = 'RPC failure: ' + err.message;\n      container.style.color = '#ef4444';\n    }\n  </script>\n</body>\n</html>"}
      />
      <div className={"lang-en"}>
        <h3>3. Deploying the Web App</h3>        <ol>
          <li>In the top-right corner of the Apps Script editor, click <strong>Deploy &gt; New deployment</strong>.</li>          <li>Click the gear icon next to <em>Select type</em> and choose <strong>Web app</strong>.</li>          <li>Set <em>Execute as</em>: <strong>Me</strong>.</li>          <li>Set <em>Who has access</em>: <strong>Anyone</strong> (or Anyone within your organization).</li>          <li>Click <strong>Deploy</strong>, authorize the permissions, and copy your public Web App URL. Open it in a new tab: you have a live, real-time portal backed by Google Sheets.</li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Déploiement de l&apos;Application Web</h3>        <ol>
          <li>En haut à droite de l&apos;éditeur Apps Script, cliquez sur <strong>Déployer &gt; Nouveau déploiement</strong>.</li>          <li>Cliquez sur l&apos;engrenage à côté de <em>Sélectionner le type</em> et choisissez <strong>Application Web</strong>.</li>          <li>Définissez <em>Exécuter en tant que</em> : <strong>Moi</strong>.</li>          <li>Définissez <em>Qui a accès</em> : <strong>Tout le monde</strong>.</li>          <li>Cliquez sur <strong>Déployer</strong>, validez les autorisations et copiez l&apos;URL de votre application web en ligne.</li>
        </ol>
      </div>
    </>
  );
}

function Step9() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. The Operational Challenge: Scheduled Execution & Community Webhooks</h3>        <p>
                            True operational autonomy means scripts run unattended on schedule without any manual clicks. Furthermore, developer communities expect real-time broadcast updates in communication channels (Slack / Discord).
                        </p>        <p>
                            Let&apos;s review the 3 algorithmic stages of time-driven trigger setup and outbound webhook delivery.
                        </p>        <h4>Step 9.1: Cleaning Existing Triggers for Idempotency</h4>        <p>
                            Before adding a trigger, we query existing project triggers via <code>ScriptApp.getProjectTriggers()</code> and delete any matching handler to avoid duplicate scheduled runs.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Le Défi Opérationnel : Autonomie Temporelle et Webhooks d&apos;Équipe</h3>        <p>
                            Une automatisation complète doit s&apos;exécuter selon un calendrier précis sans intervention humaine, tout en notifiant les canaux de discussion communautaires (Slack / Discord).
                        </p>        <p>
                            Décomposons les 3 phases de la configuration horaire et de l&apos;envoi de webhooks sortants.
                        </p>        <h4>Étape 9.1 : Nettoyage Préalable des Déclencheurs Existants</h4>        <p>
                            Avant d&apos;installer un déclencheur, nous parcourons <code>ScriptApp.getProjectTriggers()</code> pour purger toute instance préexistante et éviter les exécutions en double.
                        </p>
      </div>
      <CodeWindow
        filename={"Step9_1_DeleteExisting.gs"}
        lang={"JAVASCRIPT"}
        code={"// 1. Purge pre-existing triggers to guarantee execution idempotency\nconst functionName = 'auditStudentAttendanceAndNotify';\nconst currentTriggers = ScriptApp.getProjectTriggers();\n\ncurrentTriggers.forEach(trigger => {\n  if (trigger.getHandlerFunction() === functionName) {\n    ScriptApp.deleteTrigger(trigger);\n    console.log('Removed duplicate trigger for: ' + functionName);\n  }\n});"}
      />
      <div className={"lang-en"}>
        <h4>Step 9.2: Scheduling Daily Cron Execution at 18:00</h4>        <p>
                            We call <code>ScriptApp.newTrigger().timeBased().everyDays(1).atHour(18).create()</code> to register a daily execution clock with Google Cloud.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 9.2 : Planification Quotidienne à 18h00</h4>        <p>
                            Nous appelons <code>ScriptApp.newTrigger().timeBased().everyDays(1).atHour(18).create()</code> pour inscrire l&apos;exécution quotidienne auprès de l&apos;infrastructure Google.
                        </p>
      </div>
      <CodeWindow
        filename={"Step9_2_TimeTrigger.gs"}
        lang={"JAVASCRIPT"}
        code={"// 2. Programmatically schedule daily execution at 18:00 (6:00 PM)\nScriptApp.newTrigger(functionName)\n  .timeBased()\n  .everyDays(1)\n  .atHour(18)\n  .create();\n\nconsole.log('Trigger installed: ' + functionName + ' will run daily at 18:00.');"}
      />
      <div className={"lang-en"}>
        <h4>Step 9.3: Serializing Payloads & HTTP POST Dispatch via UrlFetchApp</h4>        <p>
                            We serialize cohort statistics into JSON and execute an HTTP POST request to an external webhook URL via <code>UrlFetchApp.fetch()</code>.
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h4>Étape 9.3 : Sérialisation et Envoi HTTP POST via UrlFetchApp</h4>        <p>
                            Nous sérialisons les métriques au format JSON et déclenchons la requête HTTP POST externe à l&apos;aide de <code>UrlFetchApp.fetch()</code>.
                        </p>
      </div>
      <CodeWindow
        filename={"Step9_3_WebhookDispatch.gs"}
        lang={"JAVASCRIPT"}
        code={"// 3. Serialize payload for Slack (`text`) OR Discord (`content`) webhooks\nconst summaryLines = [\n  'GDG Workspace Training Cohort Update',\n  '- Total students: ' + total,\n  '- Certificate eligible: ' + certified,\n  '- At risk (<75%): ' + atRisk,\n  '- Automated via Google Apps Script V8'\n].join('\\n');\n\nconst isDiscord = webhookUrl.includes('discord.com/api/webhooks');\nconst payload = isDiscord ? { content: summaryLines } : { text: summaryLines };\n\nconst options = {\n  method: 'post',\n  contentType: 'application/json',\n  payload: JSON.stringify(payload),\n  muteHttpExceptions: true\n};\n\nconst response = UrlFetchApp.fetch(webhookUrl, options);\nconsole.log('Webhook dispatched. Status code: ' + response.getResponseCode());"}
      />
      <div className={"lang-en"}>
        <h3>2. The Complete Cron & Webhook Script</h3>        <p>
                            Create a new script file in your project named <code>Practice8_CronAndWebhooks.gs</code>, paste the code below, and save:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Le Script Complet Déclencheur & Webhook</h3>        <p>
                            Créez un nouveau fichier de script nommé <code>Practice8_CronAndWebhooks.gs</code>, collez le code ci-dessous et enregistrez :
                        </p>
      </div>
      <CodeWindow
        filename={"Practice8_CronAndWebhooks.gs (Complete Script)"}
        lang={"JAVASCRIPT"}
        code={"/**\n * Practice 8: Programmatic Time Triggers & Slack/Discord Webhook Integration\n * Services: ScriptApp + UrlFetchApp + SpreadsheetApp\n * Uses shared `parseAttendanceRate_()` defined in Code.gs.\n * Author: Georges Byona (@glosings0n)\n */\n\nfunction installDailyAuditTrigger() {\n  const functionName = 'auditStudentAttendanceAndNotify';\n\n  // Remove any existing trigger for the same handler to keep installation idempotent\n  ScriptApp.getProjectTriggers().forEach(trigger => {\n    if (trigger.getHandlerFunction() === functionName) {\n      ScriptApp.deleteTrigger(trigger);\n      console.log('Deleted pre-existing trigger for: ' + functionName);\n    }\n  });\n\n  ScriptApp.newTrigger(functionName)\n    .timeBased()\n    .everyDays(1)\n    .atHour(18)\n    .create();\n\n  console.log('Trigger installed: \"' + functionName + '\" will run daily at 18:00.');\n}\n\nfunction broadcastCohortSummaryWebhook(webhookUrl) {\n  try {\n    const props = PropertiesService.getScriptProperties();\n    const spreadsheetId = props.getProperty('SPREADSHEET_ID');\n    if (!spreadsheetId) {\n      throw new Error('SPREADSHEET_ID not found in ScriptProperties.');\n    }\n\n    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Attendance_Master');\n    const data = sheet.getDataRange().getValues();\n\n    const total = data.length - 1;\n    let certified = 0;\n    let atRisk = 0;\n\n    for (let i = 1; i < data.length; i++) {\n      const rateNum = parseAttendanceRate_(data[i][9]);\n      if (rateNum >= 80) certified++;\n      if (rateNum < 75) atRisk++;\n    }\n\n    const summaryLines = [\n      'GDG Workspace Training Cohort Update',\n      '- Total students: ' + total,\n      '- Certificate eligible: ' + certified,\n      '- At risk (<75%): ' + atRisk,\n      '- Automated via Google Apps Script V8'\n    ].join('\\n');\n\n    if (!webhookUrl || !webhookUrl.startsWith('https://')) {\n      console.log('No external HTTPS webhook URL provided. Summary preview:\\n' + summaryLines);\n      return;\n    }\n\n    const isDiscord = webhookUrl.includes('discord.com/api/webhooks');\n    const payload = isDiscord ? { content: summaryLines } : { text: summaryLines };\n\n    const response = UrlFetchApp.fetch(webhookUrl, {\n      method: 'post',\n      contentType: 'application/json',\n      payload: JSON.stringify(payload),\n      muteHttpExceptions: true\n    });\n    console.log('Webhook posted. HTTP status: ' + response.getResponseCode());\n  } catch (err) {\n    console.error('Error in broadcastCohortSummaryWebhook: ' + err.message);\n  }\n}"}
      />
      <div className={"lang-en"}>
        <h3>3. Embedding on Google Sites</h3>        <ol>
          <li>Open <a href={"https://sites.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>sites.google.com</a> in edit mode.</li>          <li>In the right-hand panel, click <strong>Insert &gt; Embed</strong>.</li>          <li>Choose <strong>By URL</strong> and paste your published Web App URL from Practice 7.</li>          <li>Resize the container block to full width and click <strong>Publish</strong>. Participants can now access their live attendance dashboard directly on your community portal.</li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Intégration sur Google Sites</h3>        <ol>
          <li>Ouvrez <a href={"https://sites.google.com"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>sites.google.com</a> en mode édition.</li>          <li>Dans le volet latéral, cliquez sur <strong>Insérer &gt; Intégrer</strong>.</li>          <li>Sélectionnez <strong>Via une URL</strong> et collez l&apos;URL de votre Web App de la pratique 7.</li>          <li>Ajustez la largeur du bloc et cliquez sur <strong>Publier</strong> pour offrir un portail d&apos;émargement directement accessible à la communauté.</li>
        </ol>
      </div>
    </>
  );
}

function Step10() {
  return (
    <>
      <div className={"lang-en"}>
        <h3>1. Production Invariants & Architectural Best Practices</h3>        <p>
                            Deploying reliable automations at scale requires adhering to core engineering constraints inherent to the Google Cloud Apps Script infrastructure:
                        </p>        <ol>
          <li><strong>Atomic Batch Operations:</strong> Never invoke <code>getValue()</code> or <code>setValue()</code> inside a loop. Reading or writing cell-by-cell introduces significant network latency across the wire. Always use <code>getValues()</code> to read a 2D array into memory and <code>setValues()</code> to flush changes in a single atomic network trip (100x to 1000x faster).</li>          <li><strong>ScriptProperties for Environment Isolation:</strong> Never hardcode Folder IDs, Sheet IDs, or template keys directly in your business logic. Store configuration keys in <code>PropertiesService.getScriptProperties()</code> to keep code portable across testing and production sandboxes.</li>          <li><strong>Defensive Exception Boundaries:</strong> Always wrap external service calls (<code>UrlFetchApp</code>, <code>GmailApp</code>, <code>DriveApp</code>) in <code>try {"{"} ... {"}"} catch (err) {"{"} console.error(...) {"}"}</code> blocks. When interacting with external APIs, implement exponential backoff retry algorithms to handle transient network hiccups.</li>          <li><strong>Explicit Least-Privilege OAuth Scopes:</strong> In <code>appsscript.json</code>, explicitly declare only the permissions your application requires rather than accepting wide root access.</li>
        </ol>
      </div>
      <div className={"lang-fr"}>
        <h3>1. Invariants de Production & Bonnes Pratiques Architecturales</h3>        <p>
                            Le déploiement d&apos;automatisations fiables à grande échelle exige le respect rigoureux des contraintes d&apos;ingénierie de l&apos;infrastructure Google Apps Script :
                        </p>        <ol>
          <li><strong>Opérations par Lots Atomiques :</strong> N&apos;invoquez jamais <code>getValue()</code> ou <code>setValue()</code> à l&apos;intérieur d&apos;une boucle. Lire ou écrire cellule par cellule multiplie les allers-retours réseau. Utilisez systématiquement <code>getValues()</code> pour charger la matrice en mémoire et <code>setValues()</code> pour enregistrer les modifications en un seul appel (gain de 100x à 1000x).</li>          <li><strong>ScriptProperties pour l&apos;Isolation des Environnements :</strong> Ne codez jamais en dur les identifiants de dossiers, de feuilles ou de gabarits. Stockez ces variables dans <code>PropertiesService.getScriptProperties()</code> pour garantir la portabilité entre vos espaces de test et de production.</li>          <li><strong>Gestion Défensive des Erreurs :</strong> Encadrez systématiquement les appels aux services externes (<code>UrlFetchApp</code>, <code>GmailApp</code>, <code>DriveApp</code>) dans des blocs <code>try {"{"} ... {"}"} catch (err) {"{"} console.error(...) {"}"}</code>. Pour les APIs distantes, prévoyez un mécanisme de réessai avec backoff exponentiel.</li>          <li><strong>Principe du Moindre Privilège pour les Scopes OAuth :</strong> Déclarez explicitement dans le manifeste <code>appsscript.json</code> uniquement les périmètres d&apos;accès indispensables.</li>
        </ol>
      </div>
      <CodeWindow
        filename={"appsscript.json (Explicit Least-Privilege OAuth Scopes)"}
        lang={"JSON"}
        code={"{\n  \"timeZone\": \"Africa/Nairobi\",\n  \"dependencies\": {\n    \"enabledAdvancedServices\": [\n      {\n        \"userSymbol\": \"People\",\n        \"serviceId\": \"peopleapi\",\n        \"version\": \"v1\"\n      },\n      {\n        \"userSymbol\": \"Calendar\",\n        \"serviceId\": \"calendar\",\n        \"version\": \"v3\"\n      }\n    ]\n  },\n  \"exceptionLogging\": \"STACKDRIVER\",\n  \"runtimeVersion\": \"V8\",\n  \"oauthScopes\": [\n    \"https://www.googleapis.com/auth/spreadsheets\",\n    \"https://www.googleapis.com/auth/drive\",\n    \"https://www.googleapis.com/auth/presentations\",\n    \"https://www.googleapis.com/auth/gmail.send\",\n    \"https://www.googleapis.com/auth/contacts\",\n    \"https://www.googleapis.com/auth/calendar\",\n    \"https://www.googleapis.com/auth/documents\",\n    \"https://www.googleapis.com/auth/script.external_request\",\n    \"https://www.googleapis.com/auth/script.scriptapp\",\n    \"https://www.googleapis.com/auth/userinfo.email\"\n  ]\n}"}
      />
      <div className={"lang-en"}>
        <h3>2. Google Workspace vs Consumer Account Quotas Reference</h3>        <p>
                            Keep these daily quotas in mind when planning large-scale cohort automations:
                        </p>
      </div>
      <div className={"lang-fr"}>
        <h3>2. Tableau de Référence des Quotas Google Workspace vs Comptes Grand Public</h3>        <p>
                            Gardez ces limites quotidiennes à l&apos;esprit lors du dimensionnement de vos automatisations de cohortes :
                        </p>
      </div>
      <div className={"table-responsive"}>
        <table className={"codelab-table"}>
          <thead>
            <tr>
              <th>Feature / Service Quota</th>
              <th>Consumer (@gmail.com)</th>
              <th>Google Workspace (Business / Edu)</th>
            </tr>
          </thead>
              <tbody>
            <tr>
              <td><strong>Email Recipients per Day</strong></td>
              <td>100 recipients / day</td>
              <td><strong>1 500 recipients / day</strong></td>
            </tr>
              <tr>
              <td><strong>Script Execution Maximum Time</strong></td>
              <td>6 minutes / execution</td>
              <td>6 minutes / execution</td>
            </tr>
              <tr>
              <td><strong>Simultaneous Triggers per User</strong></td>
              <td>20 triggers / user / script</td>
              <td>20 triggers / user / script</td>
            </tr>
              <tr>
              <td><strong>UrlFetch External Calls</strong></td>
              <td>20 000 calls / day</td>
              <td><strong>100 000 calls / day</strong></td>
            </tr>
              <tr>
              <td><strong>Drive File Creation Rate</strong></td>
              <td>Standard daily limits</td>
              <td>High-throughput cloud storage</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={"lang-en"}>
        <h3>3. Final End-to-End Verification Checklist</h3>        <p>
                            Before considering your workshop project complete, verify that every item below is operational:
                        </p>        <ul>
          <li><strong>1-Click Provisioning:</strong> <code>setupWorkshopEnvironment()</code> ran without errors, generating the Drive folder, the 8 student records in Sheets, and the Slide template.</li>          <li><strong>Form Receipt:</strong> Form submission trigger correctly intercepts entries and sends an HTML confirmation receipt.</li>          <li><strong>Google Contacts:</strong> <code>syncStudentsToGoogleContacts()</code> created or updated participants under the <code>GDG Workspace Training 2026</code> group.</li>          <li><strong>Attendance Audit:</strong> <code>auditStudentAttendanceAndNotify()</code> computed percentages in Column J and emailed the instructor&apos;s summary digest.</li>          <li><strong>Certificate Factory:</strong> Eligible students (&gt;= 80%) received their vector PDF certificate with a unique verification code.</li>          <li><strong>Calendar & Meet:</strong> At-risk students have a 1-on-1 review meeting booked on Google Calendar with a Meet link attached.</li>          <li><strong>Evaluation Document:</strong> <code>generateWorkshopEvaluationDoc()</code> generated the formal retrospective Google Doc and PDF backup with view permissions.</li>          <li><strong>Web App Dashboard:</strong> The deployed Web App loads successfully, provides instant search, and allows students to inspect their status.</li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>3. Checklist de Vérification Finale</h3>        <p>
                            Avant de clore votre workshop, validez que chacun des points suivants est pleinement opérationnel :
                        </p>        <ul>
          <li><strong>Provisionnement en 1 Clic :</strong> <code>setupWorkshopEnvironment()</code> s&apos;est exécuté sans erreur, créant le dossier Drive, les 8 étudiants dans le Sheet et le gabarit Slides.</li>          <li><strong>Accusé de Réception Formulaire :</strong> Le déclencheur de soumission intercepte les réponses et expédie l&apos;email HTML de confirmation.</li>          <li><strong>Google Contacts :</strong> <code>syncStudentsToGoogleContacts()</code> a créé ou enrichi les fiches sous le groupe <code>GDG Workspace Training 2026</code>.</li>          <li><strong>Audit d&apos;Assiduité :</strong> <code>auditStudentAttendanceAndNotify()</code> a calculé les pourcentages en Colonne J et expédié le bilan aux formateurs.</li>          <li><strong>Usine d&apos;E-Certificats :</strong> Les élèves éligibles (&gt;= 80%) ont reçu leur certificat PDF vectoriel avec identifiant unique.</li>          <li><strong>Calendar & Meet :</strong> Les élèves en difficulté disposent d&apos;un créneau individuel planifié sur Google Calendar avec lien Meet.</li>          <li><strong>Document de Bilan :</strong> <code>generateWorkshopEvaluationDoc()</code> a généré le rapport officiel Google Docs et sa copie PDF avec droits de lecture.</li>          <li><strong>Web App Dashboard :</strong> L&apos;application web déployée s&apos;affiche correctement, filtre instantanément les résultats et affiche les attestations.</li>
        </ul>
      </div>
      <div className={"lang-en"}>
        <h3>4. Official Documentation & Further Resources</h3>        <ul>
          <li><strong>Google Apps Script Official Guides:</strong> <a href={"https://developers.google.com/apps-script"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://developers.google.com/apps-script</a></li>          <li><strong>Apps Script Quotas & Execution Limits:</strong> <a href={"https://developers.google.com/apps-script/guides/services/quotas"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://developers.google.com/apps-script/guides/services/quotas</a></li>          <li><strong>Google Workspace Developer Hub:</strong> <a href={"https://developers.google.com/workspace"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://developers.google.com/workspace</a></li>          <li><strong>Related Codelab (Full-Stack Agentic Dart):</strong> <a href={"https://codelab.glosings0n.dev/genkit-dart-agentic-workflows"} className={"codelab-url-link"}>https://codelab.glosings0n.dev/genkit-dart-agentic-workflows</a></li>          <li><strong>Related Codelab (On-Device AI with Flutter & Gemma):</strong> <a href={"https://codelab.glosings0n.dev/flutter-gemma-droidcon-ug-2026"} className={"codelab-url-link"}>https://codelab.glosings0n.dev/flutter-gemma-droidcon-ug-2026</a></li>
        </ul>
      </div>
      <div className={"lang-fr"}>
        <h3>4. Ressources Officielles & Pour Aller Plus Loin</h3>        <ul>
          <li><strong>Guides Officiels Google Apps Script :</strong> <a href={"https://developers.google.com/apps-script"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://developers.google.com/apps-script</a></li>          <li><strong>Quotas & Limites d&apos;Exécution Apps Script :</strong> <a href={"https://developers.google.com/apps-script/guides/services/quotas"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://developers.google.com/apps-script/guides/services/quotas</a></li>          <li><strong>Portail Développeur Google Workspace :</strong> <a href={"https://developers.google.com/workspace"} target={"_blank"} rel={"noopener noreferrer"} className={"codelab-url-link"}>https://developers.google.com/workspace</a></li>          <li><strong>Codelab Recommandé (Full-Stack Agentic Dart) :</strong> <a href={"https://codelab.glosings0n.dev/genkit-dart-agentic-workflows"} className={"codelab-url-link"}>https://codelab.glosings0n.dev/genkit-dart-agentic-workflows</a></li>          <li><strong>Codelab Recommandé (On-Device AI avec Flutter & Gemma) :</strong> <a href={"https://codelab.glosings0n.dev/flutter-gemma-droidcon-ug-2026"} className={"codelab-url-link"}>https://codelab.glosings0n.dev/flutter-gemma-droidcon-ug-2026</a></li>
        </ul>
      </div>
      <Callout variant={"info"} iconName={"users"} titleEn={"Built for the global developer community"} titleFr={"Conçu pour la communauté mondiale des développeurs"}>
        <div className={"lang-en"}>          <p>
                                    Authored by <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener"}>@glosings0n</a>), Software Engineer, Edge-AI Researcher, Founder @ <MusanTekWordmark /> & Founder of the <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
                                </p>
        </div>
        <div className={"lang-fr"}>          <p>
                                    Rédigé par <strong>Georges Byona</strong> (<a href={"https://www.glosings0n.dev"} target={"_blank"} rel={"noopener"}>@glosings0n</a>), Software Engineer, Edge-AI Researcher, Fondateur @ <MusanTekWordmark /> & Fondateur du <a href={"https://flutterfirecamp.dev"} target="_blank" rel="noopener noreferrer" className="ffsc-brand"><FlutterFireCampWordmark /></a>.
                                </p>
        </div>
      </Callout>
    </>
  );
}

export const codelabData: CodelabDefinition = {
  slug: "apps-script-workspace-automation",
  navItems: [
  {
    "index": 0,
    "titleEn": "Context, 5-Day Program & Sandbox Setup",
    "titleFr": "Contexte, Programme 5 Jours & Sandbox",
    "time": "6m"
  },
  {
    "index": 1,
    "titleEn": "Practice 1: Forms to Gmail Notification",
    "titleFr": "Pratique 1 : De Forms à Notification Gmail",
    "time": "6m"
  },
  {
    "index": 2,
    "titleEn": "Practice 2: Google Contacts Ingestion",
    "titleFr": "Pratique 2 : Ingestion Google Contacts",
    "time": "6m"
  },
  {
    "index": 3,
    "titleEn": "Practice 3: Sheets Attendance Audit & Report",
    "titleFr": "Pratique 3 : Audit d'Assiduité & Rapport",
    "time": "6m"
  },
  {
    "index": 4,
    "titleEn": "Practice 4: Vector E-Certificates with Slides",
    "titleFr": "Pratique 4 : E-Certificats avec Slides & PDF",
    "time": "7m"
  },
  {
    "index": 5,
    "titleEn": "Practice 5: Calendar & Google Meet Scheduling",
    "titleFr": "Pratique 5 : Planification Calendar & Meet",
    "time": "6m"
  },
  {
    "index": 6,
    "titleEn": "Practice 6: Structured Docs & Permissions",
    "titleFr": "Pratique 6 : Docs Structurés & Droits Drive",
    "time": "6m"
  },
  {
    "index": 7,
    "titleEn": "Practice 7: Interactive Web App Dashboard",
    "titleFr": "Pratique 7 : Dashboard Web App Interactif",
    "time": "7m"
  },
  {
    "index": 8,
    "titleEn": "Practice 8: Time Triggers & Webhooks",
    "titleFr": "Pratique 8 : Déclencheurs Horaires & Webhooks",
    "time": "5m"
  },
  {
    "index": 9,
    "titleEn": "Production Quotas, Scopes & Best Practices",
    "titleFr": "Quotas, Scopes & Bonnes Pratiques",
    "time": "5m"
  }
],
  steps: [
  {
    index: 0,
    duration: 6,
    stepMetaEn: "Step 1 of 10 | Context, 5-Day Curriculum & Sandbox Setup",
    stepMetaFr: "Étape 1 sur 10 | Contexte, Programme 5 Jours & Initialisation",
    titleEn: "Automation with Google Apps Script Workshop | GDG - Google Workspace Training",
    titleFr: "Workshop Automatisation avec Google Apps Script | GDG - Formation Google Workspace",
    lastUpdatedIso: "2026-12-23",
    lastUpdatedEn: "December 23, 2026",
    lastUpdatedFr: "23 décembre 2026",
    finalCtaHref: "",
    finalCtaEn: "",
    finalCtaFr: "",
    render: Step1,
  },
  {
    index: 1,
    duration: 6,
    stepMetaEn: "Step 2 of 10 | Practice 1: Forms to Gmail Notification",
    stepMetaFr: "Étape 2 sur 10 | Pratique 1 : De Forms à Notification Gmail",
    titleEn: "Practice 1: Automated Responsive Confirmation Receipt on Form Submit",
    titleFr: "Pratique 1 : Accusé de Réception Automatique et Responsive sur Formulaire",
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
    stepMetaEn: "Step 3 of 10 | Practice 2: Google Contacts Ingestion",
    stepMetaFr: "Étape 3 sur 10 | Pratique 2 : Ingestion dans Google Contacts",
    titleEn: "Practice 2: Automatic Directory Ingestion into Google Contacts",
    titleFr: "Pratique 2 : Ingestion Automatisée du Répertoire dans Google Contacts",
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
    stepMetaEn: "Step 4 of 10 | Practice 3: Attendance Audit & Report",
    stepMetaFr: "Étape 4 sur 10 | Pratique 3 : Audit d'Assiduité & Rapport",
    titleEn: "Practice 3: Student Attendance Audit & Automated Teacher Digest",
    titleFr: "Pratique 3 : Audit d'Assiduité des Élèves et Rapport Enseignant Automatisé",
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
    stepMetaEn: "Step 5 of 10 | Practice 4: Vector E-Certificates with Slides",
    stepMetaFr: "Étape 5 sur 10 | Pratique 4 : E-Certificats avec Slides & PDF",
    titleEn: "Practice 4: Automated Vector E-Certificate Factory with Google Slides & PDF",
    titleFr: "Pratique 4 : Usine d'E-Certificats Vectoriels avec Google Slides et PDF",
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
    stepMetaEn: "Step 6 of 10 | Practice 5: Calendar & Google Meet Scheduling",
    stepMetaFr: "Étape 6 sur 10 | Pratique 5 : Planification Calendar & Meet",
    titleEn: "Practice 5: Automated Mentoring Sessions with Google Meet Video Links",
    titleFr: "Pratique 5 : Planification Automatique de Mentorat avec Liens Vidéo Meet",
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
    stepMetaEn: "Step 7 of 10 | Practice 6: Structured Docs & Permissions",
    stepMetaFr: "Étape 7 sur 10 | Pratique 6 : Docs Structurés & Droits Drive",
    titleEn: "Practice 6: Automated Workshop Evaluation Doc & Drive Governance",
    titleFr: "Pratique 6 : Rapport d'Évaluation dans Google Docs et Gouvernance Drive",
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
    duration: 7,
    stepMetaEn: "Step 8 of 10 | Practice 7: Interactive Web App Dashboard",
    stepMetaFr: "Étape 8 sur 10 | Pratique 7 : Dashboard Web App Interactif",
    titleEn: "Practice 7: Deploying an Interactive Web App Dashboard on Google Sheets",
    titleFr: "Pratique 7 : Déploiement d'un Dashboard Web App Interactif sur Google Sheets",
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
    duration: 5,
    stepMetaEn: "Step 9 of 10 | Practice 8: Time Triggers & Webhooks",
    stepMetaFr: "Étape 9 sur 10 | Pratique 8 : Déclencheurs Horaires & Webhooks",
    titleEn: "Practice 8: Time-Driven Cron Triggers, Webhooks & Google Sites Integration",
    titleFr: "Pratique 8 : Déclencheurs Horaires Automatiques, Webhooks et Intégration Google Sites",
    lastUpdatedIso: "",
    lastUpdatedEn: "",
    lastUpdatedFr: "",
    finalCtaHref: "",
    finalCtaEn: "",
    finalCtaFr: "",
    render: Step9,
  },
  {
    index: 9,
    duration: 5,
    stepMetaEn: "Step 10 of 10 | Production Quotas, Scopes & Best Practices",
    stepMetaFr: "Étape 10 sur 10 | Quotas, Scopes & Bonnes Pratiques",
    titleEn: "Production Quotas, Security Scopes & Best Practices",
    titleFr: "Quotas de Production, Scopes de Sécurité & Bonnes Pratiques",
    lastUpdatedIso: "",
    lastUpdatedEn: "",
    lastUpdatedFr: "",
    finalCtaHref: "/",
    finalCtaEn: "All codelabs",
    finalCtaFr: "Codelabs",
    render: Step10,
  }
  ],
};
