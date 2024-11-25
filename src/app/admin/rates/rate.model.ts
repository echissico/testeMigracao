import { Timestamp } from "rxjs/internal/operators/timestamp"

export interface ServiceRateModel{
  id: number
  creationDate: Date
  createdBy: number
  updateDate: Date
  updatedBy: string
  activationDate: Date
  activatedBy: number
  state: number
  active: boolean
  code: string
  description: string
  parentId: number
  select:boolean
  categories: CategoryModel[]
  scenario: string
}

export interface CategoryModel{
  id: number
  creationDate: Date
  createdBy: number
  updateDate: Date
  updatedBy: string
  activationDate: Date
  activatedBy: number
  state: number
  active: boolean
  code: string
  description: string
  parentId: number
  rates: RateModel []
}

export interface RateModel{
  id: number
  creationDate: Date
  createdBy: number
  updateDate: Date
  updatedBy: string
  activationDate: Date
  activatedBy: number
  state: number
  active: boolean
  code: string
  description: string
  parentId: number
  serviceRateCategoryCode: string
  serviceRateCategoryId: number
  amount: number
}



export interface MoztizRequestDTO{
  numberPlate:string;
  chassi:string;
}

export enum  RateCodeEnum{
  DISPLACEMENT = "000700010001",

}


