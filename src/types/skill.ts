export interface ISkill {
  name: string;
  category: string;
  description?: string;
  icon?: string;

  displayOrder: number;
  isPublished: boolean;

  createdAt: Date;
  updatedAt: Date;
}