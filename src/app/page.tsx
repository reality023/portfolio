import { BentoCard } from "@/components/bento-card";
import { Marquee } from "@/components/marquee";
import { CountUp, Magnetic } from "@/components/motion-bits";
import { ProjectCover } from "@/components/project-cover";
import { SplitText } from "@/components/split-text";
import {
  experience,
  principles,
  profile,
  stack,
  stats,
} from "@/content/profile";
import { projects } from "@/content/projects";

const label = "font-mono text-xs tracking-widest text-muted uppercase";

export default function Home() {
  const [featured, ...rest] = projects;

  return (
    <>
      <header className="sticky top-4 z-40 mx-auto mt-4 flex w-[min(100%-2rem,72rem)] items-center justify-between rounded-full border border-line bg-card/70 px-5 py-2.5 backdrop-blur-xl">
        <a href="#top" className="font-semibold">
          {profile.name}
        </a>
        <nav className="flex gap-5 text-sm text-muted">
          <a className="transition-colors hover:text-fg" href="#projects">
            프로젝트
          </a>
          <a className="transition-colors hover:text-fg" href="#experience">
            경력
          </a>
          <a className="transition-colors hover:text-fg" href="#contact">
            연락처
          </a>
        </nav>
      </header>

      <main
        id="top"
        className="mx-auto grid w-[min(100%-2rem,72rem)] scroll-mt-24 grid-cols-1 gap-4 py-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {/* 소개 */}
        <BentoCard
          className="md:col-span-2 lg:col-span-3 lg:row-span-2"
          tilt={1.5}
        >
          <div className="aurora">
            <span />
            <span />
            <span />
          </div>
          <div className="relative flex h-full min-h-[26rem] flex-col justify-between gap-10 p-7 sm:p-10">
            <p className={label}>Portfolio</p>
            <div>
              <h1 className="text-4xl leading-[1.15] font-bold tracking-tight sm:text-6xl">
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
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {profile.intro}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-flex rounded-full bg-fg px-6 py-3 text-sm font-semibold text-bg"
                >
                  프로젝트 보기 ↓
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resumeUrl}
                  className="inline-flex rounded-full border border-line bg-card/60 px-6 py-3 text-sm font-semibold backdrop-blur"
                >
                  이력서 PDF
                </a>
              </Magnetic>
            </div>
          </div>
        </BentoCard>

        {/* 상태 */}
        <BentoCard index={1}>
          <div className="flex h-full flex-col justify-between gap-6 p-6">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-accent-3 text-lg font-bold text-white">
              {profile.initials}
            </div>
            <div>
              <p className="flex items-center gap-2.5 text-sm font-medium">
                <span className="pulse-dot" />
                {profile.status}
              </p>
              <p className="mt-2 text-sm text-muted">{profile.location}</p>
            </div>
          </div>
        </BentoCard>

        {/* 숫자 */}
        <BentoCard index={2}>
          <dl className="flex h-full flex-col justify-between gap-4 p-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline justify-between gap-3"
              >
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="text-3xl font-bold tracking-tight">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </BentoCard>

        {/* 대표 프로젝트 */}
        <BentoCard
          id="projects"
          href={`/projects/${featured.slug}`}
          className="md:col-span-2 lg:row-span-2"
        >
          <div className="flex h-full flex-col">
            <ProjectCover project={featured} className="min-h-56 flex-1" />
            <ProjectText project={featured} featured />
          </div>
        </BentoCard>

        {rest.map((project, i) => (
          <BentoCard
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="md:col-span-2"
            index={i + 1}
          >
            <div className="grid h-full sm:grid-cols-[2fr_3fr]">
              <ProjectCover project={project} className="min-h-40" />
              <ProjectText project={project} />
            </div>
          </BentoCard>
        ))}

        {/* 기술 스택 */}
        <BentoCard className="md:col-span-2 lg:col-span-4" tilt={0}>
          <div className="space-y-3 py-6">
            <p className={`${label} px-6`}>Tech Stack</p>
            <Marquee items={stack.frontend} />
            <Marquee items={stack.backend} reverse duration={38} />
          </div>
        </BentoCard>

        {/* 경력 */}
        <BentoCard id="experience" className="md:col-span-2" tilt={2}>
          <div className="p-6 sm:p-8">
            <p className={label}>Experience</p>
            <ol className="mt-6 space-y-6 border-l border-line pl-6">
              {experience.map((job) => (
                <li key={job.company} className="relative">
                  <span className="absolute top-1.5 -left-[1.82rem] size-2.5 rounded-full bg-accent ring-4 ring-card" />
                  <p className="font-mono text-xs text-muted">{job.period}</p>
                  <p className="mt-1 font-semibold">
                    {job.company}
                    <span className="font-normal text-muted">
                      {" "}
                      · {job.title}
                    </span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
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
            <p className={label}>How I Work</p>
            <ul className="mt-6 space-y-5">
              {principles.map((item, i) => (
                <li key={item.title} className="flex gap-4">
                  <span className="font-mono text-sm text-accent">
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
          <div className="relative flex flex-col items-start gap-8 p-7 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={label}>Contact</p>
              <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
                함께 만들고 싶은 것이 있다면
                <br />
                <span className="gradient-text">편하게 연락 주세요.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <Magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex rounded-full bg-fg px-7 py-4 font-semibold text-bg"
                >
                  {profile.email}
                </a>
              </Magnetic>
              <ul className="flex gap-5 text-sm text-muted">
                {profile.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-fg"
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

      <footer className="mx-auto w-[min(100%-2rem,72rem)] pb-10 text-center font-mono text-xs text-muted">
        © {profile.name}
      </footer>
    </>
  );
}

function ProjectText({
  project,
  featured = false,
}: {
  project: (typeof projects)[number];
  featured?: boolean;
}) {
  return (
    <div className="flex flex-col justify-between gap-5 p-6">
      <div>
        <p className="font-mono text-xs text-muted">
          {project.role} · {project.period}
        </p>
        <h3
          className={`mt-2 font-bold tracking-tight ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}
        >
          {project.title}
          <span className="ml-2 inline-block text-accent transition-transform duration-300 group-hover:translate-x-1.5">
            →
          </span>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.7rem] text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}
