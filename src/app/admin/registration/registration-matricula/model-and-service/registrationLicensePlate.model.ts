export interface RegistrationLicensePlateModel{
  nuit: number
  name: string
  address: string
  entityType: string
  chassi: string
  categoryCode: string
}

export enum  ServiceRateEnum{
  LICENSEPLATE = "0001",
  BOOKLET = "0002",

}
