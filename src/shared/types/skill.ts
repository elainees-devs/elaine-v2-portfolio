import type { IAudit } from "./shared/audit";

export interface ISkill extends IAudit {
  name: string;
  category: string;
  description?: string;
  icon?: string;

  displayOrder: number;
  isPublished: boolean;
}