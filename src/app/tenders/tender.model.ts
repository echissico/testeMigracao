import { Time } from '@angular/common';
import { BaseFilter, BaseModel, Pageable } from '../base.model';

export interface TenderModel extends BaseModel {
  tenderNumber: string;
  ugbCode: string;
  ugbDescription: string;
  ugeCode: number;
  ugeDescription: string;
  provinceCode: string;
  provinceName: string;
  tenderStatus: string;
  statusReason: string;
  modalityCode: string;
  modalityName: string;
  regime: string;
  year: string;
  currencyCode: string;
  totalValue: number;
  lastConformanceDate: Date;
  proposalSubmissionPlace: string;
  proposalSubmissionAddress: string;
  proposalSubmissionDeadline: Date;
  proposalOpeningPlace: string;
  proposalOpeningAddress: string;
  proposalOpeningDate: Date;
  foreseenAdjudicationDate: Date;
  items: TenderItemModel[];
  contractObject:string;
}

export interface TenderItemModel extends BaseModel {
  tender: TenderModel;
  itemCode: string;
  itemDescription: string;
  acquisitionUnit: string;
  groupCode: string;
  groupName: string;
  metaItemCode: string;
  metaItemName: string;
  quantity: number;
  referencePriceValue: number;
  totalValue: number;
}

export interface TenderDocumentModel extends BaseModel {
  tenderNumber: string;
  documentName: string;
  fileName: string;
  content: string;
}

export interface ModalityModel extends BaseModel {
  code: string;
  name: string;
}

export enum TenderStatuses {
  LAUNCHED = 'Lançado',
  ADJUDICATED = 'Adjudicado',
  CANCELED = 'Cancelado',
  INVALIDATED = 'Invalidado',
  DESERTED = 'Deserto',
}

export interface TenderStatus {
  code: string;
  name: string;
}

export interface ProvinceModel extends BaseModel {
  code: string;
  name: string;
}

export interface DistrictModel extends BaseModel {
  code: string;
  name: string;
  provinceId: number;
}

export interface TenderPage extends Pageable {
  content: TenderModel[];
}

export interface TenderFilter extends BaseFilter {
  tenderNumber: string;
  ugbDescription: string;
  provinceCode: string;
  tenderStatus: string;
  modalityCode: string;
  regime: string;
  year: string;
  groupCode: string;
  fereseenStartDate: string;
  fereseenEndDate: string;
}

export interface ContractingPlanFilter extends BaseFilter {
  modalityCode: string;
  year: string;
  month: string;
}

export interface ContractingPlanModel extends BaseModel {
  code: string;
  modalityCode: string;
  modalityName: string;
  year: string;
  month: string;
  regime: number;
  items: ContractingPlanItemModel[];
}

export interface ContractingPlanItemModel extends BaseModel {
  contractingPlan: ContractingPlanModel;
  itemCode: string;
  itemDescription: string;
  acquisitionUnit: string;
  quantity: number;
}

export interface ContractingPlanPage extends Pageable {
  content: ContractingPlanModel[];
}
