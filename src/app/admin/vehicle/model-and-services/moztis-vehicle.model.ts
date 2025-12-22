export interface VehicleSearchTypeModel {
  code: string;
  label: string;
}

export const DrivingLicenseDocTypeList: VehicleSearchTypeModel[] = [
  { code: '01', label: 'Matricula' },
  { code: '02', label: 'Chassi' },
  { code: '03', label: 'Motor' },
];

export class MoztisVehicleDTO {
  registrationDate: Date;
  makeYear: Number;
  registrationNumber: string;
  makeType: string;
  modelType: string;
  vehicleType: string;
  engineNumber: string;
  chassisNumber: string;
  cylinder: Number;
  passengerCapacity: Number;
  loadCapacity: Number;
  fuelType: string;
  owner: MoztisOwnerDTO;
  buyer: MoztisOwnerDTO;
}

export class MoztisOwnerDTO {
  ownerFullName: string;
  ownerSurname: string;
  ownerPhoneNumber: string;
}
