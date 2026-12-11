import Image from "next/image";
import { ProjectItem } from "@/components/ProjectItem";
import { ResponsiveHeader } from "@/components/ResponsiveHeader";
import { profile, projects, services } from "@/data/content";

const sectionClass = "mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-24";
const headingClass = "font-sans text-sm font-medium text-muted";

export default function Home() {
  const timeline = [...projects].sort((a, b) => b.period.localeCompare(a.period));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <ResponsiveHeader name={profile.name} />

      <main id="main">
        <section className={`${sectionClass} relative min-h-[560px] overflow-hidden pt-14 md:min-h-[680px] md:pt-24`}>
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="/images/profile-pic.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-25 grayscale"
            />
            <div
              className="absolute inset-0 z-10"
              style={{
                backgroundImage: "var(--background-pattern)",
                backgroundRepeat: "repeat",
                backgroundSize: "240px 240px",
              }}
            />
            <div className="absolute inset-0 z-20 bg-paper/20" />
          </div>

          <div className="relative z-30 md:max-w-[58%]">
            <h1 className="font-sans text-[clamp(3.2rem,8.5vw,7rem)] font-semibold leading-[0.92] tracking-tighter">
              {profile.name}
            </h1>
            <p className="mt-6 font-sans text-xl font-medium md:text-2xl">{profile.role}</p>
            <p className="mt-6 max-w-xl text-xl text-muted">{profile.intro}</p>
            <div className="mt-10 flex flex-wrap gap-4 font-sans text-sm font-semibold">
              <a href={profile.cv} download className="rounded-full bg-ink px-6 py-3 text-paper hover:opacity-85">
                Download CV
              </a>
              <a href={`mailto:${profile.email}`} className="rounded-full border border-ink px-6 py-3 hover:bg-ink hover:text-paper">
                Email me
              </a>
            </div>
          </div>
        </section>

        <section id="services" className={sectionClass}>
          <h2 className={headingClass}>Services</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title}>
                <h3 className="font-sans text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-base text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className={sectionClass}>
          <h2 className={`${headingClass} mb-8`}>Selected work</h2>
          {projects.map((p) => (
            <ProjectItem key={p.slug} project={p} />
          ))}
        </section>

        <section id="timeline" className={sectionClass}>
          <h2 className={headingClass}>Timeline</h2>
          <ol className="mt-8 border-l border-line">
            {timeline.map((p) => (
              <li key={p.slug} className="relative pb-8 pl-8 last:pb-0">
                <span aria-hidden className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-ink" />
                <p className="font-sans text-sm text-muted">{p.period}</p>
                <p className="font-sans text-lg font-semibold">{p.role}, {p.name}</p>
                <p className="max-w-prose text-base text-muted">{p.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className={sectionClass}>
          <h2 className={headingClass}>Contact</h2>
          <p className="mt-6 font-sans text-[clamp(1.8rem,5vw,3.5rem)] font-semibold leading-tight tracking-tight">
            <a href={`mailto:${profile.email}`} className="underline decoration-line underline-offset-8 hover:decoration-ink">
              {profile.email}
            </a>
          </p>
          {/* <p className="mt-4 text-muted">{profile.phone}</p> */}
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm font-medium">
            {profile.links.map((l) => (
              <li key={l.href}>
                <a className="text-accent underline underline-offset-4" href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-10 font-sans text-sm text-muted md:px-10">
        {profile.name}
      </footer>
    </>
  );
}
