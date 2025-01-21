
export interface CarModel {
  [x: string]: any
  numberPlate: string,
  brand: string,
  model: string,
  origin: string,
  chassisNumber:string,
  motorNumber:string,
  recordDate:string
  category: string
}

export interface DriverModel {
  ownerName: string,
  ownerSurname: string,
  licenseNumber: string,
  address: string
}

export interface DrivingLicenseRecord {
  owner: DriverModel,
  car: CarModel
}

export interface DetailedDriverModel {
  owner: DriverModel,
  cars: CarModel []
}
