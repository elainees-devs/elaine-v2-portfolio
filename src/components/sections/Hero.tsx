
import Link from "next/link";

const highlights = [
  "Full-Stack Development",
  "DevOps & CI/CD",
  "AI-powered Solutions",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Background effects */}
      <div className="absolute -right-40 -top-40 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="container grid items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to opportunities
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400">
            Hello, I&apos;m Elaine Muhombe
          </p>  

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            I build digital products that{" "}
            <span className="gradient-text">
              solve real problems.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            A software developer passionate about building
            reliable applications, solving complex problems,
            and transforming ideas into meaningful digital
            solutions.
          </p>

          {/* Areas of focus */}
          <div className="mt-8 flex flex-wrap gap-3">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-7 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-1"
            >
              Explore My Work ↗
            </Link>

            <Link
              href="#contact"
              className="rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-cyan-400 hover:bg-white/5"
            >
              Get In Touch
            </Link>
          </div>

          <p className="mt-12 text-sm text-slate-500">
            Turning ideas into useful software.
          </p>
        </div>

        {/* RIGHT CONTENT - DEVELOPER CARD */}
        <div className="relative">
          <div className="glass-card overflow-hidden p-6 shadow-2xl">

            {/* Window header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
              </div>

              <span className="font-mono text-xs text-slate-500">
                developer.ts
              </span>
            </div>

            {/* Code content */}
            <div className="space-y-4 py-8 font-mono text-sm leading-7">

              <p className="text-slate-500">
                {"// A little about my approach"}
              </p>

              <p>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-cyan-400">developer</span> = {"{"}
              </p>

              <div className="space-y-2 pl-6">
                <p>
                  <span className="text-slate-400">focus:</span>{" "}
                  <span className="text-green-300">
                    {'"Full Stack"'}
                  </span>,
                </p>

                <p>
                  <span className="text-slate-400">builds:</span>{" "}
                  <span className="text-green-300">
                    {'"For impact"'}
                  </span>,
                </p>

                <p>
                  <span className="text-slate-400">mindset:</span>{" "}
                  <span className="text-green-300">
                    {'"Always learning"'}
                  </span>,
                </p>

                <p>
                  <span className="text-slate-400">workflow:</span> [
                </p>

                <div className="pl-6 text-cyan-300">
                  <p>{'"Plan",'}</p>
                  <p>{'"Build",'}</p>
                  <p>{'"Test",'}</p>
                  <p>{'"Deploy"'}</p>
                </div>

                <p>],</p>
              </div>

              <p>{"};"}</p>

              <p className="pt-4 text-green-400">
                {"// Ready to solve the next challenge."}
              </p>
            </div>

            {/* Bottom highlights */}
            <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
              {[
                "Build",
                "Automate",
                "Deliver",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-lg bg-white/5 p-3 text-center"
                >
                  <p className="text-sm font-semibold text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
