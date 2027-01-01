import { Types } from "mongoose";
import type { IAudit } from "./shared/audit";
import type { IMedia } from "./shared/media";

export interface IProject extends IAudit {
  _id:Types.ObjectId;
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
}