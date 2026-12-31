import { processSteps } from "@/data/process";

export default function Process() {
  return (
    <section id="process" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-16 max-w-2xl">
          <span className="mb-4 block text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
            How I Work
          </span>

          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            My Development Process
          </h2>

          <p className="mt-5 leading-7 text-neutral-500">
            A structured approach to transforming ideas into reliable,
            scalable, and production-ready software solutions.
          </p>
        </div>

        {/* Process steps */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step) => (
            <article
              key={step.number}
              className="group border-t border-neutral-300 py-8 transition-colors duration-300 hover:border-black"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-4xl font-light text-neutral-300 transition-colors group-hover:text-black">
                  {step.number}
                </span>

                <span className="text-xs uppercase tracking-widest text-neutral-400">
                  Step {step.number}
                </span>
              </div>

              <h3 className="mb-4 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mb-6 text-sm leading-7 text-neutral-500">
                {step.description}
              </p>

              <ul className="space-y-2">
                {step.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-center gap-3 text-sm text-neutral-600"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-neutral-400" />
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
