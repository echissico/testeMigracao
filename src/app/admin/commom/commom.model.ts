export interface NuitDetails {
  taxpayer: PersonDetails,
  address: AddressDetails
}

export interface AddressDetails {
  adminPost: string,
  altEmail: string,
  cell: string,
  country: string,
  district: string,
  email: string,
  fax: string,
  flat: string,
  floor: string,
  houseNum: string,
  locality: string,
  mobile: string,
  municipality: string,
  neighbourhood: string,
  number: string,
  poBox: string,
  postalCode: string,
  province: string,
  quarter: string,
  residenceType: string,
  street: string,
  telephone: string,
  township: string,
  village: string
}

export interface PersonDetails {
  nuit: string,
  taxpayerNames: string,
  comercialName: string,
  firstName: string,
  surname: string,
  idType: string,
  idIssuePlace: string,
  idIssueDate: Date,
  idValidity: Date,
  idNumber: string,
  fathersName: string,
  mothersName: string,
  gender: string,
  maritalStatus: string,
  brBulletin: BrDetails
  birthPlace: string,
  nationality: string,
  birthDate: Date,
  fiscalAreaOffice: string,
  fiscalAreaOfficeDesc: string,
  commercialName: string
}
export interface BrDetails {
  brNumber: string,
  incorporationDate: Date,
  publicationDate: Date
}
