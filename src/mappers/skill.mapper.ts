import type { ISkill } from "@/shared/types";
import type { SkillOutput } from "@/shared/types/outputs";

export const mapSkillToOutput = (
  skill: ISkill
): SkillOutput => {
  return {
    id: skill._id.toString(),
    name: skill.name,
    category: skill.category,
    description: skill.description,
    icon: skill.icon,
    displayOrder: skill.displayOrder,
  };
};