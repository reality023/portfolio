import Image from "next/image";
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
  eager = false,
}: {
  project: Project;
  className?: string;
  /** 첫 화면에 크게 보이는 커버(상세 페이지)는 바로 불러옵니다. */
  eager?: boolean;
}) {
  const chip = project.coverChip;
  if (!project.cover) return null;
  const phone = project.cover === "video" || project.cover === "challenge";
  // GLink는 실제 화면이 들어오면 태블릿 틀로 보여줍니다.
  const tablet = project.cover === "remote" && !!project.coverImage;
  const shot = project.coverImage;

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
        data-phone={phone || undefined}
        data-tablet={tablet || undefined}
        style={{ "--hue": project.hue } as CSSProperties}
      >
        <div className="cover-floor" />
        <div className="cover-orbit" />
        <div className="cover-scene">
          <div className="cover-window" data-shot={shot ? true : undefined}>
            {shot ? (
              <>
                {!phone && !tablet && (
                  <div className="cw-bar">
                    <i />
                    <i />
                    <i />
                    <span />
                  </div>
                )}
                <div className="cw-shot">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    loading={eager ? "eager" : "lazy"}
                    sizes={phone ? "(min-width: 768px) 15rem, 40vw" : "(min-width: 768px) 34rem, 80vw"}
                  />
                </div>
              </>
            ) : phone ? (
              <div className="cw-notch" />
            ) : (
              <div className="cw-bar">
                <i />
                <i />
                <i />
                <span />
              </div>
            )}
            {!shot && project.cover === "commerce" && <Commerce />}
            {!shot && project.cover === "contract" && <Contract />}
            {!shot && project.cover === "video" && <VideoPlayer />}
            {!shot && project.cover === "challenge" && <Challenge />}
            {!shot && project.cover === "memo" && <Memo />}
            {!shot && project.cover === "remote" && <Remote />}
            {!shot && project.cover === "notes" && <Notes />}
          </div>
          {chip && (
            <div className="cover-chip">
              <b>{chip.value}</b>
              <span>{chip.label}</span>
            </div>
          )}
        </div>
      </div>
    </ViewTransition>
  );
}

/** 자재 상품 목록과 장바구니, 공정별 시공 일정 캘린더 */
function Commerce() {
  // [행, 시작 열, 길이, 색 순번]
  const events = [
    [1, 2, 3, 0],
    [2, 4, 4, 1],
    [3, 1, 2, 2],
    [3, 5, 3, 0],
    [4, 3, 4, 1],
  ];
  return (
    <div className="cw-body cw-shop">
      <div className="cw-shop-list">
        <div className="cw-shop-head">
          <span />
          <b className="cw-cart">
            <i />
          </b>
        </div>
        <div className="cw-prods">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="cw-prod" style={{ "--s": i } as CSSProperties}>
              <i />
              <span />
              <small />
            </div>
          ))}
        </div>
        <span className="cw-btn" data-variant="solid" />
      </div>
      <div className="cw-cal">
        <div className="cw-cal-head">
          <span />
          <i />
          <i />
        </div>
        <div className="cw-cal-grid">
          {Array.from({ length: 35 }, (_, i) => (
            <i key={i} data-today={i === 17} />
          ))}
          <div className="cw-cal-events">
            {events.map(([row, col, span, tone], i) => (
              <em
                key={i}
                data-tone={tone}
                style={{ gridRow: row + 1, gridColumn: `${col} / span ${span}` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 계약 목록과 상태, 전자 서명, 실적 정산 막대 */
function Contract() {
  const rows = ["done", "sign", "done", "wait"];
  const bars = [46, 62, 54, 78, 70, 88];
  return (
    <div className="cw-body cw-deal">
      <div className="cw-side">
        {[70, 50, 62, 44, 56].map((w, i) => (
          <span key={i} style={{ width: `${w}%` }} data-on={i === 1} />
        ))}
      </div>
      <div className="cw-main">
        <div className="cw-rows">
          {rows.map((state, i) => (
            <div key={i}>
              <i />
              <span style={{ width: `${[62, 48, 56, 40][i]}%` }} />
              <em data-state={state} />
            </div>
          ))}
        </div>
        <div className="cw-deal-foot">
          <div className="cw-sign">
            <svg viewBox="0 0 120 40" preserveAspectRatio="none">
              <path d="M6 28 C 14 8, 22 8, 24 24 S 34 36, 40 18 S 52 6, 56 22 S 70 34, 78 16 S 92 14, 96 26 L 114 22" />
            </svg>
            <span />
          </div>
          <div className="cw-mini-bars">
            {bars.map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 모바일 영상 플레이어와 재생 제어, 다음 영상 목록 */
function VideoPlayer() {
  return (
    <div className="cw-body cw-video">
      <div className="cw-player">
        <b className="cw-play" />
        <div className="cw-progress">
          <span />
          <i />
        </div>
      </div>
      <div className="cw-controls">
        <i />
        <i />
        <b />
        <i />
        <i />
      </div>
      <div className="cw-playlist">
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ "--s": i } as CSSProperties}>
            <i />
            <p>
              <span />
              <small />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 모바일 웹뷰: 챌린지 진행 링, 이번 주 기록, 미션 체크리스트, 하단 탭 */
function Challenge() {
  const week = [true, true, false, true, true, false, false];
  const missions = [true, true, false];
  return (
    <div className="cw-body cw-challenge">
      <div className="cw-ch-head">
        <div className="cw-ring" />
        <p>
          <span />
          <small />
          <small />
        </p>
      </div>
      <div className="cw-week">
        {week.map((done, i) => (
          <i key={i} data-done={done} data-today={i === 4} />
        ))}
      </div>
      <div className="cw-missions">
        {missions.map((done, i) => (
          <div key={i} data-done={done}>
            <b />
            <span style={{ width: `${[64, 52, 70][i]}%` }} />
            <em />
          </div>
        ))}
      </div>
      <div className="cw-tabs">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} data-on={i === 1} />
        ))}
      </div>
    </div>
  );
}

/** 메모·링크 조각 보드: 검색, 조각 카드, 빠른 추가 박스, 토스트 */
function Memo() {
  // [종류, 줄 너비들]
  const pieces: ["memo" | "link", number[]][] = [
    ["memo", [86, 70, 52]],
    ["link", [64]],
    ["memo", [78, 58]],
    ["link", [72]],
    ["memo", [90, 66, 80, 40]],
    ["memo", [60, 74]],
  ];
  return (
    <div className="cw-body cw-memo">
      <div className="cw-memo-head">
        <div className="cw-search">
          <i />
          <span />
        </div>
        <b className="cw-toast">
          <i />
          <span />
        </b>
      </div>
      <div className="cw-pieces">
        {pieces.map(([kind, lines], i) => (
          <div key={i} data-kind={kind} style={{ "--s": i } as CSSProperties}>
            {kind === "link" && <i />}
            {lines.map((w, j) => (
              <span key={j} style={{ width: `${w}%` }} />
            ))}
          </div>
        ))}
      </div>
      <div className="cw-quick">
        <span />
        <b />
      </div>
    </div>
  );
}

/** 원격 연결: 연결 상태 막대, 원격 PC의 바탕화면과 창, 커서, 키보드 줄 */
function Remote() {
  return (
    <div className="cw-body cw-remote">
      <div className="cw-rm-status">
        <i />
        <span />
        <b>
          <em />
          <em />
          <em />
          <em />
        </b>
      </div>
      <div className="cw-rm-screen">
        <div className="cw-rm-win" data-n="1">
          <span />
          <span />
          <span />
        </div>
        <div className="cw-rm-win" data-n="2">
          <span />
          <span />
        </div>
        <em className="cw-rm-cursor" />
        <div className="cw-rm-dock">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} />
          ))}
        </div>
      </div>
      <div className="cw-rm-keys">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} data-wide={i === 5 || undefined} />
        ))}
      </div>
    </div>
  );
}

/** Markdown 노트: 파일 목록, 제목·문단·체크리스트, 선택 영역과 AI 요청 바 */
function Notes() {
  return (
    <div className="cw-body cw-notes">
      <div className="cw-nt-side">
        {[62, 80, 54, 70, 46, 66].map((w, i) => (
          <span key={i} style={{ width: `${w}%` }} data-on={i === 1} />
        ))}
      </div>
      <div className="cw-nt-doc">
        <span className="cw-nt-h" />
        <span style={{ width: "92%" }} />
        <span style={{ width: "78%" }}>
          <em className="cw-nt-sel" />
        </span>
        <div className="cw-nt-ai">
          <i />
          <b />
          <b />
          <b />
        </div>
        <span style={{ width: "86%" }} />
        <p className="cw-nt-check">
          <i data-done />
          <span style={{ width: "58%" }} />
        </p>
        <p className="cw-nt-check">
          <i />
          <span style={{ width: "44%" }} />
        </p>
      </div>
    </div>
  );
}
