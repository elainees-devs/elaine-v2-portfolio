import { IUser } from "@/shared/types";
import { UserOutput } from "@/shared/types/outputs";


export const mapUserToOutput = (
  user: IUser
): UserOutput => {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
  };
};