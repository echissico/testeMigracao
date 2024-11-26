import { BaseModel, Pageable, BaseFilter } from '../base.model';

export interface ReferencePriceItemModel extends BaseModel {
  itemCode: string;
  itemDescription: string;
  prices: ReferencePriceModel[];
}

export interface ReferencePriceModel extends BaseModel {
  item: ReferencePriceItemModel;
  territoryCode: string;
  territoryDescription: string;
  acquisitionUnit: string;
  referencePriceValue: number;
  startDate: Date;
}

export interface ReferencePricePage extends Pageable {
  content: ReferencePriceItemModel[];
}

export interface ReferencePriceFilter extends BaseFilter {
  itemCode: string;
  itemDescription: string;
}

export interface ReferencePriceProposalModel extends BaseModel {
  itemCode: string;
  itemDescription: string;
  acquisitionUnit: string;
  districtCode: string;
  referencePrice: number;
  supplierNuit: string;
}
