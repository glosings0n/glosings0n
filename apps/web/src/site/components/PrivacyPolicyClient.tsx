"use client";

import { LegalPageShell } from "@/site/components/LegalPageShell";
import Link from "next/link";

export function PrivacyPolicyClient() {
  return (
    <LegalPageShell
      active="privacy"
      badgeEn="Legal & Privacy"
      badgeFr="Légal et confidentialité"
      titleEn="Privacy Policy"
      titleFr="Politique de confidentialité"
      updatedIso="2026-12-27"
      updatedEn="December 27, 2026"
      updatedFr="27 décembre 2026"
      renderBody={(lang) =>
        lang === "fr" ? (
          <>
            <section className="privacy-card">
              <h2>1. Champ d&apos;application</h2>
              <p>
                Cette politique décrit comment <strong>glosings0n</strong>{" "}
                (édité par Georges Byona) traite les données lorsque vous
                visitez{" "}
                <Link href="/">
                  <code>https://www.glosings0n.dev</code>
                </Link>
                , consultez les guides sur{" "}
                <a
                  href="https://codelab.glosings0n.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <code>https://codelab.glosings0n.dev</code>
                </a>{" "}
                ou participez à une session sur{" "}
                <a
                  href="https://game.glosings0n.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <code>https://game.glosings0n.dev</code>
                </a>
                .
              </p>
            </section>

            <section className="privacy-card">
              <h2>2. Données collectées</h2>
              <p>
                Nous appliquons le principe de minimisation : seules les données
                strictement nécessaires au fonctionnement du site et des
                sessions d&apos;événement sont traitées.
              </p>
              <ul>
                <li>
                  <strong>
                    Participants sur <code>game.glosings0n.dev</code> :
                  </strong>{" "}
                  aucune adresse e-mail ni compte Google n&apos;est demandé aux
                  joueurs. Pour enregistrer votre score dans une salle en
                  direct, Firebase Authentication crée un identifiant anonyme
                  temporaire (<code>uid</code>) associé uniquement au pseudo que
                  vous saisissez, à la mascotte choisie, à votre meilleur score,
                  au nombre d&apos;essais et aux statistiques compactes de
                  partie (<code>accuracy</code>, <code>streak</code>,{" "}
                  <code>deltaMs</code>, <code>tapsPerSec</code>).
                </li>
                <li>
                  <strong>
                    Stockage local du navigateur (<code>localStorage</code>) :
                  </strong>{" "}
                  les préférences de langue (<code>EN</code>/<code>FR</code>),
                  de thème (clair/sombre), votre dernier pseudo/mascotte Arcade
                  et vos records en mode solo restent uniquement sur votre
                  appareil.
                </li>
                <li>
                  <strong>
                    Administration sur <code>gh.glosings0n.dev</code> :
                  </strong>{" "}
                  la console d&apos;organisation utilise Google Sign-In via
                  Firebase Authentication (<code>openid</code>,{" "}
                  <code>email</code>, <code>profile</code>) uniquement pour
                  vérifier côté serveur l&apos;identité des organisateurs
                  autorisés. Aucune donnée de profil administrateur n&apos;est
                  publiée dans les salles publiques.
                </li>
                <li>
                  <strong>Mesure d&apos;audience sans cookie :</strong> les
                  pages publiques (<code>www</code>, <code>codelab</code>,{" "}
                  <code>game</code>) utilisent Vercel Web Analytics pour des
                  statistiques agrégées anonymes, sans cookie de suivi ni profil
                  publicitaire. Ce suivi est totalement désactivé sur la console
                  d&apos;administration.
                </li>
              </ul>
            </section>

            <section className="privacy-card">
              <h2>3. Cookies, polices et ressources tierces</h2>
              <p>
                Le site ne dépose aucun cookie publicitaire ou de suivi tiers et
                ne charge aucune police externe ni script publicitaire dans
                votre navigateur (les polices sont auto-hébergées sur nos
                domaines). Seul le stockage technique du navigateur nécessaire à
                la session Firebase et aux préférences d&apos;affichage est
                utilisé.
              </p>
            </section>

            <section className="privacy-card">
              <h2>4. Sous-traitants techniques</h2>
              <p>
                Aucune donnée n&apos;est vendue, louée ou cédée à des courtiers
                ou régies publicitaires. Les données sont traitées uniquement
                par :
              </p>
              <ul>
                <li>
                  <strong>Vercel Inc.</strong> : hébergement HTTPS des
                  applications Next.js et mesure d&apos;audience anonyme sans
                  cookie (pages publiques).
                </li>
                <li>
                  <strong>Google Firebase (Google LLC)</strong> :
                  authentification anonyme des joueurs, authentification Google
                  de l&apos;organisateur, stockage Cloud Firestore des
                  classements de session et protection anti-abus Firebase App
                  Check (reCAPTCHA v3 lorsque activé).
                </li>
              </ul>
            </section>

            <section className="privacy-card">
              <h2>5. Durée de conservation et sécurité</h2>
              <ul>
                <li>
                  <strong>Conservation :</strong> les scores et classements de
                  session sont conservés tant que la session reste ouverte ou
                  archivée pour le récapitulatif de l&apos;événement, ou
                  jusqu&apos;à suppression par l&apos;organisateur ou sur simple
                  demande du participant.
                </li>
                <li>
                  <strong>Sécurité :</strong> tous les échanges sont chiffrés en
                  HTTPS/TLS. Les écritures Firestore sont contrôlées côté
                  serveur par des règles de sécurité strictes (listes blanches
                  de champs, bornes de scores, horodatages serveur) et des
                  en-têtes HTTP de sécurité.
                </li>
              </ul>
            </section>

            <section className="privacy-card">
              <h2>6. Vos droits et contact</h2>
              <p>
                Conformément au Code du numérique de la RDC et au RGPD pour les
                visiteurs européens, vous disposez d&apos;un droit d&apos;accès,
                de rectification et de suppression des scores ou données vous
                concernant. Pour toute demande :
              </p>
              <p className="privacy-contact">
                <strong>Georges Byona (glosings0n)</strong>
                <br />
                E-mail :{" "}
                <a href="mailto:glosings0n.dev@gmail.com">
                  glosings0n.dev@gmail.com
                </a>
                <br />
                Site : <Link href="/">https://www.glosings0n.dev</Link>
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="privacy-card">
              <h2>1. Scope</h2>
              <p>
                This Privacy Policy explains how <strong>glosings0n</strong>{" "}
                (operated by Georges Byona) handles data when you visit{" "}
                <Link href="/">
                  <code>https://www.glosings0n.dev</code>
                </Link>
                , read engineering guides on{" "}
                <a
                  href="https://codelab.glosings0n.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <code>https://codelab.glosings0n.dev</code>
                </a>
                , or join live warm-up sessions on{" "}
                <a
                  href="https://game.glosings0n.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <code>https://game.glosings0n.dev</code>
                </a>
                .
              </p>
            </section>

            <section className="privacy-card">
              <h2>2. Information We Collect</h2>
              <p>
                We collect only the strict minimum needed to run site
                preferences and live event sessions:
              </p>
              <ul>
                <li>
                  <strong>
                    Players on <code>game.glosings0n.dev</code>:
                  </strong>{" "}
                  no email address or Google account is requested from players.
                  To submit a score to a live room, Firebase Authentication
                  creates an anonymous session identifier (<code>uid</code>)
                  linked only to your chosen leaderboard username, mascot, best
                  score, attempt count, and compact gameplay metrics (
                  <code>accuracy</code>, <code>streak</code>,{" "}
                  <code>deltaMs</code>, <code>tapsPerSec</code>).
                </li>
                <li>
                  <strong>
                    Local browser storage (<code>localStorage</code>):
                  </strong>{" "}
                  interface language (<code>EN</code>/<code>FR</code>), theme
                  (dark/light), last chosen Arcade username/mascot, and solo
                  practice personal bests stay locally on your device.
                </li>
                <li>
                  <strong>
                    Event organizers on <code>gh.glosings0n.dev</code>:
                  </strong>{" "}
                  the private studio console uses Google Sign-In via Firebase
                  Authentication (<code>openid</code>, <code>email</code>,{" "}
                  <code>profile</code>) strictly to verify authorized organizer
                  access server-side. No organizer profile data is published on
                  public session documents.
                </li>
                <li>
                  <strong>Cookieless audience metrics:</strong> public spaces (
                  <code>www</code>, <code>codelab</code>, <code>game</code>) use
                  Vercel Web Analytics for anonymous, aggregated traffic metrics
                  without tracking cookies or ad profiles. Analytics are
                  disabled on the private admin console.
                </li>
              </ul>
            </section>

            <section className="privacy-card">
              <h2>3. Cookies, Fonts, and Third-Party Resources</h2>
              <p>
                We do not set advertising or cross-site tracking cookies and do
                not load third-party fonts or ad scripts in your browser (all
                fonts are self-hosted on our domains). Only technical browser
                storage required for Firebase sessions and UI preferences is
                used.
              </p>
            </section>

            <section className="privacy-card">
              <h2>4. Infrastructure Service Providers</h2>
              <p>
                We never sell, rent, or trade your data. Data is processed only
                by the infrastructure providers required to deliver the platform:
              </p>
              <ul>
                <li>
                  <strong>Vercel Inc.:</strong> encrypted HTTPS hosting for the
                  Next.js platform and cookieless aggregated analytics on public
                  pages.
                </li>
                <li>
                  <strong>Google Firebase (Google LLC):</strong> anonymous
                  player authentication, organizer Google Sign-In verification,
                  Cloud Firestore storage for live session leaderboards, and
                  Firebase App Check anti-abuse protection (reCAPTCHA v3 when
                  enabled).
                </li>
              </ul>
            </section>

            <section className="privacy-card">
              <h2>5. Retention and Security</h2>
              <ul>
                <li>
                  <strong>Retention:</strong> event session scores remain stored
                  while a session is active or archived for speaker recaps, or
                  until removed by the organizer or requested by the
                  participant.
                </li>
                <li>
                  <strong>Security:</strong> all traffic is encrypted over
                  HTTPS/TLS. Cloud Firestore access is enforced server-side with
                  strict field allowlists, per-game score bounds, server
                  timestamps, and HTTP security headers.
                </li>
              </ul>
            </section>

            <section className="privacy-card">
              <h2>6. Your Rights and Contact</h2>
              <p>
                You may request access to, correction of, or permanent deletion
                of any leaderboard entry or data associated with you at any
                time:
              </p>
              <p className="privacy-contact">
                <strong>Georges Byona (glosings0n)</strong>
                <br />
                Email:{" "}
                <a href="mailto:glosings0n.dev@gmail.com">
                  glosings0n.dev@gmail.com
                </a>
                <br />
                Website: <Link href="/">https://www.glosings0n.dev</Link>
              </p>
            </section>
          </>
        )
      }
    />
  );
}
