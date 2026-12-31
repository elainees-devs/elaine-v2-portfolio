export interface ICertification {
  name: string;
  issuingOrganization: string;

  credentialId?: string;
  credentialUrl?: string;

  issueDate: Date;
  expiryDate?: Date;
  doesNotExpire: boolean;

  displayOrder: number;
  isPublished: boolean;

  createdAt: Date;
  updatedAt: Date;
}