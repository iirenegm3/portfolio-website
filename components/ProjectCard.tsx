import { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-[24px] border border-white/15 bg-[#161616] transition duration-300 hover:border-[#c58aa5] hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
      <div className="flex h-52 w-full items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#222]">
        <span className="px-6 text-center text-sm uppercase tracking-[0.18em] text-[#c58aa5]">
          {project.tags[0]}
        </span>
      </div>

      <div className="p-6">
        <h4 className="mb-3 text-xl font-semibold leading-snug text-white">
          {project.title}
        </h4>

        <p className="mb-5 leading-7 text-neutral-300">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-[#e6c26a]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-[#c58aa5]">
            {project.featured ? "Featured Project" : "Selected Project"}
          </span>

          <button
            type="button"
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-white transition hover:border-[#e6c26a] hover:text-[#e6c26a]"
          >
            View details
          </button>
        </div>
      </div>
    </article>
  );
}