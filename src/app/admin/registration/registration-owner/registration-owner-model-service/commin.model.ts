
export interface CarModel {
  numberPlate: string,
  chassisNumber: string,
  owner: string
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
