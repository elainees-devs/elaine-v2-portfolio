import type { IProfile } from "@/shared/types";
import type { ProfileOutput } from "@/shared/types/outputs";

export const mapProfileToOutput = (
  profile: IProfile
): ProfileOutput => {
  return {
    id: profile._id.toString(),
    key: profile.key,
    fullName: profile.fullName,
    title: profile.title,
    headline: profile.headline,
    bio: profile.bio,
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    profileImage: profile.profileImage,
    resume: profile.resume,
    socialLinks: profile.socialLinks,
  };
};