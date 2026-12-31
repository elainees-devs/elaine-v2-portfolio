import type { ICertification } from "../certification";
import type { CreateInput, UpdateInput } from "./base.input";

export type CreateCertificationInput = CreateInput<ICertification>;

export type UpdateCertificationInput = UpdateInput<ICertification>;
