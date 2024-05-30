import { BaseModel } from 'src/app/core/base.model';

export interface TerritoryModel extends BaseModel {
  code: string;
  name: string;
  type: string;
  parentId: number;
}

export interface CodeDescriptionModel extends BaseModel {
  parentId?: any;
  code: any;
  description: string;
}


export enum StatusEnum {

  INACTIVE,

	ACTIVE



}
