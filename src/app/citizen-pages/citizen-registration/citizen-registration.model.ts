export interface RegistrationLicensePlateModel{
  nuit: number
  name: string
  address: string
  entityType: string
  chassi: string
  categoryCode: string
}

export enum  ServiceRateEnum{
  LICENSEPLATE_SCENARIO = "1",
  BOOKLET_SCENARIO = "2",

}
