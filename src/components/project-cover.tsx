import { ViewTransition } from "react";
import type { CSSProperties } from "react";
import type { Project } from "@/content/projects";

/**
 * 프로젝트 커버. 프로젝트마다 다른 화면 목업을 원근감 있게 띄웁니다.
 * 실제 스크린샷이 생기면 `.cover-window` 안을 이미지로 바꾸면 됩니다.
 * 목록 카드와 상세 화면이 같은 이름을 써서, 이동할 때 커버가 이어지며 커집니다.
 */
export function ProjectCover({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const metric = project.metrics[0];

  return (
    <ViewTransition
      name={`cover-${project.slug}`}
      share="morph"
      default="none"
    >
      <div
        aria-hidden
        className={`cover ${className}`}
        data-cover={project.cover}
        style={{ "--hue": project.hue } as CSSProperties}
      >
        <div className="cover-floor" />
        <div className="cover-orbit" />
        <div className="cover-scene">
          <div className="cover-window">
            <div className="cw-bar">
              <i />
              <i />
              <i />
              <span />
            </div>
            {project.cover === "dashboard" && <Dashboard project={project} />}
            {project.cover === "components" && <Components />}
            {project.cover === "editor" && <Editor />}
          </div>
          <div className="cover-chip">
            <b>
              {metric.prefix}
              {metric.value}
              {metric.suffix}
            </b>
            <span>{metric.label}</span>
          </div>
        </div>
      </div>
    </ViewTransition>
  );
}

function Dashboard({ project }: { project: Project }) {
  const bars = [38, 52, 44, 66, 58, 74, 63, 82, 70, 90, 78, 94];
  return (
    <div className="cw-body cw-dash">
      <div className="cw-side">
        {[70, 50, 62, 44, 56].map((w, i) => (
          <span key={i} style={{ width: `${w}%` }} data-on={i === 1} />
        ))}
      </div>
      <div className="cw-main">
        <div className="cw-kpis">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <small />
              <b>
                {m.prefix}
                {m.value}
                {m.suffix}
              </b>
            </div>
          ))}
        </div>
        <div className="cw-chart">
          <svg viewBox="0 0 120 40" preserveAspectRatio="none">
            <path
              className="cw-area"
              d="M0 32 C 12 30, 18 22, 30 24 S 50 14, 62 16 S 86 6, 98 9 S 114 4, 120 3 L 120 40 L 0 40 Z"
            />
            <path
              className="cw-line"
              d="M0 32 C 12 30, 18 22, 30 24 S 50 14, 62 16 S 86 6, 98 9 S 114 4, 120 3"
            />
          </svg>
          <div className="cw-bars">
            {bars.map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Components() {
  return (
    <div className="cw-body cw-comp">
      <div className="cw-row">
        <span className="cw-btn" data-variant="solid" />
        <span className="cw-btn" />
        <span className="cw-toggle" />
      </div>
      <div className="cw-input">
        <span />
        <i />
      </div>
      <div className="cw-row">
        <span className="cw-check" />
        <span className="cw-line-s" />
        <span className="cw-avatars">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="cw-swatches">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <i key={i} style={{ "--s": i } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}

function Editor() {
  return (
    <div className="cw-body cw-edit">
      <div className="cw-tools">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} />
        ))}
        <span className="cw-presence">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="cw-doc">
        <span className="cw-h" />
        <span style={{ width: "92%" }} />
        <span style={{ width: "84%" }}>
          <em className="cw-sel" />
          <em className="cw-caret" data-who="a" />
        </span>
        <span style={{ width: "70%" }} />
        <span style={{ width: "88%" }}>
          <em className="cw-caret" data-who="b" />
        </span>
        <span style={{ width: "54%" }} />
      </div>
    </div>
  );
}
