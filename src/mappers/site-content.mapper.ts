import type { ISiteContent } from "@/shared/types";
import type { SiteContentOutput } from "@/shared/types/outputs";

export const mapSiteContentToOutput = (
  siteContent: ISiteContent
): SiteContentOutput => {
  return {
    id: siteContent._id.toString(),
    key: siteContent.key,
    section: siteContent.section,
    title: siteContent.title,
    content: siteContent.content,
    data: siteContent.data,
  };
};