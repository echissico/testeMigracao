import { Timestamp } from "rxjs/internal/operators/timestamp"

export interface CitizenServiceRateModel{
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
  categories: CitizenCategoryModel[]
  scenario: string
}

export interface CitizenCategoryModel{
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
  rates: CitizenRateModel []
}

export interface CitizenRateModel{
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

