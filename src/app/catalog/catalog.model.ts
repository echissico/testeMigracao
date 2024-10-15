import { BaseModel, Pageable, BaseFilter } from '../base.model';

export interface ItemFamilyModel extends BaseModel {
  code: string;
  name: string;
}

export interface ItemGroupModel extends BaseModel {
  code: string;
  name: string;
  family: ItemFamilyModel;
}

export interface ItemSubgroupModel extends BaseModel {
  code: string;
  name: string;
  group: ItemGroupModel;
}

export interface MetaItemModel extends BaseModel {
  code: string;
  name: string;
  description: string;
  subgroup: ItemSubgroupModel;
}

export interface ItemModel extends BaseModel {
  code: string;
  name: string;
  description: string;
  metaItem: MetaItemModel;
}

export interface CatalogPage extends Pageable {
  content: ItemModel[];
}

export interface CatalogFilter extends BaseFilter {
  code: string;
  name: string;
  description: string;
  subgroupId: number;
  groupId: number;
  familyId: number;
}

export interface SimpleModel extends BaseModel {
  code: string;
  name: string;
}

export interface ItemProposalModel extends BaseModel {
  referenceItemCode: string;
  referenceMetaItemCode: string;
  proposedItem: string;
  acquisitionUnit: string;
  technicalSpecification: string;
  contact: string;
}

export interface AcquisitionUnitModel extends BaseModel {
  metaItemCode: string;
  acquisitionUnit: string;
  externalPackage: string;
  externalQuantity: number;
  internalPackage: string;
  internalQuantity: number;
  measurementUnit: string;
}
