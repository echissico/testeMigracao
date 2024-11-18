import { BaseModel, BaseFilter, Pageable } from '../base.model';
import { EffetiveModel } from '../effective/effective.model';
import { TenderModel } from '../tenders/tender.model';

export interface ContractModel extends BaseModel {
  contractNumber: string;
  tenderNumber: string;
  supplierNuit: string;
  supplierName: string;
  currencyCode: string;
  year: string;
  signatureDate: Date;
  endingDate: Date;
  contractStatus: string;
  statusReason: string;
  ugbCode: string;
  ugbDescription: string;
  totalValue: number;
  tenderId: number;
  items: ContractItemModel[];
  effetive: EffetiveModel[];
  tender: TenderModel;
}

export interface ContractItemModel extends BaseModel {
  contract: ContractModel;
  itemCode: string;
  itemDescription: string;
  acquisitionUnit: string;
  quantity: number;
  finalPrice: number;
  totalValue: number;
}

export interface ContractPage extends Pageable {
  content: ContractModel[];
}

export interface ContractFilter extends BaseFilter {
  contractNumber: string;
  tenderNumber: string;
  supplierName: string;
  ugbDescription: string;
  year: string;
  signatureDate: Date;
  endingDate: Date;
  signatureStartDate: string;
  signatureEndDate: string;
}
