import { ISkill } from "../skill";


export type SkillOutput = Pick<
  ISkill,
  | "name"
  | "category"
  | "description"
  | "icon"
  | "displayOrder"
>& {
  id: string;
};