import Image from "next/image";
import type { CSSProperties } from "react";
import { BentoCard } from "@/components/bento-card";
import { HeroStage } from "@/components/hero-stage";
import { Marquee } from "@/components/marquee";
import { CountUp, Magnetic } from "@/components/motion-bits";
import { ProjectCover } from "@/components/project-cover";
import { SplitText } from "@/components/split-text";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Zoomable } from "@/components/zoomable";
import {
  certificates,
  education,
  experience,
  principles,
  profile,
  stack,
  stats,
} from "@/content/profile";
import {
  getProjectBySlug,
  inProgressProjects,
  sideProjects,
  workProjects,
  type Project,
} from "@/content/projects";

export default function Home() {
  const dearMyHome = getProjectBySlug("dearmyhome");
  const valueLink = getProjectBySlug("valuelink");
  const hiMe = getProjectBySlug("hi-me");
  const cpLink = getProjectBySlug("cplink");
  const pome = getProjectBySlug("pome");
  const moum = getProjectBySlug("moum");
  const danuh = getProjectBySlug("danuh");

  return (
    <>
      <header className="sticky top-4 z-40 mx-auto mt-4 flex w-[min(100%-2rem,72rem)] items-center justify-between gap-4 rounded-full border border-line-strong bg-card/70 py-2 pr-2 pl-2.5 shadow-(--shadow) backdrop-blur-xl">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-semibold"
          aria-label={`${profile.name}, 맨 위로`}
        >
          <Logo className="logo-mark size-8 shrink-0" />
          {profile.name}
        </a>
        <nav className="flex items-center gap-1 text-sm text-muted">
          <a
            className="rounded-full px-2.5 py-1.5 transition-colors hover:bg-card-2 hover:text-fg sm:px-3"
            href="#projects"
          >
            프로젝트
          </a>
          <a
            className="rounded-full px-2.5 py-1.5 transition-colors hover:bg-card-2 hover:text-fg sm:px-3"
            href="#experience"
          >
            경력
          </a>
          <a
            className="rounded-full bg-(--btn-bg) px-4 py-1.5 font-medium text-(--btn-fg) transition-opacity hover:opacity-85"
            href="#contact"
          >
            연락처
          </a>
          <ThemeToggle className="ml-1" />
        </nav>
      </header>

      <main
        id="top"
        className="mx-auto grid w-[min(100%-2rem,72rem)] scroll-mt-24 grid-cols-1 gap-3 py-6 sm:gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {/* 소개 */}
        <BentoCard
          className="md:col-span-2 lg:col-span-3 lg:row-span-2"
          tilt={1.2}
        >
          <div className="hero-backdrop" />
          <div className="hero-floor" />
          <div className="relative grid h-full lg:min-h-[34rem] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
            <div className="relative z-10 flex flex-col justify-between gap-9 p-6 pb-2 sm:p-10 lg:pr-2">
              <p className="eyebrow">Portfolio</p>
              <div>
                <h1 className="text-[2.4rem] leading-[1.12] font-bold tracking-[-0.035em] sm:text-6xl lg:text-[3.3rem]">
                  <SplitText text={profile.headline.lead} />
                  <br />
                  <SplitText
                    text={profile.headline.highlight}
                    className="gradient-text"
                    delay={0.3}
                  />
                  <br />
                  <SplitText text={profile.headline.tail} delay={0.55} />
                </h1>
                <p className="mt-6 max-w-[26rem] text-[1.02rem] leading-relaxed text-muted sm:text-lg">
                  {profile.intro}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Magnetic>
                  <a href="#projects" className="btn btn-primary">
                    프로젝트 보기
                    <span aria-hidden>↓</span>
                  </a>
                </Magnetic>
                {profile.resumeUrl && (
                  <Magnetic>
                    <a href={profile.resumeUrl} className="btn btn-ghost">
                      이력서 PDF
                    </a>
                  </Magnetic>
                )}
              </div>
            </div>
            <HeroStage className="h-52 sm:h-80 lg:h-auto" />
          </div>
        </BentoCard>

        {/* 상태 */}
        <BentoCard index={1}>
          <div className="flex h-full items-center justify-between gap-6 p-6 md:flex-col md:items-start">
            <div className="avatar-tile">
              <Logo variant="mono" size={34} title={`${profile.name} 로고`} />
            </div>
            <div className="md:mt-auto">
              <p className="flex items-center gap-2.5 text-[0.95rem] font-semibold">
                <span className="pulse-dot" />
                {profile.status}
              </p>
              <p className="mt-1.5 text-sm text-muted">{profile.location}</p>
            </div>
          </div>
        </BentoCard>

        {/* 숫자 */}
        <BentoCard index={2}>
          <dl className="grid h-full grid-cols-3 gap-2 p-5 sm:p-6 md:grid-cols-1 md:content-between md:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse gap-1 md:flex-row md:items-baseline md:justify-between md:gap-3"
              >
                <dt className="text-[0.8rem] text-muted sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="text-[1.7rem] leading-none font-bold tracking-tight sm:text-4xl">
                  {stat.prefix && (
                    <span className="mr-1 text-base font-semibold text-muted">
                      {stat.prefix}
                    </span>
                  )}
                  <CountUp value={stat.value} />
                  <span className="ml-0.5 text-base font-semibold text-muted">
                    {stat.suffix}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </BentoCard>

        {/* 회사 프로젝트 */}
        <GroupLabel
          id="projects"
          label="Work"
          note={`회사 프로젝트 ${String(workProjects.length).padStart(2, "0")}`}
        />

        <BentoCard
          href={`/projects/${dearMyHome.slug}`}
          className="md:col-span-2 lg:row-span-2"
        >
          <div className="flex h-full flex-col">
            <ProjectCover
              project={dearMyHome}
              className="m-2 mb-0 min-h-60 flex-1 rounded-[1.35rem] sm:min-h-72"
            />
            <ProjectText project={dearMyHome} featured />
          </div>
        </BentoCard>

        <WideProjectCard project={valueLink} index={1} />

        <BentoCard href={`/projects/${hiMe.slug}`} index={2}>
          <div className="flex h-full flex-col">
            <ProjectCover
              project={hiMe}
              className="m-2 mb-0 min-h-48 rounded-[1.35rem]"
            />
            <ProjectText project={hiMe} compact />
          </div>
        </BentoCard>

        <ProjectNote project={cpLink} index={3} />

        {/* 사이드 프로젝트 */}
        <GroupLabel
          label="Side Projects"
          note={`사이드 프로젝트 ${String(sideProjects.length).padStart(2, "0")}`}
        />

        <WideProjectCard project={pome} />

        <WideProjectCard project={moum} index={1} />

        <ProjectNote
          project={danuh}
          index={2}
          wide
          className="md:col-span-2 lg:col-span-4"
        />

        {/* 진행 중인 사이드 프로젝트 */}
        {inProgressProjects.length > 0 && (
          <GroupLabel
            label="In Progress"
            note={`진행 중 ${String(inProgressProjects.length).padStart(2, "0")}`}
          />
        )}
        {inProgressProjects.map((project, i) => (
          <ProgressCard key={project.slug} project={project} index={i} />
        ))}

        {/* 기술 스택 */}
        <BentoCard className="md:col-span-2 lg:col-span-4" tilt={0}>
          <div className="space-y-3 py-6 sm:py-7">
            <div className="flex items-baseline justify-between gap-4 px-6 sm:px-8">
              <p className="eyebrow">Tech Stack</p>
              <p className="hidden font-mono text-xs text-muted sm:block">
                {stack.client.map((g) => g.area).join(" · ")} ↔{" "}
                {stack.server.map((g) => g.area).join(" · ")}
              </p>
            </div>
            <Marquee items={stack.client.flatMap((g) => g.items)} />
            <Marquee
              items={stack.server.flatMap((g) => g.items)}
              reverse
              duration={38}
              dotColor="var(--accent-2)"
            />
          </div>
        </BentoCard>

        {/* 경력 */}
        <BentoCard
          id="experience"
          className="md:col-span-2 lg:row-span-2"
          tilt={2}
        >
          <div className="p-6 sm:p-8">
            <p className="eyebrow">Experience</p>
            <ol className="relative mt-7 space-y-7 pl-7 before:absolute before:top-1.5 before:bottom-1.5 before:left-[0.3rem] before:w-px before:bg-linear-to-b before:from-accent before:via-line-strong before:to-transparent">
              {experience.map((job, i) => (
                <li key={job.company} className="relative">
                  <span
                    className={`absolute top-1.5 -left-7 size-2.5 rounded-full ring-4 ring-card ${i === 0 ? "bg-accent shadow-[0_0_12px_var(--accent)]" : "bg-line-strong"}`}
                  />
                  <p className="font-mono text-xs text-muted">{job.period}</p>
                  <p className="mt-1.5 text-[1.05rem] font-semibold">
                    {job.company}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{job.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {job.summary}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </BentoCard>

        {/* 일하는 방식 */}
        <BentoCard className="md:col-span-2" index={1} tilt={2}>
          <div className="p-6 sm:p-8">
            <p className="eyebrow">How I Work</p>
            <ul className="mt-7 space-y-3">
              {principles.map((item, i) => (
                <li
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-line bg-card-2 p-4"
                >
                  <span className="font-mono text-2xl leading-none font-semibold text-accent opacity-80">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </BentoCard>

        {/* 교육과 자격증 */}
        <BentoCard className="md:col-span-2" index={2} tilt={2}>
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <p className="eyebrow">Education &amp; Certificates</p>
              <p className="flex items-center gap-2 text-xs text-muted">
                <span className="size-1.5 rounded-full bg-accent-3 shadow-[0_0_8px_var(--accent-3)]" />
                디자인 교육 · 자격증
              </p>
            </div>
            <ul className="mt-7 flex flex-wrap gap-1.5">
              {certificates.map((cert) => (
                <li
                  key={cert.name}
                  className="chip"
                  data-accent={cert.design || undefined}
                >
                  {cert.name}
                </li>
              ))}
            </ul>
            <ol className="mt-6 space-y-3.5">
              {education.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-x-4 gap-y-0.5 text-sm sm:grid-cols-[8.5rem_1fr]"
                >
                  <span className="font-mono text-xs leading-6 text-muted">
                    {item.period}
                  </span>
                  <span
                    className={`leading-6 text-pretty ${item.design ? "text-fg" : "text-muted"}`}
                  >
                    {item.design && (
                      <span className="mr-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-accent-3 shadow-[0_0_8px_var(--accent-3)]" />
                    )}
                    {item.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </BentoCard>

        {/* 연락처 */}
        <BentoCard
          id="contact"
          className="md:col-span-2 lg:col-span-4"
          tilt={1}
        >
          <div className="aurora">
            <span />
            <span />
            <span />
          </div>
          <div className="contact-floor" />
          <div className="relative flex flex-col items-start gap-10 p-7 sm:p-12 lg:flex-row lg:items-end lg:justify-between lg:py-16">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="mt-5 text-[2rem] leading-[1.15] font-bold tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">
                함께 만들고 싶은 것이 있다면
                <br />
                <span className="gradient-text">편하게 연락 주세요.</span>
              </h2>
            </div>
            <div className="flex w-full flex-col items-start gap-5 lg:w-auto lg:items-end">
              <Magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  className="btn btn-primary px-7 py-4 text-base"
                >
                  {profile.email}
                  <span aria-hidden>→</span>
                </a>
              </Magnetic>
              <ul className="flex flex-wrap gap-2 text-sm">
                {profile.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost px-4 py-2 text-sm font-medium text-muted hover:text-fg"
                    >
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </BentoCard>
      </main>

      <footer className="mx-auto flex w-[min(100%-2rem,72rem)] justify-between gap-4 pt-4 pb-10 font-mono text-xs text-muted">
        <span>© {profile.name}</span>
        <a href="#top" className="transition-colors hover:text-fg">
          맨 위로 ↑
        </a>
      </footer>
    </>
  );
}

/** 묶음 제목. 카드가 아닌 그리드 한 줄이라 벤토 흐름 안에 그대로 놓입니다. */
function GroupLabel({
  id,
  label,
  note,
}: {
  id?: string;
  label: string;
  note: string;
}) {
  return (
    <div
      id={id}
      className="flex scroll-mt-24 items-baseline justify-between gap-4 px-2 pt-5 md:col-span-2 lg:col-span-4"
    >
      <p className="eyebrow">{label}</p>
      <p className="font-mono text-xs text-muted">{note}</p>
    </div>
  );
}

/** 커버가 왼쪽, 글이 오른쪽인 가로 카드 */
function WideProjectCard({
  project,
  index = 0,
  className = "",
}: {
  project: Project;
  index?: number;
  className?: string;
}) {
  return (
    <BentoCard
      href={`/projects/${project.slug}`}
      className={`md:col-span-2 ${className}`}
      index={index}
    >
      <div className="grid h-full sm:grid-cols-[5fr_6fr]">
        <ProjectCover
          project={project}
          className="m-2 min-h-48 rounded-[1.35rem] sm:mr-0"
        />
        <ProjectText project={project} />
      </div>
    </BentoCard>
  );
}

/**
 * 상세 페이지가 없는 작은 프로젝트. 링크가 아니므로 화살표나 커서 변화 없이
 * "한 일"을 카드 안에서 모두 보여줍니다.
 */
function ProjectNote({
  project,
  index = 0,
  className = "",
  wide = false,
}: {
  project: Project;
  index?: number;
  className?: string;
  /** 한 줄을 다 쓰는 가로 배치. 왼쪽에 소개와 기술, 오른쪽에 내용 */
  wide?: boolean;
}) {
  return (
    <BentoCard className={className} index={index} tilt={wide ? 0.6 : 1.5}>
      <div
        className={`h-full gap-5 p-6 ${wide ? "grid sm:p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-x-10" : "flex flex-col"}`}
      >
        <div>
          <p className="font-mono text-xs text-muted">
            {project.org} ·{" "}
            <span className="whitespace-nowrap">{project.period}</span>
          </p>
          <h3 className="mt-2.5 flex items-center gap-3 text-xl font-bold tracking-[-0.02em] sm:text-[1.4rem]">
            {project.icon && (
              <Image
                src={project.icon.src}
                width={project.icon.width}
                height={project.icon.height}
                alt={project.icon.alt}
                className="size-9 rounded-[22%] shadow-(--shadow)"
              />
            )}
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm text-muted">{project.summary}</p>
          {project.role && (
            <p className="mt-1 text-sm text-muted">역할 · {project.role}</p>
          )}
        </div>
        <div
          className={wide ? "md:col-start-2 md:row-span-2 md:row-start-1" : ""}
        >
          <ul className="space-y-2.5 text-sm leading-relaxed text-fg/85">
            {project.work.map((item) => (
              <li key={item.body} className="flex gap-2.5 text-pretty">
                <span className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-accent" />
                {item.body}
              </li>
            ))}
          </ul>
          {(project.figure || project.links?.length) && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.figure && (
                <Zoomable
                  media={project.figure}
                  label={`${project.title} ${project.figure.caption ?? "그림"} 크게 보기`}
                  className="btn btn-ghost inline-flex! w-auto! px-4 py-2 text-sm font-medium text-fg"
                >
                  {project.figure.caption ?? "그림"} 보기 ⤢
                </Zoomable>
              )}
              {project.links?.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost px-4 py-2 text-sm font-medium text-fg"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
        <ul
          className={`flex flex-wrap gap-1.5 ${wide ? "md:col-start-1 md:row-start-2 md:self-end" : "mt-auto"}`}
        >
          {project.stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </BentoCard>
  );
}

/** 첫 화면의 유리판 4겹을 작게 다시 그린 그림 (정적 대체 화면과 같은 CSS) */
function HeroStackIllustration() {
  const plates = ["DATA", "API", "STATE", "UI"] as const;
  const pattern = { DATA: "data", API: "api", STATE: "state", UI: "ui" } as const;
  return (
    <div aria-hidden className="progress-visual">
      <div className="stack-fallback">
        {plates.map((name, i) => (
          <div
            key={name}
            className="stack-plate"
            data-pattern={pattern[name]}
            style={{ "--i": i } as CSSProperties}
          >
            <span className="font-mono">
              0{plates.length - i} <b>{name}</b>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 진행 중인 프로젝트. 한 줄을 다 쓰고, 살아 있는 점으로 진행 중임을 보여줍니다. */
function ProgressCard({ project, index }: { project: Project; index: number }) {
  // 그림(illustration)이 있는 카드는 한 줄 전체, 커버가 있는 카드는 반 줄씩 놓습니다.
  const half = !project.illustration && !!project.cover;
  return (
    <BentoCard
      className={half ? "md:col-span-2" : "md:col-span-2 lg:col-span-4"}
      index={index}
      tilt={half ? 1.5 : 0.6}
      href={project.detail ? `/projects/${project.slug}` : undefined}
    >
      <div
        className={`grid h-full ${project.illustration ? "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""} ${half ? "grid-rows-[auto_1fr]" : ""}`}
      >
        {project.illustration === "hero-stack" && <HeroStackIllustration />}
        {half && (
          <ProjectCover
            project={project}
            className="m-2 mb-0 min-h-64 rounded-[1.35rem] sm:min-h-72"
          />
        )}
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
              <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card-2 px-2.5 py-1 font-sans text-[0.8rem] font-semibold text-fg">
                <span className="pulse-dot" />
                진행 중
              </span>
              {project.labels?.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-sans text-[0.8rem] font-semibold text-accent"
                >
                  <span aria-hidden>✦</span>
                  {label}
                </span>
              ))}
              <span>
                {project.org} ·{" "}
                <span className="whitespace-nowrap">{project.period}</span>
              </span>
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] sm:text-[1.75rem]">
              {project.title}
              {project.detail && (
                <span className="ml-2 inline-block text-accent transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              )}
            </h3>
            <p className="mt-1.5 text-sm text-muted sm:text-[0.95rem]">
              {project.summary}
            </p>
          </div>
          <ul className="space-y-2.5 text-sm leading-relaxed text-fg/85">
            {project.work.map((item) => (
              <li key={item.body} className="flex gap-2.5 text-pretty">
                <span className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-accent" />
                {item.body}
              </li>
            ))}
          </ul>
          <ul className="mt-auto flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </BentoCard>
  );
}

function ProjectText({
  project,
  featured = false,
  compact = false,
}: {
  project: Project;
  featured?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex flex-col justify-between gap-5 ${featured ? "p-6 sm:p-7" : "p-6"} ${compact ? "flex-1" : ""}`}
    >
      <div>
        <p className="font-mono text-xs text-muted">
          {project.org} ·{" "}
          <span className="whitespace-nowrap">{project.period}</span>
        </p>
        <h3
          className={`mt-2.5 font-bold tracking-[-0.02em] ${featured ? "text-2xl sm:text-[2rem]" : "text-xl sm:text-[1.4rem]"}`}
        >
          {project.title}
          <span className="ml-2 inline-block text-accent transition-transform duration-300 group-hover:translate-x-1.5">
            →
          </span>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-pretty text-muted sm:text-[0.95rem]">
          {project.summary}
        </p>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {project.stack.slice(0, compact ? 3 : 4).map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}
