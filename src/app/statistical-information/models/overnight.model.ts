export interface OvernightModel{
    nonResidentsOvernightStats: number,
    residentsOvernightStats: number,
    month: string,
    countryOfOriginId: number,
    countryOfOrigin: CountriesModel,
    enterpriseId: number,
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

export interface RegisterOvernightModel{
    nonResidentsOvernightStats: number,
    residentsOvernightStats: number,
    month: string,
    countryOfOriginId: number,
    enterpriseId: number,
    enterpriseGroup: string
}