import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountUp, Reveal, ScrollProgress } from "@/components/motion-bits";
import { ProjectCover } from "@/components/project-cover";
import { SplitText } from "@/components/split-text";
import { getProject, projects } from "@/content/projects";

const label = "font-mono text-xs tracking-widest text-muted uppercase";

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
      <main className="mx-auto w-[min(100%-2rem,52rem)] py-8">
        <Link
          href="/#projects"
          className="inline-flex rounded-full border border-line bg-card px-4 py-2 text-sm text-muted transition-colors hover:text-fg"
        >
          ← 전체 프로젝트
        </Link>

        <ProjectCover
          project={project}
          className="mt-6 h-56 rounded-[1.75rem] sm:h-80"
        />

        <header className="mt-10">
          <p className={label}>
            {project.role} · {project.period}
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            <SplitText text={project.title} delay={0.15} />
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {project.summary}
          </p>
        </header>

        <Reveal className="mt-10 grid gap-3 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-3xl border border-line bg-card p-6"
            >
              <p className="text-4xl font-bold tracking-tight">
                <CountUp
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  className="gradient-text"
                />
              </p>
              <p className="mt-2 text-sm text-muted">{metric.label}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-4 grid gap-6 rounded-3xl border border-line bg-card p-6 text-sm sm:grid-cols-2">
          <div>
            <p className={label}>Team</p>
            <p className="mt-2">{project.team}</p>
          </div>
          <div>
            <p className={label}>Stack</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Section title="문제" eyebrow="01 · Problem">
          <ul className="space-y-3">
            {project.problem.map((text) => (
              <li key={text} className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-3" />
                {text}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="접근" eyebrow="02 · Approach">
          <ol className="space-y-4">
            {project.approach.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 0.08}
                className="rounded-3xl border border-line bg-card p-6"
              >
                <p className="font-mono text-sm text-accent">0{i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-fg">
                  {step.title}
                </h3>
                <p className="mt-2">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </Section>

        <Section title="결과" eyebrow="03 · Outcome">
          <ul className="space-y-3">
            {project.outcome.map((text) => (
              <li key={text} className="flex gap-3">
                <span className="text-accent-2">✓</span>
                {text}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="회고" eyebrow="04 · Retrospective">
          <p>{project.retrospective}</p>
          <ul className="mt-6 flex gap-4 text-sm">
            {project.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Reveal className="mt-20">
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center justify-between gap-6 rounded-[1.75rem] border border-line bg-card p-7 transition-colors hover:border-accent"
          >
            <div>
              <p className={label}>Next Project</p>
              <p className="mt-2 text-2xl font-bold tracking-tight">
                {next.title}
              </p>
            </div>
            <span className="text-3xl text-accent transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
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
    <Reveal className="mt-16">
      <section>
        <p className={label}>{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <div className="mt-5 leading-relaxed text-muted">{children}</div>
      </section>
    </Reveal>
  );
}
