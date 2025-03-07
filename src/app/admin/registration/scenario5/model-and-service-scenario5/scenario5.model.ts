export interface Scenario5Model{
  nuit: number
  name: string
  address: string
  categoryCode: string

  alvaraIssuanceRate: boolean
  installationInspectionRate: boolean
  equippingRate: boolean

  transferPropertyByLicenseEndorsement: boolean
  changeDesignationbyLicenseEndorsement: boolean
  changeHeadquartersLicenseEndorsement: boolean
  changeVehicleClassLicenseEndorsement: boolean

  proofCertificateLicenseIssuance: boolean

  itinerantDrivingLessonsAuthorizationRate: boolean
  permanentActivityClosedAuthorizationRate: boolean
  temporaryClosedAuthorizationRate: boolean
}


