
export interface CarModel {
  numberPlate: String,
  brand: String,
  model: String,
  origin: String,
  chassisNumber:String,
  motorNumber:String,
  recordDate:String
  owner:string
}

export interface DriverModel {
  ownerName: String,
  ownerSurname: String,
  licenseNumber: String,
}

export interface DrivingLicenseRecord {
  owner: DriverModel,
  car: CarModel
}

export interface DetailedDriverModel {
  owner: DriverModel,
  cars: CarModel []
}
