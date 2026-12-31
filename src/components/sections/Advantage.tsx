import { advantages } from "@/data/advantage.data";

export default function CompetitiveAdvantage() {
  return (
    <section
      id="competitive-advantage"
      className="py-24 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="max-w-2xl mb-16">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
            Why Work With Me
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">
            More Than Just
            <span className="block text-neutral-500">
              Writing Code.
            </span>
          </h2>

          <p className="mt-6 text-neutral-500 text-base md:text-lg leading-relaxed">
            I combine technical knowledge, practical experience, and
            a problem-solving mindset to build software that makes
            a difference.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advantages.map((advantage) => (
            <div
              key={advantage.number}
              className="group border border-neutral-200 dark:border-neutral-800 p-8 rounded-2xl transition-all duration-300 hover:border-neutral-500 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-mono text-neutral-400">
                  / {advantage.number}
                </span>

                <span className="w-8 h-px bg-neutral-300 dark:bg-neutral-700 group-hover:w-14 transition-all duration-300" />
              </div>

              <h3 className="text-xl md:text-2xl font-semibold mb-4">
                {advantage.title}
              </h3>

              <p className="text-neutral-500 leading-relaxed mb-8">
                {advantage.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {advantage.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-2 rounded-full border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
