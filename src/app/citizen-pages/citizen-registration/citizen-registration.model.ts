export interface RegistrationLicensePlateModel{
  nuit: number
  name: string
  address: string
  entityType: string
  chassi: string
  categoryCode: string
  markApproval: boolean
  modelApproval: boolean
  applicant: string
}

export enum  ServiceRateEnum{
  SCENARIO_1 = "1",
  SCENARIO_2 = "2",
  SCENARIO_3 = "3",
  SCENARIO_4 = "4",
  SCENARIO_5 = "5",
  SCENARIO_6 = "6",
  SCENARIO_7 = "7",
  SCENARIO_8 = "8",
  SCENARIO_9 = "9",
}
