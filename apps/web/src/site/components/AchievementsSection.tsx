"use client";

import {
  communityImg,
  ffscImg,
  musantekMarkSvg,
  sautilmSvg,
} from "@repo/assets";
import {
  AppIcon,
  FlutterFireCampWordmark,
  MusanTekLogo,
} from "@repo/ui";
import { useSpaceUrls } from "@/lib/urls";
import { SpeakerCardStack } from "@/site/components/SpeakerCardStack";
import { AppConfig } from "@/site/data/config";
import type { PortfolioCopy } from "@/site/data/translations";

interface AchievementsSectionProps {
  copy: PortfolioCopy;
}

export function AchievementsSection({ copy }: AchievementsSectionProps) {
  const { codelab: codelabsHref, game: arcadeHref } = useSpaceUrls();

  return (
    <section className="achievements-section" id="about">
      <div className="section-container">
        <h2 className="section-title">{copy.aboutTitle}</h2>

        {/* Block 1: Founder & Software Engineer at MusanTek */}
        <div className="achievement-block" id="block-musantek">
          <div className="block-visual">
            <a
              href={AppConfig.links.musanTek}
              id="link-img-musantek"
              className="block-img-wrapper tilt-right"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={musantekMarkSvg.src}
                alt="MusanTek M logomark"
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
                className="block-img"
              />
            </a>
          </div>
          <div className="block-content">
            <h3 className="block-heading">
              {copy.block1HeadingPrefix}
              <MusanTekLogo className="block-heading-logo" />
            </h3>
            <p className="block-text">{copy.block1Text}</p>
            <div className="creator-platforms">
              <a
                href={AppConfig.links.hoplavox}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-btn"
                id="btn-hoplavox"
              >
                <AppIcon name="external" size={16} strokeWidth={1.7} className="platform-icon" />
                Hoplavox
              </a>
              <a
                href={AppConfig.links.bibuiz}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-btn"
                id="btn-bibuiz"
              >
                <AppIcon name="external" size={16} strokeWidth={1.7} className="platform-icon" />
                Bibuiz
              </a>
            </div>
            <a
              href={AppConfig.links.musanTek}
              className="block-link"
              id="link-musantek"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.blockLinkMore}
              <AppIcon name="arrowRight" size={16} strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* Block 2: Edge-AI Researcher & SautiLM Initiative */}
        <div className="achievement-block reverse" id="block-sautilm">
          <div className="block-visual">
            <a
              href={AppConfig.links.sautiLM}
              id="link-img-sautilm"
              className="block-img-wrapper tilt-left"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={sautilmSvg.src}
                alt="SautiLM Edge-AI Research Initiative"
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
                className="block-img"
              />
            </a>
          </div>
          <div className="block-content">
            <h3 className="block-heading">{copy.blockSautilmHeading}</h3>
            <p className="block-text">{copy.blockSautilmText}</p>
            <div className="stat-badge" id="badge-sautilm-offline">
              <span className="stat-number">100%</span>
              <span className="stat-label">{copy.blockSautilmStat}</span>
            </div>
            <a
              href={AppConfig.links.sautiLM}
              className="block-link"
              id="link-sautilm"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.blockLinkMore}
              <AppIcon name="arrowRight" size={16} strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* Block 3: FlutterFire Summer Camp Organizer */}
        <div className="achievement-block" id="block-flutterfire">
          <div className="block-visual">
            <a
              href={AppConfig.links.flutterFireSummer}
              id="link-img-flutterfire"
              className="block-img-wrapper stack-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={ffscImg.src}
                alt="FlutterFire Summer Camp Illustration"
                width={1000}
                height={1000}
                loading="lazy"
                decoding="async"
                className="block-img"
              />
            </a>
          </div>
          <div className="block-content">
            <h3 className="block-heading">
              {copy.block2HeadingPrefix}
              <FlutterFireCampWordmark />
            </h3>
            <p className="block-text">{copy.block2TextPrefix}</p>
            <div className="stat-badge" id="badge-camp-participants">
              <span className="stat-number">1 000+</span>
              <span className="stat-label">{copy.block2Stat}</span>
            </div>
            <a
              href={AppConfig.links.flutterFireSummer}
              className="block-link"
              id="link-flutterfire"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.blockLinkMore}
              <AppIcon name="arrowRight" size={16} strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* Block 4: GDG Leadership */}
        <div className="achievement-block reverse" id="block-gdg">
          <div className="block-visual">
            <a
              href={AppConfig.links.gdgCampus}
              id="link-img-gdg"
              className="block-img-wrapper tilt-left"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={communityImg.src}
                alt="GDG Leadership Community"
                width={1400}
                height={934}
                loading="lazy"
                decoding="async"
                className="block-img"
              />
            </a>
          </div>
          <div className="block-content">
            <h3 className="block-heading">{copy.block3Heading}</h3>
            <p className="block-text">
              {copy.block3TextPrefix}
              <strong>
                <span className="font-mono">{copy.block3TextHighlight}</span>
              </strong>
              {copy.block3TextSuffix}
            </p>
            <div className="stat-badge" id="badge-students-count">
              <span className="stat-number">500+</span>
              <span className="stat-label">{copy.block3Stat}</span>
            </div>
            <a
              href={AppConfig.links.gdgCampus}
              className="block-link"
              id="link-gdg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.blockLinkMore}
              <AppIcon name="arrowRight" size={16} strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* Block 5: Content Creator & Speaker */}
        <div className="achievement-block" id="block-creator">
          <div className="block-visual">
            <SpeakerCardStack />
          </div>
          <div className="block-content">
            <h3 className="block-heading">{copy.block4Heading}</h3>
            <p className="block-text">
              {copy.block4TextPrefix}
              <FlutterFireCampWordmark />
              {copy.block4TextSuffix}
            </p>
            <div className="creator-platforms">
              <a
                href={AppConfig.links.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-btn"
                id="btn-medium"
              >
                <AppIcon name="medium" size={20} strokeWidth={1.5} className="platform-icon" />
                {copy.block4Articles}
              </a>
              <a
                href={AppConfig.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-btn"
                id="btn-youtube"
              >
                <AppIcon name="youtube" size={20} strokeWidth={1.5} className="platform-icon" />
                {copy.block4Videos}
              </a>
              <a
                href={codelabsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-btn"
                id="btn-codelabs"
              >
                <AppIcon name="codeFolder" size={20} strokeWidth={1.5} className="platform-icon" />
                {copy.block4Codelabs}
              </a>
              <a
                href={arcadeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-btn"
                id="btn-arcade"
              >
                <AppIcon name="game" size={20} strokeWidth={1.5} className="platform-icon" />
                {copy.block4Arcade}
              </a>
            </div>
            <a
              href={AppConfig.links.medium}
              className="block-link"
              id="link-creator"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.blockLinkMore}
              <AppIcon name="arrowRight" size={16} strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
