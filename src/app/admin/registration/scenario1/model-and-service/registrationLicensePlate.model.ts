export interface RegistrationLicensePlateModel{
  [x: string]: any
  nuit: number
  name: string
  address: string
  entityType: string
  chassi: string
  categoryCode: string
  markApproval: boolean
  modelApproval: boolean
  applicant: string
  amount: number
  salaryQuantity: number
  wageMinimum: number
}

export enum  ServiceRateEnum{
  LICENSEPLATE_SCENARIO = "1",
  BOOKLET_SCENARIO = "2",
  EMISSION_SCENARIO = "6",
  SCENARIO_3 = "3",
  SCENARIO_4 = "4",
  SCENARIO_5 = "5",
  SCENARIO_7 = "7",
  SCENARIO_8 = "8",
  SCENARIO_9 = "9",
  SCENARIO_10 = "10",
  SCENARIO_11 = "11",
  SCENARIO_12 = "12",
  SCENARIO_15 = "15",

}
