import { z } from "zod";
import {
  getDatePolicyIssues,
  type DatePolicy,
  type DatePolicyMode,
} from "../../shared/validation/date-policies";

export interface ZodDatePolicyValues {
  startDate?: Date;
  date?: Date;
  flag?: boolean;
}

export function addDatePolicyIssues(
  ctx: z.RefinementCtx,
  policy: DatePolicy,
  dateField: string,
  values: ZodDatePolicyValues,
  mode: DatePolicyMode
): void {
  const issues = getDatePolicyIssues(policy, values, mode);

  for (const message of issues) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: [dateField],
      message,
    });
  }
}
