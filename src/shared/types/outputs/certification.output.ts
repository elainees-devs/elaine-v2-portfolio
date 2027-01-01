import { ICertification } from "../certification";


export type CertificationOutput = Pick<
  ICertification,
  | "name"
  | "issuingOrganization"
  | "credentialId"
  | "credentialUrl"
  | "issueDate"
  | "expiryDate"
  | "doesNotExpire"
  | "displayOrder"
>& {
  id: string;
}