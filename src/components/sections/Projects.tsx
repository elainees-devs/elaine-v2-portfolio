import { projects } from "@/data/projects.data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
            My Work
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Featured Projects<span className="text-neutral-400">.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-neutral-500">
            A selection of projects demonstrating my experience
            in building practical software solutions, developing
            APIs, and automating business processes.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-950"
            >
              {/* Project Number */}
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-medium text-neutral-400">
                  0{index + 1}
                </span>

                <span className="text-xs uppercase tracking-wider text-neutral-400">
                  {project.category}
                </span>
              </div>

              {/* Project Information */}
              <h3 className="mb-4 text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mb-7 flex-grow text-sm leading-7 text-neutral-500">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mb-8 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-600 dark:border-neutral-700 dark:text-neutral-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex items-center gap-6 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold transition-colors hover:text-neutral-500"
                >
                  GitHub ↗
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold transition-colors hover:text-neutral-500"
                >
                  Live Demo ↗
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
