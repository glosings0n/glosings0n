"use client";

import { LegalPageShell } from "@/site/components/LegalPageShell";
import Link from "next/link";

export function TermsOfUseClient() {
  return (
    <LegalPageShell
      active="terms"
      badgeEn="Terms of Use"
      badgeFr="Conditions générales d'utilisation"
      titleEn="Terms of Use"
      titleFr="Conditions générales d'utilisation"
      updatedIso="2026-12-27"
      updatedEn="December 27, 2026"
      updatedFr="27 décembre 2026"
      renderBody={(lang) =>
        lang === "fr" ? (
          <>
            <section className="privacy-card">
              <h2>1. Objet et accès</h2>
              <p>
                Les présentes conditions régissent l&apos;accès gratuit aux
                espaces publics de <strong>glosings0n</strong> : portfolio (
                <code>www.glosings0n.dev</code>), codelabs (
                <code>codelab.glosings0n.dev</code>) et mini-jeux
                d&apos;échauffement (<code>game.glosings0n.dev</code>). En
                utilisant ces services, vous acceptez ces conditions.
              </p>
            </section>

            <section className="privacy-card">
              <h2>2. Bon usage des sessions Arcade</h2>
              <p>
                Lors de votre participation à une salle en direct sur{" "}
                <code>game.glosings0n.dev</code>, vous vous engagez à :
              </p>
              <ul>
                <li>
                  Choisir un pseudo respectueux, adapté à une projection en
                  conférence ou atelier étudiant (sans propos injurieux,
                  diffamatoires ou inappropriés).
                </li>
                <li>
                  Ne pas automatiser les parties, ne pas falsifier les requêtes
                  réseau et ne pas tenter de contourner le nombre maximal
                  d&apos;essais ou les règles de sécurité.
                </li>
              </ul>
              <p>
                L&apos;organisateur se réserve le droit de supprimer sans
                préavis tout score ou pseudo non conforme afin de préserver la
                qualité et l&apos;équité de la session.
              </p>
            </section>

            <section className="privacy-card">
              <h2>3. Guides techniques et exemples de code</h2>
              <p>
                Les codelabs et extraits de code publiés sur{" "}
                <code>codelab.glosings0n.dev</code> sont fournis à titre
                éducatif, « en l&apos;état ». Il vous appartient de vérifier
                leur compatibilité, la sécurité et les conditions d&apos;usage
                des SDK tiers avant tout déploiement en production.
              </p>
            </section>

            <section className="privacy-card">
              <h2>4. Disponibilité et données personnelles</h2>
              <p>
                Les services sont fournis gratuitement, sans garantie de
                disponibilité ininterrompue. Le traitement de vos données est
                détaillé dans notre{" "}
                <Link href="/privacy">Politique de confidentialité</Link>.
              </p>
            </section>

            <section className="privacy-card">
              <h2>5. Droit applicable et contact</h2>
              <p>
                Ces conditions sont régies par le droit de la République
                démocratique du Congo, sans préjudice des règles impératives
                applicables aux visiteurs résidant à l&apos;étranger. Pour toute
                question :{" "}
                <a href="mailto:glosings0n.dev@gmail.com">
                  glosings0n.dev@gmail.com
                </a>
                .
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="privacy-card">
              <h2>1. Scope and Access</h2>
              <p>
                These Terms of Use govern free access to the public spaces of{" "}
                <strong>glosings0n</strong>: the portfolio (
                <code>www.glosings0n.dev</code>), engineering codelabs (
                <code>codelab.glosings0n.dev</code>), and warm-up mini-games (
                <code>game.glosings0n.dev</code>). By using these services, you
                agree to these terms.
              </p>
            </section>

            <section className="privacy-card">
              <h2>2. Fair Play in Live Arcade Sessions</h2>
              <p>
                When joining a live room on <code>game.glosings0n.dev</code>,
                you agree to:
              </p>
              <ul>
                <li>
                  Pick a respectful username suitable for live conference and
                  student projector screens (no offensive, harassing, or
                  inappropriate text).
                </li>
                <li>
                  Refrain from automating gameplay, forging network requests, or
                  attempting to bypass attempt limits or security rules.
                </li>
              </ul>
              <p>
                The event organizer may remove any non-compliant username or
                score without prior notice to keep the session fair and safe.
              </p>
            </section>

            <section className="privacy-card">
              <h2>3. Codelabs and Code Samples</h2>
              <p>
                Engineering guides and code snippets on{" "}
                <code>codelab.glosings0n.dev</code> are provided for educational
                purposes on an &quot;as-is&quot; basis. You remain responsible
                for reviewing security, dependencies, and third-party SDK terms
                before deploying code to production.
              </p>
            </section>

            <section className="privacy-card">
              <h2>4. Availability and Privacy</h2>
              <p>
                These free public services are provided without a guarantee of
                uninterrupted uptime. Data handling is detailed in our{" "}
                <Link href="/privacy">Privacy Policy</Link>.
              </p>
            </section>

            <section className="privacy-card">
              <h2>5. Governing Law and Contact</h2>
              <p>
                These terms are governed by the laws of the Democratic Republic
                of the Congo, without prejudice to mandatory consumer or digital
                rights in your jurisdiction. Questions can be sent to{" "}
                <a href="mailto:glosings0n.dev@gmail.com">
                  glosings0n.dev@gmail.com
                </a>
                .
              </p>
            </section>
          </>
        )
      }
    />
  );
}
