import type { ICertification } from "@/shared/types";
import type { CertificationOutput } from "@/shared/types/outputs";

export const mapCertificationToOutput = (
  certification: ICertification
): CertificationOutput => {
  return {
    id:certification._id.toString(),
    name: certification.name,
    issuingOrganization: certification.issuingOrganization,
    credentialId: certification.credentialId,
    credentialUrl: certification.credentialUrl,
    issueDate: certification.issueDate,
    expiryDate: certification.expiryDate,
    doesNotExpire: certification.doesNotExpire,
    displayOrder: certification.displayOrder,
  };
};