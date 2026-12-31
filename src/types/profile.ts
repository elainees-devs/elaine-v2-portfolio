import { IAudit } from "./shared/audit";
import type { IMedia } from "./shared/media";
export interface ISocialLink {
  platform: string;
  url: string;
}


export interface IProfile extends IAudit {
  key: string;
  fullName: string;
  title: string;
  headline: string;
  bio: string;
  email: string;
  phone?: string;
  location?: string;

  profileImage?: IMedia;
  resume?: IMedia;

  socialLinks: ISocialLink[];
  isPublished: boolean;

  createdAt: Date;
  updatedAt: Date;
}