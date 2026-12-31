import type { IAudit } from "../shared/audit";

/**
 * Removes system-managed audit fields from inputs.
 */
export type CreateInput<T extends IAudit> = Omit<
  T,
  keyof IAudit
>;

/**
 * Makes all create-input fields optional for updates.
 */
export type UpdateInput<T extends IAudit> = Partial<
  CreateInput<T>
>;
