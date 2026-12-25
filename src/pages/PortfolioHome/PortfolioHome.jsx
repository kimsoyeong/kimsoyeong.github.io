import { useEffect, useState } from "react";
import BlueprintSection from "./BlueprintSection";
import ProjectsSection from "./ProjectsSection";
import { AWARDS, BLUEPRINTS, CREDENTIALS, FOCUS, STACK, TIMELINE, UI } from "./data";
import "./PortfolioHome.css";

function readSession(key) {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeSession(key, value) {
  try {
    window.sessionStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function getInitialLang() {
  return readSession("pf_lang") === "ko" ? "ko" : "en";
}

function getInitialBlueprint() {
  return readSession("pf_bp") === "ainative" ? "ainative" : "preflight";
}

export default function PortfolioHome() {
  const [lang, setLang] = useState(getInitialLang);
  const [bpId, setBpId] = useState(getInitialBlueprint);
  const [nodeId, setNodeId] = useState(() => BLUEPRINTS[getInitialBlueprint()].defaultNode);
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState({});
  const [flashId, setFlashId] = useState(null);

  const t = UI[lang];

  // Remember the page title and document language so other routes get them back on unmount.
  useEffect(() => {
    const previousTitle = document.title;
    const previousHtmlLang = document.documentElement.lang;
    return () => {
      document.title = previousTitle;
      document.documentElement.lang = previousHtmlLang;
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "ko" ? "김소영 · KT AI Research Engineer" : "Soyeong Kim · AI Research Engineer at KT";
    writeSession("pf_lang", lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "smooth";
    return () => {
      root.style.scrollBehavior = previousScrollBehavior;
    };
  }, []);

  useEffect(() => {
    if (!flashId) return undefined;
    const target = document.getElementById(`proj-${flashId}`);
    if (!target) return undefined;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    const timer = window.setTimeout(() => setFlashId(null), 1400);
    return () => window.clearTimeout(timer);
  }, [flashId]);

  function changeBlueprint(id) {
    setBpId(id);
    setNodeId(BLUEPRINTS[id].defaultNode);
    writeSession("pf_bp", id);
  }

  function jumpToBlueprint(id) {
    changeBlueprint(id);
    const target = document.getElementById("systems");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  function jumpToProject(id) {
    setFilter("all");
    setExpanded((prev) => ({ ...prev, [id]: true }));
    setFlashId(id);
  }

  function toggleDetail(id) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="ph-root">
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand" href="#top">
            <span className="brand-name">Soyeong Kim</span>
            <span className="brand-role">{t.brandRole}</span>
          </a>
          <div className="nav-right">
            <nav className="nav-links" aria-label="Section navigation">
              <a href="#systems">{t.navSystems}</a>
              <a href="#projects">{t.navProjects}</a>
              <a href="#papers">{t.navPapers}</a>
              <a href="#timeline">{t.navTimeline}</a>
            </nav>
            <div className="lang-toggle" role="group" aria-label="Language">
              <button type="button" className="lang-btn" id="langEn" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
                EN
              </button>
              <button type="button" className="lang-btn" id="langKo" aria-pressed={lang === "ko"} onClick={() => setLang("ko")}>
                KO
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav className="mobile-nav" aria-label="Mobile section navigation">
        <a href="#highlights">{t.navHighlights}</a>
        <a href="#systems">{t.navSystems}</a>
        <a href="#projects">{t.navProjects}</a>
        <a href="#papers">{t.navPapers}</a>
        <a href="#timeline">{t.navTimeline}</a>
        <a href="#stack">{t.navStack}</a>
      </nav>

      <main className="wrap" id="top">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-badge">
            <span className="hero-dot" aria-hidden="true"></span>
            <span>{t.heroBadge}</span>
          </div>
          <h1 id="hero-heading">{t.heroTitle}</h1>
          <p className="hero-lead">{t.heroLead}</p>
          <div className="hero-links">
            <a className="text-link-pill primary" href="https://github.com/kimsoyeong" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a className="text-link-pill accent" href="https://github.com/kimsoyeong/agent-field-notes" target="_blank" rel="noopener noreferrer">
              agent-field-notes ↗
            </a>
            <a className="text-link-pill" href="https://www.linkedin.com/in/soyeong-kim/" target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a className="text-link-pill" href="https://soso-cod3v.tistory.com/" target="_blank" rel="noopener noreferrer">
              Tistory ↗
            </a>
          </div>

          <div className="highlights-grid" id="highlights">
            <button type="button" className="hl-card" onClick={() => jumpToBlueprint("preflight")}>
              <svg className="hl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
              </svg>
              <span className="hl-body">
                <span className="hl-title">{t.hl1Title}</span>
                <span className="hl-sub">{t.hl1Sub}</span>
                <span className="hl-meta">{t.hl1Meta}</span>
              </span>
            </button>

            <a
              className="hl-card"
              href="https://aitour.microsoft.com/flow/microsoft/seoul26/sessioncatalog/page/sessioncatalog/session/1772128646313001DaY4"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="hl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" x2="12" y1="19" y2="22" />
              </svg>
              <span className="hl-body">
                <span className="hl-title">{t.hl2Title}</span>
                <span className="hl-sub">{t.hl2Sub}</span>
                <span className="hl-meta">{t.hl2Meta}</span>
              </span>
            </a>

            <a className="hl-card" href="https://www.youtube.com/watch?v=oSdZnvZG0d4" target="_blank" rel="noopener noreferrer">
              <svg className="hl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="14" x="2" y="5" rx="3" />
                <polygon points="10 9 15 12 10 15 10 9" />
              </svg>
              <span className="hl-body">
                <span className="hl-title">{t.hl3Title}</span>
                <span className="hl-sub">{t.hl3Sub}</span>
                <span className="hl-meta">2026.08.12 · YouTube ↗</span>
              </span>
            </a>

            <button type="button" className="hl-card" onClick={() => jumpToProject("yoco")}>
              <svg className="hl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
              </svg>
              <span className="hl-body">
                <span className="hl-title">{t.hl4Title}</span>
                <span className="hl-sub">{t.hl4Sub}</span>
                <span className="hl-meta">{t.hl4Meta}</span>
              </span>
            </button>
          </div>
        </section>

        <BlueprintSection
          lang={lang}
          bpId={bpId}
          nodeId={nodeId}
          onSelectBp={changeBlueprint}
          onSelectNode={setNodeId}
        />

        <section id="focus" aria-labelledby="focus-title">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-num">02</span>
              <h2 className="section-title" id="focus-title">{t.secFocus}</h2>
            </div>
          </div>
          <div className="focus-grid" id="focusGrid">
            {FOCUS.map((item) => (
              <article className="focus-card" key={item.title.en}>
                <h3>{item.title[lang]}</h3>
                <p>{item.desc[lang]}</p>
              </article>
            ))}
          </div>
        </section>

        <ProjectsSection
          lang={lang}
          filter={filter}
          expanded={expanded}
          flashId={flashId}
          onFilterChange={setFilter}
          onToggleDetail={toggleDetail}
        />

        <section id="papers" aria-labelledby="papers-title">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-num">04</span>
              <h2 className="section-title" id="papers-title">{t.secPapers}</h2>
            </div>
            <span className="section-sub">{t.secPapersSub}</span>
          </div>
          <div className="papers-grid">
            <article className="paper-card">
              <div className="paper-meta">
                <span className="paper-date">2024.02</span>
                <span className="paper-venue">{t.paper1Venue}</span>
              </div>
              <h3 className="paper-title">Deep Learning-based Human Activity Recognition with Multivariate Time Series Data</h3>
              <p className="paper-ko">다변량 시계열 데이터를 이용한 딥러닝 기반 인간 활동 인식</p>
              <a className="paper-link" href="https://k-knowledge.kr/srch/read.jsp?id=265837811" target="_blank" rel="noopener noreferrer">
                {t.paper1Link}
              </a>
            </article>

            <article className="paper-card">
              <div className="paper-meta">
                <span className="paper-date">2021.07</span>
                <span className="paper-venue">{t.paper2Venue}</span>
              </div>
              <h3 className="paper-title">An Android Application to Guide Waste Sorting using a Deep Learning Image Classifier</h3>
              <p className="paper-ko">딥러닝 사진 분류기를 활용한 분리배출 가이드 안드로이드 응용</p>
              <a className="paper-link" href="https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE10593146" target="_blank" rel="noopener noreferrer">
                DBpia ↗
              </a>
            </article>
          </div>
        </section>

        <section id="timeline" aria-labelledby="timeline-title">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-num">05</span>
              <h2 className="section-title" id="timeline-title">{t.secTimeline}</h2>
            </div>
          </div>

          <div className="dual-col">
            <div>
              <div className="panel panel-spaced">
                <h3 className="panel-title">{t.panelExpEdu}</h3>
                <ul className="timeline" id="timelineList">
                  {TIMELINE.map((item) => (
                    <li key={item.period} className={item.current ? "current" : undefined}>
                      <div className="tl-period">{item.period}</div>
                      <p className="tl-org">{item.org}</p>
                      <p className="tl-role">{item.role[lang]}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="panel">
                <h3 className="panel-title">{t.panelCreds}</h3>
                <ul className="kv-list" id="credsList">
                  {CREDENTIALS.map((item) => (
                    <li key={`${item.date}-${item.title}`}>
                      <div className="kv-main">
                        {item.title}
                        <span className="kv-sub">{item.issuer}</span>
                      </div>
                      <span className="kv-date">{item.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="panel">
              <h3 className="panel-title">{t.panelAwards}</h3>
              <ul className="kv-list" id="awardsList">
                {AWARDS.map((item) => (
                  <li key={`${item.date}-${item.title.en}`}>
                    <div className="kv-main">
                      {item.title[lang]}
                      <span className="kv-sub">{item.issuer[lang]}</span>
                    </div>
                    <span className="kv-date">{item.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="stack" aria-labelledby="stack-title">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-num">06</span>
              <h2 className="section-title" id="stack-title">{t.secStack}</h2>
            </div>
          </div>
          <div className="stack-table" id="stackTable">
            {STACK.map((row) => (
              <div className="stack-row" key={row.cat.en}>
                <div className="stack-cat">{row.cat[lang]}</div>
                <div className="chip-row">
                  {row.items.map((item) => (
                    <span className="chip" key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer>
          <p className="proto-note">{t.protoNote}</p>
          <div className="proto-actions">
            <a className="btn-primary" href="https://github.com/kimsoyeong" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a className="btn-secondary" href="https://www.linkedin.com/in/soyeong-kim/" target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
