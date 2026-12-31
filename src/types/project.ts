import type { IMedia } from "./shared/media";

export interface IProject {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;

  technologies: string[];
  category: string;

  thumbnail: IMedia;
  gallery: IMedia[];

  liveUrl?: string;
  githubUrl?: string;

  featured: boolean;
  displayOrder: number;
  isPublished: boolean;

  createdAt: Date;
  updatedAt: Date;
}