import { skillCategories } from "@/data/skills.data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-white px-6 py-24 text-black md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
            What I Work With
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Skills & Technologies
          </h2>

          <p className="mt-6 text-base leading-7 text-neutral-600">
            A collection of technologies, tools, and practices I use to
            build reliable, scalable, and user-focused software solutions.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="rounded-2xl border border-neutral-200 p-8 transition-all duration-300 hover:border-black hover:shadow-lg"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-semibold">
                  {category.title}
                </h3>

                <span className="text-sm text-neutral-400">
                  0{index + 1}
                </span>
              </div>

              <p className="mb-6 text-sm leading-6 text-neutral-500">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white"
                  >
                    {skill}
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
