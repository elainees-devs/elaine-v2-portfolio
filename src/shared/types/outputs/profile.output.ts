import type { IProfile } from "../profile";

export type ProfileOutput = Pick<
  IProfile,
  | "key"
  | "fullName"
  | "title"
  | "headline"
  | "bio"
  | "email"
  | "phone"
  | "location"
  | "profileImage"
  | "resume"
  | "socialLinks"
> & {
  id: string;
};