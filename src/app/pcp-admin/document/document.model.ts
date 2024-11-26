import { BaseModel } from 'src/app/base.model';

export interface DocumentCategoryModel extends BaseModel {
  name: string;
  description: string;
}

export interface DocumentModel extends BaseModel {
  name: string;
  description: string;
  content: string;
  categoryId: number;
  category: DocumentCategoryModel;
}
