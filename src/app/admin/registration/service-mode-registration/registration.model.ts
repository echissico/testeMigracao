
export interface BaseModel{
  [x: string]: any
  name:string
  address: string
  categoryCode: string
  licenseNumber: string
  nuit: number
}


export interface Scenario12Model extends Pick<BaseModel, 'categoryCode'>{
  numberPlate: number
  chassisNumber: string
  owner: string
  vehicleCategoryRate: boolean
  bookletIssuanceRate: boolean
}

export interface Scenario14Model extends Pick<BaseModel, 'nuit' | 'name' | 'address' | 'categoryCode'>{
  docNumber: string
  docType: 'BI' | 'PASSAPORTE'
}

export interface Scenario15Model extends Pick<BaseModel, 'nuit' | 'name' | 'address' | 'categoryCode'>{
  businessLicenseNumber: string
}


export interface RegistrationEmissionModel extends Pick<BaseModel, 'name' | 'address' | 'categoryCode' | 'licenseNumber'>{
  phone: number
  birthday: Date
  expirationDate: Date
  emissionNumber: number
}

export interface Scenario9Model extends Pick<BaseModel, 'name' | 'licenseNumber'>{
}

export interface RegistrationLicensePlateModel extends Pick<BaseModel, 'nuit' | 'name' | 'address' | 'x'>{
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

export interface CarModel extends Pick<BaseModel, 'x'>{
  numberPlate: string,
  brand: string,
  model: string,
  origin: string,
  chassisNumber:string,
  motorNumber:string,
  recordDate:string
  category: string
}

export interface DriverModel extends Pick<BaseModel, 'licenseNumber' | 'address'> {
  ownerName: string,
  ownerSurname: string,
}

export interface DrivingLicenseRecord {
  owner: DriverModel,
  car: CarModel
}

export interface DetailedDriverModel {
  owner: DriverModel,
  cars: CarModel []
}




