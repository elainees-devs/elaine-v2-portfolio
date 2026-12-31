export interface ISocialLink {
  platform: string;
  url: string;
}

import type { IMedia } from "./shared/media";

export interface ISocialLink {
  platform: string;
  url: string;
}

export interface IProfile {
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