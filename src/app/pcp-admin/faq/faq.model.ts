import { BaseModel } from 'src/app/base.model';

export interface FaqModel extends BaseModel {
  question: string;
  answer: string;
}
