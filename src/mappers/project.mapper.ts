import type { IProject } from "@/shared/types";
import type { ProjectOutput } from "@/shared/types/outputs";

export const mapProjectToOutput = (
  project: IProject
): ProjectOutput => {
  return {
    id: project._id.toString(),
    title: project.title,
    slug: project.slug,
    shortDescription: project.shortDescription,
    description: project.description,
    technologies: project.technologies,
    category: project.category,
    thumbnail: project.thumbnail,
    gallery: project.gallery,
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    featured: project.featured,
    displayOrder: project.displayOrder,
  };
};