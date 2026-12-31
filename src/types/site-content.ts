export interface ISiteContent {
  key: string;
  section: string;
  title: string;
  content?: string;

  data?: Record<string, unknown>;

  isPublished: boolean;

  createdAt: Date;
  updatedAt: Date;
}