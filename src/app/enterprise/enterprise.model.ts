import { BaseModel } from '../core/base.model';
import { CareerModel, RoomTypeModel } from '../settings/settings.model';
import { UserModel } from '../user/user.model';

export interface EnterpriseModel extends BaseModel {
  uuid?: string;
  nuit: string;
  commercialName?: string;
  nameEstablishment?: string;
  cae?: string;
  nuel?: string;
  licenseNumber: string;
  licenseHolder?: string;
  issueDate?: Date;
  expirationDate?: Date;
  shareCapital?: number;
  investedValue?: number;
  explorationActivity?: string;
  explorerGroup?: string;
  operationalSituation?: string;
  operationalSituationStatus?: string;

  typeId?: number;
  typeDescription?: string;
  categoryId?: number;
  categoryDescription?: string;
  classificationId?: number;
  classificationDescription?: string;

  // Location
  provinceId?: number;
  provinceName?: string;
  districtId?: number;
  districtName?: string;
  administrativePostId?: number;
  administrativePostName?: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  mailbox?: string;
  cep?: string;
  phone?: string;
  email?: string;
  website?: string;
  operatorPhone?: string;
  operatorEmail?: string;
  operatorWebsite?: string;

  recordStatus?: string;
  conformanceStatus?: string;

  managerId?: number;
  managerName?: string;
  managerNuit?: string;
  managerEmail?: string;
  managerPhone?: string;
  managerCountryId?: number;

  // Capacity
  numberOfTables?: number;
  numberOfChairs?: number;
  maximumConferenceRoomCapacity?: number;
  numberOfConferenceRooms?: number;
  workers?: EnterpriseWorkerModel[];
  rooms?: EnterpriseRoomModel[];
  representatives?: EnterpriseRepresentativeModel[];
  documents?: EnterpriseDocumentModel[];
  banks?: EnterpriseBankModel[];

  documentType?: string;
}

export interface PreRegistrationDTO {
  enterprises: EnterpriseModel[];
  representative: EnterpriseRepresentativeModel;
}

export interface conformanceDTO {
  status: string;
  reason: string;
  licenseNumber: string;
}

export interface EnterpriseWorkerModel extends BaseModel {
  enterpriseId?: EnterpriseModel;
  countryId?: number;
  countryName?: string;
  gender?: string;
  numberOfWorkers: number;
  numberOfWorkersSeasonal: number;
  total?: number;
  careerId: number;
  careerDescription?: string;
  careerClassificationId: number;
  careerClassificationDescription?: string;
}

export interface EnterpriseRoomModel extends BaseModel {
  enterpriseId?: EnterpriseModel;
  roomTypeId: number;
  roomTypeDescription?: string;
  numberOfRooms: number;
}

export interface EnterpriseRepresentativeModel extends BaseModel {
  enterpriseId?: EnterpriseModel;
  userId?: number;
  countryId: number;
  countryName?: string;
  nuit: string;
  name: string;
  email: string;
  phone: string;
  representativeType?: string;
}

export interface EnterpriseDocumentModel extends BaseModel {
  enterpriseId?: EnterpriseModel;
  name?: string;
  description?: string;
  type: string;
  fileName?: string;
  content?: string;
}

export interface EnterpriseBankModel extends BaseModel {
  enterpriseId?: EnterpriseModel;
  countryId: number;
  countryName?: string;
  bankId: number;
  bankName?: string;
  foreignBank: string;
  // accountNumber: string;
}
