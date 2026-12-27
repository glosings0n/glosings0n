"use client";

import { LegalPageShell } from "@/site/components/LegalPageShell";
import { MusanTekWordmark } from "@repo/ui";
import Link from "next/link";

export function LegalNoticeClient() {
  return (
    <LegalPageShell
      active="legal"
      badgeEn="Legal Notice"
      badgeFr="Mentions légales"
      titleEn="Legal Notice"
      titleFr="Mentions légales"
      updatedIso="2026-12-27"
      updatedEn="December 27, 2026"
      updatedFr="27 décembre 2026"
      renderBody={(lang) =>
        lang === "fr" ? (
          <>
            <section className="privacy-card">
              <h2>1. Éditeur du site</h2>
              <p>
                Les sites <code>www.glosings0n.dev</code>,{" "}
                <code>codelab.glosings0n.dev</code> et{" "}
                <code>game.glosings0n.dev</code> sont édités à titre personnel
                par <strong>Georges Byona</strong> (<code>@glosings0n</code>),
                ingénieur logiciel et chercheur Edge-AI basé en République
                démocratique du Congo.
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

            <section className="privacy-card">
              <h2>2. Hébergement</h2>
              <p>
                L&apos;infrastructure web est hébergée par{" "}
                <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina,
                CA 91723, États-Unis (
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://vercel.com
                </a>
                ). Les données temps réel des sessions Arcade sont hébergées sur
                Google Cloud / Firebase (Google LLC).
              </p>
            </section>

            <section className="privacy-card">
              <h2>3. Propriété intellectuelle</h2>
              <p>
                Sauf mention contraire, les textes, illustrations originales,
                interfaces, mini-jeux et supports pédagogiques publiés sur{" "}
                <code>glosings0n.dev</code> sont la propriété de Georges Byona.
                Les extraits de code des codelabs peuvent être réutilisés dans
                vos projets dans le respect des licences des SDK tiers employés.
              </p>
              <p>
                Les marques, noms et logos tiers mentionnés (notamment{" "}
                <MusanTekWordmark />, SautiLM, Flutter, Dart, Firebase, Google
                Cloud, Android et Google Workspace) appartiennent à leurs
                propriétaires respectifs.
              </p>
            </section>

            <section className="privacy-card">
              <h2>4. Responsabilité et liens externes</h2>
              <p>
                Nous veillons à la qualité et à la mise à jour régulière des
                guides techniques publiés, sans pouvoir garantir l&apos;absence
                d&apos;évolution ultérieure des bibliothèques tierces. Les liens
                vers des sites externes sont fournis à titre informatif et ne
                sauraient engager notre responsabilité quant à leur contenu.
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="privacy-card">
              <h2>1. Publisher</h2>
              <p>
                The websites <code>www.glosings0n.dev</code>,{" "}
                <code>codelab.glosings0n.dev</code>, and{" "}
                <code>game.glosings0n.dev</code> are published personally by{" "}
                <strong>Georges Byona</strong> (<code>@glosings0n</code>),
                Software Engineer and Edge-AI Researcher based in the Democratic
                Republic of the Congo.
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

            <section className="privacy-card">
              <h2>2. Hosting Provider</h2>
              <p>
                The web platform is hosted by <strong>Vercel Inc.</strong>, 440
                N Barranca Ave #4133, Covina, CA 91723, United States (
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://vercel.com
                </a>
                ). Real-time Arcade session state is hosted on Google Cloud /
                Firebase (Google LLC).
              </p>
            </section>

            <section className="privacy-card">
              <h2>3. Intellectual Property</h2>
              <p>
                Unless otherwise stated, original prose, visuals, UI components,
                mini-games, and educational materials published under{" "}
                <code>glosings0n.dev</code> belong to Georges Byona. Code
                samples in codelabs may be reused in your own projects subject
                to the respective licenses of the third-party SDKs used.
              </p>
              <p>
                Third-party trademarks and brand names referenced on the site
                (including <MusanTekWordmark />, SautiLM, Flutter, Dart,
                Firebase, Google Cloud, Android, and Google Workspace) remain
                the property of their respective owners.
              </p>
            </section>

            <section className="privacy-card">
              <h2>4. Liability and External Links</h2>
              <p>
                Technical guides are verified against current SDKs at their
                update date, though third-party APIs may evolve over time. Links
                to external websites are provided for reference and remain under
                the responsibility of their respective publishers.
              </p>
            </section>
          </>
        )
      }
    />
  );
}
