import { IAudit } from "./shared/audit";

export interface ISiteContent extends IAudit {
  key: string;
  section: string;
  title: string;
  content?: string;

  data?: Record<string, unknown>;

  isPublished: boolean;

  createdAt: Date;
  updatedAt: Date;
}