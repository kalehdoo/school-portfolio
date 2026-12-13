"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import Link from "next/link";
import Image from "next/image";
import { BrandMark } from "./brand-mark";
import DownloadLessonButton from "./download-lesson-button";
import {
  chapterSections,
  ncertSource,
  sectorData,
  sectors,
} from "./lesson-data";

const storyStages = [
  {
    name: "A farmer grows wheat",
    sector: "Primary",
    kind: "field",
    color: "#287A4E",
    note: "A crop is grown from natural resources.",
  },
  {
    name: "A factory makes biscuits",
    sector: "Secondary",
    kind: "factory",
    color: "#BF3D52",
    note: "Wheat is processed into a finished good.",
  },
  {
    name: "A shopkeeper sells them",
    sector: "Services",
    kind: "shop",
    color: "#246B98",
    note: "Trade brings the product to the customer.",
  },
  {
    name: "A family takes them home",
    sector: "Final use",
    kind: "home",
    color: "#8C7047",
    note: "The biscuits are ready for the consumer.",
  },
] as const;

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function useRevealOnScroll(ref: RefObject<HTMLDivElement | null>) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof window.IntersectionObserver !== "function") {
      const frame = window.requestAnimationFrame(() => setIsRevealed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return isRevealed;
}

function StageIllustration({ kind }: { kind: (typeof storyStages)[number]["kind"] }) {
  if (kind === "field") {
    return (
      <svg viewBox="0 0 220 160" aria-hidden="true" className="stage-illustration">
        <circle cx="174" cy="31" r="13" fill="#D9A94F" />
        <path d="M0 104c41-21 73-25 111-8 39 17 74 9 109-8v72H0z" fill="#E5D9B4" />
        <path d="M0 124c41-20 73-21 111-5 39 16 74 8 109-7v48H0z" fill="#AFC398" />
        <path d="M16 150h190M25 137h180M41 124h162" fill="none" stroke="#287A4E" strokeWidth="2" opacity=".7" />
        <path d="M89 119V62m0 22-13-13m13 26 15-15M124 119V50m0 24-12-12m12 27 13-15" fill="none" stroke="#287A4E" strokeWidth="4" strokeLinecap="round" />
        <path d="M89 64c-10-6-12-14-10-20 8 2 12 8 10 20Zm0 10c10-7 13-14 11-21-9 3-13 9-11 21Zm35-25c-10-5-12-13-9-19 8 2 11 8 9 19Zm0 10c9-7 12-13 9-20-8 3-11 9-9 20Z" fill="#D8B85A" />
        <path d="M50 110c-2-14 7-25 21-28l8 13-4 18" fill="#C87016" />
        <circle cx="70" cy="78" r="9" fill="#9A6240" />
        <path d="M60 77c2-9 15-12 21-5l-2 4H60Z" fill="#E3C47B" />
        <path d="m60 97-9 16m21-17 11 16" stroke="#26352E" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "factory") {
    return (
      <svg viewBox="0 0 220 160" aria-hidden="true" className="stage-illustration">
        <path d="M31 70 78 43v20l45-24v31h66v76H31z" fill="#E9B8A7" />
        <path d="M31 70 78 43v20l45-24v31" fill="none" stroke="#BF3D52" strokeWidth="4" strokeLinejoin="round" />
        <path d="M54 142V98h29v44m15 0V98h29v44m15 0v-31h34v31" fill="#FFFFFF" stroke="#BF3D52" strokeWidth="3" />
        <path d="M151 69V30h20v39" fill="#F28C7C" stroke="#BF3D52" strokeWidth="3" />
        <path d="M158 23c-7-10 8-11 2-20m9 17c-4-7 7-10 3-15" fill="none" stroke="#8F8C7F" strokeWidth="3" strokeLinecap="round" />
        <rect x="138" y="95" width="31" height="28" rx="4" fill="#FFE19A" stroke="#BF3D52" strokeWidth="2" />
        <path d="M144 108h19m-14-7 5-4 5 4" fill="none" stroke="#BF3D52" strokeWidth="2" strokeLinecap="round" />
        <path d="M22 146h180" stroke="#26352E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "shop") {
    return (
      <svg viewBox="0 0 220 160" aria-hidden="true" className="stage-illustration">
        <path d="M37 67h148v78H37z" fill="#D7EEF8" stroke="#246B98" strokeWidth="3" />
        <path d="M28 66 44 31h134l16 35H28Z" fill="#FFFFFF" stroke="#246B98" strokeWidth="3" />
        <path d="M31 62h162c0 15-12 23-25 15-10 11-23 11-34 0-12 11-25 11-36 0-12 11-24 11-35 0-13 8-27 0-32-15Z" fill="#8ED3EC" stroke="#246B98" strokeWidth="3" />
        <path d="M56 92h53v53H56zm69 2h41v25h-41z" fill="#FFFFFF" stroke="#246B98" strokeWidth="3" />
        <rect x="128" y="103" width="22" height="15" rx="3" fill="#D6A450" />
        <path d="M137 102v17" stroke="#A97124" strokeWidth="2" />
        <path d="M23 146h174" stroke="#26352E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 160" aria-hidden="true" className="stage-illustration">
      <path d="m42 78 68-53 68 53v69H42z" fill="#E5D8BC" stroke="#8C7047" strokeWidth="3" strokeLinejoin="round" />
      <path d="m31 81 79-62 79 62" fill="none" stroke="#8C7047" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M88 147V99a22 22 0 0 1 44 0v48" fill="#A4DF9B" stroke="#287A4E" strokeWidth="3" />
      <circle cx="110" cy="95" r="7" fill="#9A6240" />
      <path d="m99 118 11-12 12 12" fill="none" stroke="#287A4E" strokeWidth="3" />
      <path d="M74 87h18v20H74zm55-3h19v23h-19z" fill="#FFFCF5" stroke="#8C7047" strokeWidth="2" />
      <path d="M73 147h75" stroke="#8C7047" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function SectorComparison() {
  const [metric, setMetric] = useState<"gva" | "employment">("gva");
  const chartRef = useRef<HTMLDivElement>(null);
  const chartRevealed = useRevealOnScroll(chartRef);
  const chart = sectorData[metric];
  const title = metric === "gva" ? "Share of GVA" : "Share of employment";

  function valueLabel(value: number) {
    return `${chart.approximate ? "≈" : ""}${value}%`;
  }

  return (
    <div
      className={`comparison-card${chartRevealed ? " is-revealed" : ""}`}
      data-metric={metric}
      ref={chartRef}
    >
      <div className="comparison-head">
        <div>
          <p className="eyebrow">Two measures · same three sectors</p>
          <h3 id="chart-title">{title}</h3>
        </div>
        <div className="chart-tabs" role="tablist" aria-label="Choose what to compare">
          <button
            type="button"
            role="tab"
            aria-selected={metric === "gva"}
            className={metric === "gva" ? "is-selected" : ""}
            onClick={() => setMetric("gva")}
          >
            GVA
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={metric === "employment"}
            className={metric === "employment" ? "is-selected" : ""}
            onClick={() => setMetric("employment")}
          >
            Employment
          </button>
        </div>
      </div>

      <div className="sector-legend" aria-label="Sector key">
        {sectors.map((sector) => (
          <span key={sector.name}>
            <i style={{ backgroundColor: sector.color }} />
            {sector.shortName}
          </span>
        ))}
      </div>

      <div className="bar-chart" key={metric} role="group" aria-labelledby="chart-title">
        {chart.years.map((year) => (
          <div className="year-column" key={year.year}>
            <div
              className="bar-stack"
              role="img"
              aria-label={`${year.year}: ${sectors
                .map((sector) => `${sector.name} ${valueLabel(year.values[sector.name])}`)
                .join(", ")}`}
            >
              {sectors.map((sector) => (
                <div
                  className="bar-segment"
                  key={sector.name}
                  style={{
                    backgroundColor: sector.color,
                    flexBasis: `${year.values[sector.name]}%`,
                  }}
                  title={`${sector.name}: ${valueLabel(year.values[sector.name])}`}
                >
                  {year.values[sector.name] >= 18 && (
                    <span>{valueLabel(year.values[sector.name])}</span>
                  )}
                </div>
              ))}
            </div>
            <p className="year-label">{year.year}</p>
            <div className="bar-values">
              {sectors.map((sector) => (
                <span key={sector.name}>
                  <i style={{ backgroundColor: sector.color }} />
                  {sector.shortName} <b>{valueLabel(year.values[sector.name])}</b>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="chart-reading">
        {metric === "gva"
          ? "Services grew to the largest share of GVA. NCERT’s Graph 2 has a 0–100% axis but no printed sector values; these figures are approximate readings of its bars."
          : "Agriculture still employed 44% of workers in 2017–18, even as its share of GVA fell. The percentages are printed in NCERT’s Graph 3."}
      </p>
    </div>
  );
}

export default function LessonExperience() {
  const [storyPlaying, setStoryPlaying] = useState(false);
  const [storyStep, setStoryStep] = useState(0);
  const [projectionMode, setProjectionMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [answerOpen, setAnswerOpen] = useState(false);
  const valueChainRef = useRef<HTMLDivElement>(null);
  const employmentRef = useRef<HTMLDivElement>(null);
  const valueChainRevealed = useRevealOnScroll(valueChainRef);
  const employmentRevealed = useRevealOnScroll(employmentRef);

  useEffect(() => {
    if (!storyPlaying || storyStep >= storyStages.length - 1) return;

    const timer = window.setTimeout(
      () => {
        const nextStep = Math.min(storyStep + 1, storyStages.length - 1);
        setStoryStep(nextStep);
        if (nextStep === storyStages.length - 1) setStoryPlaying(false);
      },
      1750,
    );
    return () => window.clearTimeout(timer);
  }, [storyPlaying, storyStep]);

  useEffect(() => {
    if (!projectionMode) return;

    function exitProjection(event: KeyboardEvent) {
      if (event.key === "Escape") setProjectionMode(false);
    }

    window.addEventListener("keydown", exitProjection);
    return () => window.removeEventListener("keydown", exitProjection);
  }, [projectionMode]);

  function playStory() {
    if (storyPlaying) {
      setStoryPlaying(false);
      return;
    }
    setStoryStep(0);
    setStoryPlaying(true);
  }

  return (
    <div className={`lesson-shell${projectionMode ? " is-projecting" : ""}`}>
      {projectionMode && (
        <button
          className="projection-exit"
          type="button"
          onClick={() => setProjectionMode(false)}
        >
          <span aria-hidden="true">×</span> Exit projection
        </button>
      )}
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Laxmi Katoch Workshop home">
          <BrandMark />
          <span className="brand-name">Laxmi Katoch Workshop</span>
          <span className="brand-divider" />
          <span className="brand-description">Learning studio</span>
        </Link>
        <div className="topbar-actions">
          <span className="edition-tag">CLASSROOM EDITION <span>01</span></span>
          <DownloadLessonButton />
          <button
            className={`project-button${projectionMode ? " is-active" : ""}`}
            type="button"
            aria-pressed={projectionMode}
            onClick={() => setProjectionMode((current) => !current)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <rect x="2.5" y="3" width="15" height="11" rx="1.5" />
              <path d="M7 17h6m-3-3v3" />
            </svg>
            {projectionMode ? "Exit projection" : "Project lesson"}
          </button>
        </div>
      </header>

      <nav className="breadcrumb" aria-label="Course path">
        <Link href="/class-10/">Class 10</Link>
        <span aria-hidden="true">/</span>
        <Link href="/class-10/social-science/">Social Science</Link>
        <span aria-hidden="true">/</span>
        <Link href="/class-10/social-science/economics/">Economics</Link>
        <span aria-hidden="true">/</span>
        <strong>Chapter 2</strong>
      </nav>

      <main className={`page-grid${sidebarCollapsed ? " is-sidebar-collapsed" : ""}`}>
        <div className="chapter-sidebar">
          <button
            className="chapter-sidebar-toggle"
            type="button"
            aria-controls="chapter-rail"
            aria-expanded={!sidebarCollapsed}
            aria-label={sidebarCollapsed ? "Show lesson navigation" : "Hide lesson navigation"}
            onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
          >
            {sidebarCollapsed ? "Show menu" : "Hide menu"}
          </button>
          <aside
            className="chapter-rail"
            id="chapter-rail"
            aria-label="Chapter navigation"
            hidden={sidebarCollapsed}
          >
            <div className="rail-heading">
              <span className="eyebrow">ECONOMICS · CHAPTER 02</span>
              <p>Sectors of the<br />Indian Economy</p>
            </div>
            <nav>
              <span className="rail-label">IN THIS LESSON</span>
              {chapterSections.map((section) => (
                <a className="chapter-link" href={`#${section.id}`} key={section.id}>
                  <span>{section.number}</span>
                  {section.label}
                </a>
              ))}
            </nav>
            <div className="teacher-note">
              <span className="teacher-note-icon" aria-hidden="true">✳</span>
              <p className="eyebrow">TEACHER’S NOTE</p>
              <p>Begin with a familiar object. Follow its journey before naming the sectors.</p>
              <span className="note-time">20 MIN · DISCUSSION-READY</span>
            </div>
            <div className="rail-footer">
              <span className="status-dot" />
              Built for the classroom
            </div>
          </aside>
        </div>

        <article className="lesson-content">
          <section className="chapter-hero" id="overview">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> A FIELD GUIDE TO INDIA’S ECONOMY</p>
              <h1>Sectors of the<br /><em>Indian Economy</em></h1>
              <p className="hero-lede">
                From the field to the shop shelf, every product tells a story about how people work—and how an economy is connected.
              </p>
              <div className="hero-meta">
                <span><b>CLASS</b> 10</span>
                <span><b>SUBJECT</b> Social Science</span>
                <span><b>UNIT</b> Economics</span>
              </div>
            </div>
            <div className="hero-stamp" aria-label="Chapter 2, understanding development">
              <span className="stamp-top">UNDERSTANDING</span>
              <span className="stamp-number">02</span>
              <span className="stamp-bottom">DEVELOPMENT</span>
              <svg aria-hidden="true" viewBox="0 0 120 18">
                <path d="M1 9h43m32 0h43M50 3l7 6-7 6m20-12-7 6 7 6" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>
            <div className="hero-caption">
              <span>LAXMI KATOCH / 10.02</span>
              <span>OBSERVE · TRACE · DISCUSS</span>
            </div>
          </section>

          <section className="opening-note">
            <span className="drop-cap">W</span>
            <p>
              Wheat can become a biscuit. Along the way, a farmer grows it, a factory transforms it, and a shop brings it within reach. <strong>Three kinds of work, one connected economy.</strong>
            </p>
            <span className="opening-side-note">A CLASSROOM<br />STARTING POINT <span>↘</span></span>
          </section>

          <section className="lesson-section journey-section" id="journey">
            <div className="section-heading">
              <div>
                <p className="eyebrow">01 / FOLLOW THE PRODUCT</p>
                <h2>One crop.<br /><em>Three sectors.</em></h2>
              </div>
              <p className="section-intro">
                Start with wheat. Notice how the work changes as it moves from growing, to making, to selling.
              </p>
            </div>

            <div className={`story-card${storyPlaying ? " is-playing" : ""}`}>
              <div className="story-topline">
                <span>THE JOURNEY OF A BISCUIT</span>
                <span>ANIMATED CLASSROOM STORY <i>•</i> 4 STOPS</span>
              </div>
              <figure className="story-film">
                <video
                  className="story-video"
                  controls
                  playsInline
                  preload="metadata"
                  poster={`${publicBasePath}/media/sector-story-poster.jpg`}
                  aria-label="Silent animation showing wheat grow, a factory make biscuits, a shopkeeper sell them, and a family take them home"
                  aria-describedby="story-film-caption"
                >
                  <source src={`${publicBasePath}/media/sector-story.mp4`} type="video/mp4" />
                  Your browser cannot play this video. Follow the illustrated journey below.
                </video>
                <Image
                  className="print-story-poster"
                  src={`${publicBasePath}/media/sector-story-poster.jpg`}
                  alt="Illustration of the journey from wheat to biscuits"
                  width={1200}
                  height={675}
                  loading="eager"
                />
                <figcaption id="story-film-caption">
                  A 12-second silent illustration. The four stops below also describe the journey.
                </figcaption>
              </figure>
              <div className="story-track" aria-label="Wheat to biscuit journey">
                {storyStages.map((stage, index) => {
                  const isComplete = storyStep > index;
                  const isActive = storyStep === index;
                  return (
                    <div
                      className={`story-stop${isActive ? " is-current" : ""}${isComplete ? " is-complete" : ""}`}
                      key={stage.kind}
                      style={{ "--stage-color": stage.color } as CSSProperties}
                    >
                      <div className="story-art">
                        <StageIllustration kind={stage.kind} />
                        {index < storyStages.length - 1 && <span className="story-arrow" aria-hidden="true">→</span>}
                      </div>
                      <span className="story-index">0{index + 1}</span>
                      <span className="story-sector">{stage.sector}</span>
                      <h3>{stage.name}</h3>
                      <p>{stage.note}</p>
                    </div>
                  );
                })}
              </div>
              <div className="story-controls">
                <button
                  className="play-button"
                  type="button"
                  onClick={playStory}
                  aria-pressed={storyPlaying}
                >
                  <span className="play-symbol" aria-hidden="true">{storyPlaying ? "Ⅱ" : "▶"}</span>
                  {storyPlaying ? "Pause the story" : "Play the journey"}
                </button>
                <p aria-live="polite">
                  {storyPlaying
                    ? `Now: ${storyStages[storyStep].name}`
                    : "Watch how a natural product moves through the economy."}
                </p>
                <span className="story-key">GROW <i>→</i> MAKE <i>→</i> SELL <i>→</i> USE</span>
              </div>
            </div>
            <p className="image-caption">
              <span>ILLUSTRATED CLASSROOM STORY</span>
              This journey is a teaching illustration, not a photograph or a claim about a specific farm or factory.
            </p>
          </section>

          <section className="lesson-section counting-section" id="counting">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 / COUNT WHAT IS MADE</p>
                <h2>What does<br /><em>GDP count?</em></h2>
              </div>
              <p className="section-intro">
                A country makes thousands of goods and services. To measure production, economists add their values—not the number of items.
              </p>
            </div>

            <div className="definition-row">
              <div className="definition-mark" aria-hidden="true">Σ</div>
              <div>
                <p className="eyebrow">GROSS DOMESTIC PRODUCT · GDP</p>
                <p className="definition-text">
                  The value of all <strong>final goods and services</strong> produced within a country during a particular year.
                </p>
                <p className="definition-foot">One year · one country · final production counted once</p>
              </div>
            </div>

            <div
              className={`value-chain-card${valueChainRevealed ? " is-revealed" : ""}`}
              ref={valueChainRef}
            >
              <div className="value-chain-heading">
                <div>
                  <p className="eyebrow">THE NCERT EXAMPLE · FOLLOW THE VALUE</p>
                  <h3>Why not count every step?</h3>
                </div>
                <span className="mono-stamp">VALUE ADDED</span>
              </div>
              <div className="value-steps">
                <div className="value-step">
                  <span className="value-step-no">01</span>
                  <span className="value-name">Wheat</span>
                  <span className="value-detail">Farmer sells to mill</span>
                  <b>₹20 / kg</b>
                </div>
                <span className="value-arrow" aria-hidden="true">→</span>
                <div className="value-step">
                  <span className="value-step-no">02</span>
                  <span className="value-name">Flour</span>
                  <span className="value-detail">Mill sells to biscuit company</span>
                  <b>₹25 / kg</b>
                </div>
                <span className="value-arrow" aria-hidden="true">→</span>
                <div className="value-step value-step-final">
                  <span className="value-step-no">03</span>
                  <span className="value-name">Biscuits</span>
                  <span className="value-detail">Four packets sold to consumers</span>
                  <b>₹80 total</b>
                </div>
              </div>
              <div className="count-once">
                <span className="count-once-mark" aria-hidden="true">✓</span>
                <p><strong>Count the final value: ₹80.</strong> Wheat and flour are intermediate goods; their value is already included in the biscuits.</p>
              </div>
              <p className="example-caveat">
                The amounts above reproduce NCERT’s worked example. The shopkeeper in the animated journey is an illustration of trade, not an extra price stage in this calculation.
              </p>
            </div>

            <div className="gdp-gva-note">
              <span className="gdp-gva-label">A NOTE ON THE CHART</span>
              <p>
                NCERT’s sector comparison uses <strong>Gross Value Added (GVA)</strong>, which adjusts for taxes and subsidies, rather than GDP. GVA helps compare each sector’s contribution.
              </p>
              <a href="#comparison">See the source graphs <span aria-hidden="true">↗</span></a>
            </div>
          </section>

          <section className="lesson-section comparison-section" id="comparison">
            <div className="section-heading">
              <div>
                <p className="eyebrow">03 / READ THE CHANGE</p>
                <h2>The economy<br /><em>in two pictures.</em></h2>
              </div>
              <p className="section-intro">
                Switch between what India produced and where people worked. The sectors do not change at the same pace.
              </p>
            </div>

            <SectorComparison />

            <table className="print-sector-table">
              <caption>Sector shares in India’s economy (percent)</caption>
              <thead>
                <tr>
                  <th scope="col">Measure</th>
                  <th scope="col">Year</th>
                  {sectors.map((sector) => (
                    <th scope="col" key={sector.name}>{sector.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(["gva", "employment"] as const).flatMap((metric) =>
                  sectorData[metric].years.map((year) => (
                    <tr key={`${metric}-${year.year}`}>
                      <th scope="row">
                        {metric === "gva" ? "GVA" : "Employment"}
                      </th>
                      <td>{year.year}</td>
                      {sectors.map((sector) => (
                        <td key={sector.name}>
                          {sectorData[metric].approximate ? "≈" : ""}
                          {year.values[sector.name]}%
                        </td>
                      ))}
                    </tr>
                  )),
                )}
              </tbody>
            </table>

            <div className="chart-takeaway">
              <span className="takeaway-mark" aria-hidden="true">↗</span>
              <p><strong>Output shifted faster than work.</strong> In 2017–18, services produced the largest share of GVA, while the primary sector still employed the largest share of workers.</p>
            </div>

            <details className="source-details">
              <summary>Source, year and how to read these bars</summary>
              <div>
                <p>{ncertSource}</p>
                <p>Employment shares are the values printed in Graph 3. GVA values are approximate visual readings from Graph 2; that graph shows a 0–100% axis but does not print individual percentages.</p>
                <a href="https://ncert.nic.in/textbook/pdf/jess202.pdf" target="_blank" rel="noreferrer">
                  Open the official NCERT textbook PDF <span aria-hidden="true">↗</span>
                </a>
              </div>
            </details>
          </section>

          <section className="lesson-section work-section" id="work">
            <div className="section-heading">
              <div>
                <p className="eyebrow">04 / LOOK CLOSER AT WORK</p>
                <h2>Many hands.<br /><em>Not always more output.</em></h2>
              </div>
              <p className="section-intro">
                A worker may appear busy, yet the work may be divided among more people than are needed. Economists call this underemployment.
              </p>
            </div>

            <div className="work-model">
              <div
                className={`work-model-visual${employmentRevealed ? " is-revealed" : ""}`}
                ref={employmentRef}
                role="img"
                aria-label="Five family members working on one small farm; moving two to other jobs leaves farm output unchanged"
              >
                <div className="field-lines"><span /><span /><span /></div>
                <div className="other-work-label" aria-hidden="true"><span>OTHER JOBS</span><b>↗</b></div>
                <div className="people-row" aria-hidden="true">
                  {["A", "B", "C", "D", "E"].map((person) => (
                    <span key={person} className="person">
                      <i />
                      <b />
                      <small>{person}</small>
                    </span>
                  ))}
                </div>
                <div className="field-caption"><span>ONE SMALL FARM</span><span>FIVE FAMILY MEMBERS</span></div>
              </div>
              <div className="work-model-copy">
                <span className="model-label">NCERT’S EXAMPLE · LAXMI’S FAMILY</span>
                <h3>What if two people found work elsewhere?</h3>
                <p>
                  All five family members work on a small plot, but the same farm output could be produced by fewer people. If two move to other jobs, the family can earn more without reducing the crop.
                </p>
                <div className="model-result">
                  <span>FARM OUTPUT</span>
                  <b>↔</b>
                  <strong>UNCHANGED</strong>
                  <span className="result-separator">·</span>
                  <span>FAMILY INCOME</span>
                  <b>↗</b>
                  <strong>CAN RISE</strong>
                </div>
                <p className="work-definition"><strong>Disguised unemployment</strong> is hidden underemployment: people are working, but some labour could move elsewhere without lowering the work produced.</p>
              </div>
            </div>

            <div className="concept-strip">
              <span className="eyebrow">KEEP THE IDEAS DISTINCT</span>
              <div><b>Unemployed</b><span>Looking for work, but without a job.</span></div>
              <div><b>Underemployed</b><span>Working, but below one’s potential.</span></div>
            </div>
          </section>

          <section className="lesson-section classroom-section" id="classroom">
            <div className="classroom-heading">
              <div>
                <p className="eyebrow">05 / BRING IT TO THE ROOM</p>
                <h2>Pause &amp; <em>discuss.</em></h2>
              </div>
              <span className="discussion-time">5 MINUTES · PAIRS OR WHOLE CLASS</span>
            </div>

            <div className="discussion-card">
              <span className="discussion-number">01</span>
              <div>
                <p className="eyebrow">THINK · PAIR · SHARE</p>
                <h3>Why might a country’s production shift to services before most workers leave agriculture?</h3>
                <p>Use both graphs. Point to one change in GVA and one change in employment.</p>
              </div>
              <button
                type="button"
                className="reveal-button"
                aria-expanded={answerOpen}
                onClick={() => setAnswerOpen((open) => !open)}
              >
                {answerOpen ? "Hide teacher prompt" : "Reveal teacher prompt"}
                <span aria-hidden="true">{answerOpen ? "−" : "+"}</span>
              </button>
              {answerOpen && (
                <div className="teacher-prompt">
                  <span className="eyebrow">LISTEN FOR</span>
                  <p>“Not enough jobs were created in the secondary and tertiary sectors.” Invite students to connect this to the 44% employment share in the primary sector in 2017–18—and to explain why an output share and an employment share are different measures.</p>
                </div>
              )}
            </div>

            <div className="glossary-row">
              <span className="eyebrow">WORDS TO TAKE WITH YOU</span>
              <details><summary>Final good</summary><p>A good or service that reaches the consumer; counted in GDP.</p></details>
              <details><summary>Intermediate good</summary><p>A good used to make another good; counting it separately would double-count value.</p></details>
              <details><summary>GVA</summary><p>Gross Value Added: a measure of a sector’s contribution after adjusting for taxes and subsidies.</p></details>
              <details><summary>Disguised unemployment</summary><p>Underemployment in which more people are working than are needed for the same level of output.</p></details>
            </div>
          </section>

          <footer className="chapter-footer">
            <div>
              <BrandMark />
              <span>LAXMI KATOCH WORKSHOP / CLASS 10 ECONOMICS</span>
            </div>
            <a href="#overview">Back to the beginning ↑</a>
            <p>Based on NCERT · Understanding Economic Development · Chapter 2</p>
          </footer>
        </article>
      </main>
    </div>
  );
}
