import { ViewTransition } from "react";
import type { CSSProperties } from "react";
import type { Project } from "@/content/projects";

/**
 * 프로젝트 커버. 실제 스크린샷이 생기면 이 안의 목업을 이미지로 바꾸면 됩니다.
 * 목록 카드와 상세 화면이 같은 이름을 써서, 이동할 때 커버가 이어지며 커집니다.
 */
export function ProjectCover({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <ViewTransition
      name={`cover-${project.slug}`}
      share="morph"
      default="none"
    >
      <div
        aria-hidden
        className={`cover ${className}`}
        style={{ "--hue": project.hue } as CSSProperties}
      >
        <div className="cover-window absolute top-[18%] left-[12%] h-full w-[90%] rounded-2xl border border-white/30 bg-white/15 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/60" />
            <span className="size-2.5 rounded-full bg-white/40" />
            <span className="size-2.5 rounded-full bg-white/40" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <span className="h-14 rounded-lg bg-white/25" />
            <span className="h-14 rounded-lg bg-white/20" />
            <span className="h-14 rounded-lg bg-white/15" />
          </div>
          <div className="mt-3 space-y-2">
            <span className="block h-2.5 w-3/4 rounded-full bg-white/30" />
            <span className="block h-2.5 w-1/2 rounded-full bg-white/20" />
            <span className="block h-2.5 w-2/3 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </ViewTransition>
  );
}
