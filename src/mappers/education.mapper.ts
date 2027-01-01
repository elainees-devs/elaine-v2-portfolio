import type { IEducation } from "@/shared/types";
import type { EducationOutput } from "@/shared/types/outputs";

export const mapEducationToOutput = (
  education: IEducation
): EducationOutput => {
  return {
    id: education._id.toString(),
    institution: education.institution,
    qualification: education.qualification,
    fieldOfStudy: education.fieldOfStudy,
    description: education.description,
    startDate: education.startDate,
    endDate: education.endDate,
    isCurrent: education.isCurrent,
    displayOrder: education.displayOrder,
  };
};