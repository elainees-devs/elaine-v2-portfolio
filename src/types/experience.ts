export interface IExperience {
  title: string;
  organization: string;
  type: string;
  location?: string;
  description: string;
  responsibilities: string[];

  startDate: Date;
  endDate?: Date;
  isCurrent: boolean;

  technologies: string[];

  displayOrder: number;
  isPublished: boolean;

  createdAt: Date;
  updatedAt: Date;
}