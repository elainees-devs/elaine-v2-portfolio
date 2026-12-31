import { focusAreas, stats, strengths } from "@/data/about.data";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="container">
        {/* Section heading */}
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Get to know me
          </p>

          <h2
            id="about-heading"
            className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            About{" "}
            <span className="gradient-text">Me.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            A software developer passionate about technology,
            engineering solutions, and building products that
            make a meaningful difference.
          </p>
        </div>

        {/* Main content */}
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* About description */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white">
              Turning ideas into{" "}
              <span className="text-cyan-400">
                meaningful solutions.
              </span>
            </h3>

            <p className="text-base leading-8 text-slate-400">
              My journey into technology has shaped my interest
              in software engineering and solving real-world
              problems through technology.
            </p>

            <p className="text-base leading-8 text-slate-400">
              I enjoy building full-stack applications, designing
              backend systems, working with databases, and
              developing solutions that address practical
              business challenges.
            </p>

            <p className="text-base leading-8 text-slate-400">
              My current technology interests include Next.js,
              TypeScript, PostgreSQL, Supabase, Docker, and
              CI/CD. I am also exploring how AI can improve
              software development and help create smarter
              applications.
            </p>

            <p className="text-base leading-8 text-slate-400">
              My goal is to continuously grow as a software
              engineer, develop confidence in solving complex
              problems, and take products from an initial idea
              through development to production.
            </p>

            {/* Strengths */}
            <div className="flex flex-wrap gap-3 pt-3">
              {strengths.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card flex min-h-36 flex-col justify-center p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30"
              >
                <h3 className="text-3xl font-bold text-cyan-400 sm:text-4xl">
                  {stat.value}
                </h3>

                <p className="mt-3 text-sm text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Areas of focus */}
        <div className="mt-20">
          <div className="mb-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
              What I do
            </p>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              My Areas of Focus
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {focusAreas.map((area) => (
              <article
                key={area.number}
                className="glass-card group p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30"
              >
                <span className="mb-8 block font-mono text-sm text-cyan-400">
                  / {area.number}
                </span>

                <h4 className="mb-4 text-xl font-semibold text-white transition group-hover:text-cyan-300">
                  {area.title}
                </h4>

                <p className="text-sm leading-7 text-slate-400">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
