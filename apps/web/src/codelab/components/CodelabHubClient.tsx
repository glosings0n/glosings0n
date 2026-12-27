"use client";

import {
  AppIcon,
  FlutterFireCampWordmark,
  MusanTekWordmark,
} from "@repo/ui";
import { CODELAB_CATALOG } from "@/codelab/data/catalog";
import { useSpaceUrls } from "@/lib/urls";
import Link from "next/link";
import { Bilingual } from "./Bilingual";
import { CodelabTopbar } from "./CodelabTopbar";

export function CodelabHubClient() {
  const currentYear = new Date().getFullYear();
  const { portfolio: portfolioHref, game: arcadeHref } = useSpaceUrls();

  return (
    <>
      <CodelabTopbar />

      <main id="main-content" className="hub-container">
        <section className="hub-hero">
          <h1 className="hub-title">
            <Bilingual
              en="Hands-On Engineering Codelabs"
              fr="Codelabs d'Ingénierie Pratiques"
            />
          </h1>
          <p className="hub-subtitle lang-en">
            Practical, production-tested guides and interactive workshops on Edge
            AI, Full-Stack Agentic Dart, Hybrid AI, and Flutter architectures by{" "}
            <a href={portfolioHref} className="hub-inline-link">
              <strong>Georges Byona</strong> (
              <span className="font-mono">@glosings0n</span>)
            </a>
            , Founder @{" "}
            <a
              href="https://www.musantek.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hub-inline-link"
            >
              <MusanTekWordmark />
            </a>{" "}
            &amp; Founder @{" "}
            <a
              href="https://flutterfirecamp.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="ffsc-brand hub-inline-link"
            >
              <FlutterFireCampWordmark />
            </a>
            .
          </p>
          <p className="hub-subtitle lang-fr">
            Guides pratiques testés en production et ateliers interactifs sur
            l&apos;Edge AI, le Full-Stack Agentic Dart, l&apos;IA Hybride et les
            architectures Flutter par{" "}
            <a href={portfolioHref} className="hub-inline-link">
              <strong>Georges Byona</strong> (
              <span className="font-mono">@glosings0n</span>)
            </a>
            , Fondateur @{" "}
            <a
              href="https://www.musantek.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hub-inline-link"
            >
              <MusanTekWordmark />
            </a>{" "}
            &amp; Fondateur du{" "}
            <a
              href="https://flutterfirecamp.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="ffsc-brand hub-inline-link"
            >
              <FlutterFireCampWordmark />
            </a>
            .
          </p>
        </section>

        <section className="codelab-card-grid">
          {CODELAB_CATALOG.map((card) => (
            <Link
              key={card.slug}
              href={`/${card.slug}`}
              id={card.id}
              data-codelab-slug={card.slug}
              className="codelab-card"
            >
              <h2>
                <Bilingual en={card.titleEn} fr={card.titleFr} />
              </h2>
              <p className="lang-en">{card.summaryEn}</p>
              <p className="lang-fr">{card.summaryFr}</p>
              <div className="card-tags">
                {card.tags.map((tag) => (
                  <span key={tag} className="card-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="card-footer">
                <span className="card-meta">
                  <AppIcon name="clock" size={14} strokeWidth={2} />
                  <Bilingual en={card.metaEn} fr={card.metaFr} />
                </span>
                <span className="card-cta">
                  <Bilingual en="Start" fr="Démarrer" />
                  <AppIcon name="arrowRight" size={14} strokeWidth={2} />
                </span>
              </div>
            </Link>
          ))}
        </section>
      </main>

      <footer className="hub-footer">
        <div className="hub-footer-container">
          <p className="hub-copyright">
            &copy; <span id="current-year">{currentYear}</span>{" "}
            <a href={portfolioHref} className="hub-footer-link font-mono">
              glosings0n
            </a>
          </p>
          <nav className="hub-footer-links" aria-label="Ecosystem">
            <a href={portfolioHref} className="hub-footer-link">
              Portfolio
            </a>
            <a href={arcadeHref} className="hub-footer-link">
              Arcade
            </a>
            <a
              href="https://www.musantek.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hub-footer-link"
            >
              <MusanTekWordmark />
            </a>
            <a
              href="https://sautilm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hub-footer-link"
            >
              SautiLM
            </a>
            <a
              href="https://flutterfirecamp.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hub-footer-link"
            >
              FlutterFire Camp
            </a>
            <a href={`${portfolioHref}/legal`} className="hub-footer-link">
              <Bilingual en="Legal" fr="Mentions légales" />
            </a>
            <a href={`${portfolioHref}/privacy`} className="hub-footer-link">
              <Bilingual en="Privacy" fr="Confidentialité" />
            </a>
            <a href={`${portfolioHref}/terms`} className="hub-footer-link">
              <Bilingual en="Terms" fr="CGU" />
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
