import { BaseModel } from "../base.model";
import { ContractItemModel } from "../contracts/contract.model";

export interface EffetiveModel extends BaseModel {
    nuitPartner: string;
    namePartner: string;
    gender: string;
    sharePartner: string;
    nationality: string;
    contractId: number;
    contract: ContractItemModel;
    contractNumber: string;
  }
