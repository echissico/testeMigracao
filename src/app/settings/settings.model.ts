import { BaseModel } from './../core/base.model';

export interface EnterpriseTypeModel extends BaseModel {
  name: string;
}

export interface EnterpriseCategoryModel extends BaseModel {
  name: string;
}

export interface EnterpriseClassificationModel extends BaseModel {
  name: string;
}

export interface CareerModel extends BaseModel {
  name: string;
  serviceType: ServiceTypeModel;
}

export interface ServiceTypeModel extends BaseModel {
  name: string;
}

export interface RoomTypeModel extends BaseModel {
  name: string;
}
