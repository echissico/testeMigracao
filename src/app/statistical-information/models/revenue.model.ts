import { BaseModel } from "src/app/core/base.model"

export interface ReveneuModel{
    acommodationRevenue: number,
    banks: string,
    cateringRevenue: number,
    conferenceRoomsRevenue: number,
    month: string,
    otherRevenues: number,
    paymentsAbroad: number,
    payments?: payments,
    sportHuntingRevenue: number,
    foreignBank: string,
    revenueType: string,
    country_id: CountriesModel
    enterpriseId: number,
    enterpriseGroup: string,
    enterprise: EnterpriseModel
}

export interface Reveneu1Model{
    revenueId: number,
    countryId: string,
    country: number,
    bankId: number,
    bank: string,
    month: number,
    value: number,
    
}

export interface ReveneuPaymentModel{
    acommodationRevenue: number,
    banks: string,
    cateringRevenue: number,
    conferenceRoomsRevenue: number,
    month: string,
    otherRevenues: number,
    paymentsAbroad: number,
    payments?: payments,
    sportHuntingRevenue: number,
    foreignBank: string,
    revenueType: string,
    country_id: CountriesModel
    enterpriseId: number,
    enterpriseGroup: string,
    enterprise: EnterpriseModel
}

export interface EnterpriseModel{
    id: number,
    nuit: number,
    commercialName: string,
    explorationArea: string,
    phoneNumber: number
}

export interface CountriesModel{
    id: number,
    code: number,
    name: string
}

export interface RegisterReveneuNationalModel{
    value: number,
    banks: string,
    month: string,
    foreign_bank: string,
    revenue_type: string,
    country_id: CountriesModel
    enterpriseId: number,
}

export interface RegisterReveneuForeignModel{
    foreignervalue: number,
    banks: string,
    month: string,
    foreign_bank: string,
    revenue_type: string,
    country_id: CountriesModel
    enterpriseId: number,
}

export interface payments extends BaseModel{
    id: number,
    nuit: number,
    commercialName: string,
    explorationArea: string,
    bank: EnterpriseBankModel
}

export interface EnterpriseBankModel extends BaseModel {
    enterpriseId?: EnterpriseModel;
    countryId: number;
    countryName?: string;
    bankId: number;
    bankName?: string;
    foreignBank: string;
    // accountNumber: string;
  }