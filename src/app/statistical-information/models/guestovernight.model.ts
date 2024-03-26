import { EnterpriseModel } from "./enterprise.model"

export interface GuestOvernightModel{
    residentGuests: number,
    nonResidentGuests: number,
    residentOvernights: number,
    nonResidentOvernights: number,
    month: string,
    countryOfOriginId: number,
    countryOfOrigin: CountriesModel
    enterpriseId: number,
    enterprise: EnterpriseModel
}

export interface CountriesModel{
  id: number,
  code: number,
  name: string
}

export interface RegisterGuestOvernightModel{
  month: string,
  day: string,
  residentGuests: number,
  nonResidentGuests: number,
  residentOvernights: number,
  nonResidentOvernights: number,
  enterpriseId: number,
  countryOfOriginId: number
}

  export interface GuestForeignModel{
    type_identification: string,
    idIdentification: string,
    countryId: number,
    enterpriseId: number,
    month: string,
    
  }

  export interface RegisterguestforeignModel{
    type_identification: string,
    idIdentification: string,
    meansOftransport: string,
    countryId: number,
    enterpriseId: number,
    month: string,
    day: string,

    
  }


