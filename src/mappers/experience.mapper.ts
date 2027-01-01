import type { IExperience } from "@/shared/types";
import type { ExperienceOutput } from "@/shared/types/outputs";

export const mapExperienceToOutput = (
  experience: IExperience
): ExperienceOutput => {
  return {
    id: experience._id.toString(),
    title: experience.title,
    organization: experience.organization,
    type: experience.type,
    location: experience.location,
    description: experience.description,
    responsibilities: experience.responsibilities,
    startDate: experience.startDate,
    endDate: experience.endDate,
    isCurrent: experience.isCurrent,
    technologies: experience.technologies,
    displayOrder: experience.displayOrder,
  };
};