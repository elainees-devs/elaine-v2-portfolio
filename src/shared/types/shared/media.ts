export interface IMedia {
  publicId: string;
  url: string;
  secureUrl: string;
  resourceType: "image" | "video" | "raw";
  format: string;
  folder: string;
  fileName: string;
}