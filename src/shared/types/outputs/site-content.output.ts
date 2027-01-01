import { ISiteContent } from "../site-content";


export type SiteContentOutput = Pick<
  ISiteContent,
  | "key"
  | "section"
  | "title"
  | "content"
  | "data"
>& {
  id: string;
};