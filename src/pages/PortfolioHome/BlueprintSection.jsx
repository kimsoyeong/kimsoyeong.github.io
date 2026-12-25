import { Fragment } from "react";
import { BLUEPRINTS, UI } from "./data";

const AINATIVE_ORDER = ["spec", "arch", "exec", "review"];

function FlowArrow() {
  return (
    <div className="flow-arrow" aria-hidden="true">
      <span className="arrow-desktop">→</span>
      <span className="arrow-mobile">↓</span>
    </div>
  );
}

export default function BlueprintSection({ lang, bpId, nodeId, onSelectBp, onSelectNode }) {
  const t = UI[lang];
  const blueprint = BLUEPRINTS[bpId];
  const node = blueprint.nodes[nodeId] || blueprint.nodes[blueprint.defaultNode];

  const renderNode = (key) => {
    const data = blueprint.nodes[key];
    return (
      <button
        key={key}
        type="button"
        className="bp-node"
        data-node={key}
        aria-pressed={nodeId === key}
        onClick={() => onSelectNode(key)}
      >
        <span className="node-step">{data.step}</span>
        <span className="node-title">{data.title[lang]}</span>
        <span className="node-sub">{data.sub}</span>
      </button>
    );
  };

  return (
    <section id="systems" aria-labelledby="systems-title">
      <div className="section-head">
        <div className="section-title-group">
          <span className="section-num">01</span>
          <h2 className="section-title" id="systems-title">{t.secSystems}</h2>
        </div>
        <span className="section-sub">{t.secSystemsSub}</span>
      </div>

      <div className="blueprint-card">
        <div className="blueprint-grid">
          <div className="bp-canvas">
            <div className="bp-switcher" role="tablist" aria-label="Architecture blueprints">
              <button
                type="button"
                className="bp-tab"
                role="tab"
                id="tabPreflight"
                aria-controls="bpPanel"
                aria-selected={bpId === "preflight"}
                onClick={() => onSelectBp("preflight")}
              >
                PreFlight
              </button>
              <button
                type="button"
                className="bp-tab"
                role="tab"
                id="tabAinative"
                aria-controls="bpPanel"
                aria-selected={bpId === "ainative"}
                onClick={() => onSelectBp("ainative")}
              >
                {t.tabAinative}
              </button>
            </div>
            <div
              id="bpPanel"
              role="tabpanel"
              aria-labelledby={bpId === "preflight" ? "tabPreflight" : "tabAinative"}
            >
              <h3 className="bp-heading">{blueprint.heading[lang]}</h3>
              <p className="bp-caption">{blueprint.caption[lang]}</p>
              <div id="bpDiagram">
                <div className={blueprint.layout === "linear" ? "flow-wrap linear" : "flow-wrap"}>
                  {blueprint.layout === "preflight" ? (
                    <Fragment>
                      <div className="flow-row">
                        {renderNode("input")}
                        <div className="flow-arrow-v" aria-hidden="true">↓</div>
                        {renderNode("bicep")}
                      </div>
                      <FlowArrow />
                      <div className="flow-parallel">
                        <div className="flow-parallel-label">03 · {t.parallelLabel}</div>
                        {renderNode("policy")}
                        {renderNode("recon")}
                      </div>
                      <FlowArrow />
                      <div className="flow-row">{renderNode("report")}</div>
                    </Fragment>
                  ) : (
                    AINATIVE_ORDER.map((key, index) => (
                      <Fragment key={key}>
                        <div className="flow-row">{renderNode(key)}</div>
                        {index < AINATIVE_ORDER.length - 1 && (
                          <div className="flow-arrow-v" aria-hidden="true">↓</div>
                        )}
                      </Fragment>
                    ))
                  )}
                </div>
              </div>
            </div>
            <p className="flow-hint">{t.flowHint}</p>
          </div>

          <aside className="bp-inspector" aria-live="polite">
            <div className="inspector-head">
              <span className="hero-dot" aria-hidden="true"></span>
              <span>{(lang === "en" ? "Inspector · " : "상세 · ") + node.step}</span>
            </div>
            <div className="inspector-title-row">
              <h3 className="inspector-title">{node.title[lang]}</h3>
              <span className="inspector-tag">{node.tag[lang]}</span>
            </div>
            <div>
              <p className="inspector-label">{t.insRoleLabel}</p>
              <p className="inspector-text">{node.role[lang]}</p>
            </div>
            <div>
              <p className="inspector-label">{t.insDetailsLabel}</p>
              <ul className="inspector-list">
                {node.notes[lang].map((line, index) => (
                  <li key={`${index}-${line}`}>{line}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="inspector-label">{t.insStackLabel}</p>
              <div className="chip-row">
                {node.stack.map((item) => (
                  <span className="chip" key={item}>{item}</span>
                ))}
              </div>
            </div>
            {node.caveat && <div className="inspector-note">{node.caveat[lang]}</div>}
            <div className="inspector-links">
              {blueprint.links.map((link, index) => (
                <a
                  key={link.url}
                  className={index === 0 ? "ins-link primary" : "ins-link"}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
