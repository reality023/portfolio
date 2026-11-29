import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountUp, Reveal, ScrollProgress } from "@/components/motion-bits";
import { ProjectCover } from "@/components/project-cover";
import { SplitText } from "@/components/split-text";
import { ThemeToggle } from "@/components/theme-toggle";
import { Shot } from "@/components/zoomable";
import {
  detailProjects,
  getProject,
  type Bullet,
  type WorkItem,
} from "@/content/projects";

export function generateStaticParams() {
  return detailProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project
    ? { title: project.title, description: project.summary }
    : {};
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = detailProjects.indexOf(project);
  const next = detailProjects[(index + 1) % detailProjects.length];

  const metrics = project.metrics ?? [];
  const links = project.links ?? [];
  const overview = [
    { label: "Period", value: project.period },
    { label: "Affiliation", value: project.affiliation },
    ...(project.role ? [{ label: "Role", value: project.role }] : []),
    ...(project.team ? [{ label: "Team", value: project.team }] : []),
    ...(project.facts ?? []),
  ];

  // 값이 있는 구역만 그립니다. 번호는 보이는 순서대로 매깁니다.
  const sections = [
    project.background?.length && {
      key: "background",
      title: "배경",
      eyebrow: "Background",
      body: (
        <div className="space-y-4 text-pretty">
          {project.background.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      ),
    },
    project.problem?.length && {
      key: "problem",
      title: "문제",
      eyebrow: "Problem",
      body: (
        <ul className="space-y-4">
          {project.problem.map((text) => (
            <li key={text} className="flex gap-3.5">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-3 shadow-[0_0_10px_var(--accent-3)]" />
              {text}
            </li>
          ))}
        </ul>
      ),
    },
    project.approach?.length && {
      key: "approach",
      title: "접근",
      eyebrow: "Approach",
      body: <Steps steps={project.approach} />,
    },
    project.decisions?.length && {
      key: "decisions",
      title: "기술 선정",
      eyebrow: "Tech Decisions",
      body: (
        <>
          {project.decisionsFigure && (
            <figure className="mb-4">
              <Shot
                media={project.decisionsFigure}
                frame="plain"
                sizes="(min-width: 768px) 44rem, 92vw"
              />
              {project.decisionsFigure.caption && (
                <figcaption className="mt-2 font-mono text-xs text-muted">
                  {project.decisionsFigure.caption}
                </figcaption>
              )}
            </figure>
          )}
          <Steps steps={project.decisions} />
        </>
      ),
    },
    project.work.length > 0 && {
      key: "work",
      title: "한 일",
      eyebrow: "What I Did",
      body: <Steps steps={project.work} />,
    },
    project.groups && {
      key: "groups",
      title: project.groups.title,
      eyebrow: project.groups.eyebrow,
      body: (
        <div
          className={`grid gap-3 ${project.groups.items.length > 1 ? "lg:grid-cols-2" : ""}`}
        >
          {project.groups.items.map((group, i) => (
            <Reveal key={group.label} delay={i * 0.08} className="bento p-6">
              <p className="text-lg font-semibold text-fg">{group.label}</p>
              {group.note && (
                <p className="mt-1 font-mono text-xs text-muted">{group.note}</p>
              )}
              <BulletList bullets={group.bullets} />
            </Reveal>
          ))}
        </div>
      ),
    },
    project.screens?.length && {
      key: "screens",
      title: "화면으로 보기",
      eyebrow: "Screens",
      body: (
        <div
          className="space-y-12"
          data-soft-dark={project.softDarkScreens || undefined}
        >
          {project.screens.map((group) => (
            <div key={group.label}>
              <h3 className="text-lg font-semibold text-fg">{group.label}</h3>
              {group.body && (
                <p className="mt-1.5 text-base text-pretty">{group.body}</p>
              )}
              {group.kind === "phone" ? (
                <ul className="shot-row mt-5" aria-label={`${group.label} 화면`}>
                  {group.shots.map((shot) => (
                    <li key={shot.src} className="shot-row-item">
                      <Shot media={shot} frame="phone" sizes="13rem" />
                      {shot.caption && (
                        <p className="mt-2.5 text-center text-sm text-muted">
                          {shot.caption}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <ol
                  className={`mt-5 grid gap-x-4 gap-y-7 ${group.shots.length > 1 ? "sm:grid-cols-2" : ""}`}
                >
                  {group.shots.map((shot, i) => (
                    <li key={shot.src}>
                      {shot.caption && (
                        <p className="mb-3 flex min-h-[3.5rem] gap-3 text-[0.95rem] leading-7 text-fg/90">
                          {group.shots.length > 1 && (
                            <span className="font-mono text-sm leading-7 font-semibold text-accent">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          )}
                          <span className="text-pretty">{shot.caption}</span>
                        </p>
                      )}
                      <Shot
                        media={shot}
                        frame="desktop"
                        sizes={
                          group.shots.length > 1
                            ? "(min-width: 640px) 22rem, 92vw"
                            : "(min-width: 768px) 44rem, 92vw"
                        }
                      />
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </div>
      ),
    },
    project.feedback?.length && {
      key: "feedback",
      title: "피드백과 개선",
      eyebrow: "Feedback → Fix",
      body: (
        <ol className="space-y-3">
          {project.feedback.map((item, i) => (
            <Reveal
              key={item.issue}
              delay={i * 0.05}
              className="bento grid gap-3 p-5 text-base sm:grid-cols-[2rem_1fr_1fr] sm:gap-5 sm:p-6"
            >
              <span className="font-mono text-xl leading-7 font-semibold text-accent opacity-80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="leading-7 text-pretty">
                <span className="mb-1 block font-mono text-[0.7rem] tracking-[0.12em] text-muted uppercase">
                  Feedback
                </span>
                “{item.issue}”
              </p>
              <p className="leading-7 text-pretty text-fg">
                <span className="mb-1 block font-mono text-[0.7rem] tracking-[0.12em] text-accent-2 uppercase">
                  Fix
                </span>
                {item.fix}
              </p>
              {item.media && (
                <figure
                  className={`sm:col-span-2 sm:col-start-2 ${item.media.width > item.media.height ? "" : "max-w-[15rem]"}`}
                >
                  <Shot
                    media={item.media}
                    frame={item.media.width > item.media.height ? "desktop" : "plain"}
                    sizes="(min-width: 768px) 40rem, 88vw"
                  />
                </figure>
              )}
            </Reveal>
          ))}
        </ol>
      ),
    },
    project.outcome?.length && {
      key: "outcome",
      title: "결과",
      eyebrow: "Outcome",
      body: (
        <ul className="space-y-3">
          {project.outcome.map((text) => (
            <li key={text} className="flex gap-3.5">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-2/15 text-xs text-accent-2">
                ✓
              </span>
              {text}
            </li>
          ))}
        </ul>
      ),
    },
    project.retrospective && {
      key: "retrospective",
      title: "회고",
      eyebrow: "Retrospective",
      body: (
        <p className="border-l-2 border-accent pl-5 text-fg/85">
          {project.retrospective}
        </p>
      ),
    },
  ].filter((section) => !!section);

  return (
    <>
      <ScrollProgress />
      <main className="mx-auto w-[min(100%-2rem,60rem)] py-6 sm:py-8">
        <nav className="flex items-center justify-between gap-4">
          <Link href="/#projects" className="btn btn-ghost px-4 py-2 text-sm font-medium text-muted hover:text-fg">
            ← 전체 프로젝트
          </Link>
          <div className="flex items-center gap-3">
            <p className="font-mono text-xs text-muted">
              Case {String(index + 1).padStart(2, "0")} / {String(detailProjects.length).padStart(2, "0")}
            </p>
            <ThemeToggle />
          </div>
        </nav>

        <ProjectCover
          project={project}
          className="cover-detail mt-5 h-64 rounded-[1.75rem] sm:h-[26rem]"
          eager
        />

        <header className="mt-10 sm:mt-14">
          <p className="eyebrow">
            {project.role ? `${project.role} · ` : ""}
            {project.period}
          </p>
          <h1 className="mt-4 text-[2.4rem] leading-[1.12] font-bold tracking-[-0.035em] sm:text-6xl">
            <SplitText text={project.title} delay={0.15} />
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {project.summary}
          </p>
        </header>

        {metrics.length > 0 && (
          <Reveal
            className={`mt-10 grid gap-3 ${metrics.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}
          >
            {metrics.map((metric) => (
              <div key={metric.label} className="bento p-6">
                <p className="text-[2.6rem] leading-none font-bold tracking-[-0.03em]">
                  <CountUp
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    className="gradient-text"
                  />
                </p>
                <p className="mt-3 text-sm text-fg">{metric.label}</p>
                {metric.note && (
                  <p className="mt-1 font-mono text-xs text-muted">
                    {metric.note}
                  </p>
                )}
                {metric.media && (
                  <div className="mt-5">
                    <Shot
                      media={metric.media}
                      frame="plain"
                      sizes="(min-width: 640px) 28rem, 88vw"
                    />
                  </div>
                )}
              </div>
            ))}
          </Reveal>
        )}

        <Reveal
          className={`bento grid gap-6 p-6 text-sm sm:grid-cols-[1fr_1.4fr] sm:p-7 ${metrics.length > 0 ? "mt-3" : "mt-10"}`}
        >
          <dl className="grid content-start gap-4">
            {overview.map((item) => (
              <div key={item.label}>
                <dt className="eyebrow">{item.label}</dt>
                <dd className="mt-2 leading-relaxed whitespace-pre-line text-pretty">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="eyebrow">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech} className="chip text-xs">
                  {tech}
                </li>
              ))}
            </ul>
            {links.length > 0 && (
              <>
                <p className="eyebrow mt-6">Links</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost px-4 py-2 text-sm font-medium text-fg"
                      >
                        {link.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </Reveal>

        {sections.map(({ key, title, eyebrow, body }, i) => (
          <Section
            key={key}
            title={title}
            eyebrow={`${String(i + 1).padStart(2, "0")} · ${eyebrow}`}
          >
            {body}
          </Section>
        ))}

        <Reveal className="mt-20 sm:mt-24">
          <Link
            href={`/projects/${next.slug}`}
            className="group bento grid items-stretch transition-colors hover:border-accent sm:grid-cols-[1fr_16rem]"
          >
            <div className="flex items-center justify-between gap-6 p-7">
              <div>
                <p className="eyebrow">Next Project</p>
                <p className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  {next.title}
                </p>
              </div>
              <span className="text-3xl text-accent transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </div>
            <ProjectCover
              project={next}
              className="m-2 hidden min-h-36 rounded-[1.35rem] sm:block"
            />
          </Link>
        </Reveal>
      </main>
    </>
  );
}

function Steps({ steps }: { steps: WorkItem[] }) {
  return (
    <ol className="relative space-y-3">
      {steps.map((step, i) => (
        <Reveal
          key={step.title ?? step.body}
          delay={i * 0.08}
          className="bento flex gap-5 p-6"
        >
          <span className="font-mono text-3xl leading-none font-semibold text-accent opacity-80">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            {step.title && (
              <h3 className="text-lg font-semibold text-fg">{step.title}</h3>
            )}
            <p className={`text-pretty ${step.title ? "mt-2" : ""}`}>{step.body}</p>
            {step.points && <BulletList bullets={step.points} />}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

function BulletList({ bullets }: { bullets: Bullet[] }) {
  return (
    <ul className="mt-4 space-y-2 text-base leading-relaxed">
      {bullets.map((bullet) => {
        const text = typeof bullet === "string" ? bullet : bullet.text;
        return (
          <li key={text} className="flex gap-3 text-pretty">
            <span className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-accent" />
            <div className="min-w-0">
              {text}
              {typeof bullet !== "string" && (
                <ul className="mt-2 space-y-1.5 border-l border-line-strong pl-4 text-[0.95rem] text-muted">
                  {bullet.sub.map((item) => (
                    <li key={item} className="text-pretty">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Section({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="mt-16 sm:mt-24">
      <section className="grid gap-5 md:grid-cols-[13rem_1fr] md:gap-10">
        <div className="md:sticky md:top-10 md:self-start">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="min-w-0 text-[1.05rem] leading-[1.8] text-muted sm:text-lg">
          {children}
        </div>
      </section>
    </Reveal>
  );
}
