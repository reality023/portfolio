import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountUp, Reveal, ScrollProgress } from "@/components/motion-bits";
import { ProjectCover } from "@/components/project-cover";
import { SplitText } from "@/components/split-text";
import { getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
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

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <ScrollProgress />
      <main className="mx-auto w-[min(100%-2rem,60rem)] py-6 sm:py-8">
        <nav className="flex items-center justify-between gap-4">
          <Link href="/#projects" className="btn btn-ghost px-4 py-2 text-sm font-medium text-muted hover:text-fg">
            ← 전체 프로젝트
          </Link>
          <p className="font-mono text-xs text-muted">
            Case {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
        </nav>

        <ProjectCover
          project={project}
          className="cover-detail mt-5 h-64 rounded-[1.75rem] sm:h-[26rem]"
        />

        <header className="mt-10 sm:mt-14">
          <p className="eyebrow">
            {project.role} · {project.period}
          </p>
          <h1 className="mt-4 text-[2.4rem] leading-[1.12] font-bold tracking-[-0.035em] sm:text-6xl">
            <SplitText text={project.title} delay={0.15} />
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {project.summary}
          </p>
        </header>

        <Reveal className="mt-10 grid gap-3 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="bento p-6">
              <p className="text-[2.6rem] leading-none font-bold tracking-[-0.03em]">
                <CountUp
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  className="gradient-text"
                />
              </p>
              <p className="mt-3 text-sm text-muted">{metric.label}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="bento mt-3 grid gap-6 p-6 text-sm sm:grid-cols-[1fr_1.4fr] sm:p-7">
          <div>
            <p className="eyebrow">Team</p>
            <p className="mt-3 leading-relaxed">{project.team}</p>
          </div>
          <div>
            <p className="eyebrow">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech} className="chip text-xs">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Section title="문제" eyebrow="01 · Problem">
          <ul className="space-y-4">
            {project.problem.map((text) => (
              <li key={text} className="flex gap-3.5">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-3 shadow-[0_0_10px_var(--accent-3)]" />
                {text}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="접근" eyebrow="02 · Approach">
          <ol className="relative space-y-3">
            {project.approach.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 0.08}
                className="bento flex gap-5 p-6"
              >
                <span className="font-mono text-3xl leading-none font-semibold text-accent opacity-80">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-fg">{step.title}</h3>
                  <p className="mt-2">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Section>

        <Section title="결과" eyebrow="03 · Outcome">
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
        </Section>

        <Section title="회고" eyebrow="04 · Retrospective">
          <p className="border-l-2 border-accent pl-5 text-fg/85">
            {project.retrospective}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm">
            {project.links.map((link) => (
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
        </Section>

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
        <div className="text-[1.05rem] leading-[1.8] text-muted sm:text-lg">
          {children}
        </div>
      </section>
    </Reveal>
  );
}
