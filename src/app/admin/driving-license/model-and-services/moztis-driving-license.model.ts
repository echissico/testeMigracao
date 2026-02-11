export interface DrivingLicenseDocTypeModel {
  code: string;
  label: string;
}

export const DrivingLicenseDocTypeList: DrivingLicenseDocTypeModel[] = [
  { code: '07', label: 'Carta de Condução' },
  { code: '01', label: 'Bilhete de Identidade' },
  { code: '02', label: 'Bilhete de Identidade Temporario' },
  { code: '03', label: 'Passaporte' },
  { code: '04', label: 'DIRE' },
  { code: '06', label: 'NUIT' }
];

export class MoztisDriverDTO {
  driverLicenseNumber: number;
  surname: string;
  fullName: string;
  driverCategory: string;
  birthDate: Date; // Usando string para data
  birthCountry: string;
  maritalStatus: string;
  profession: string;
  placeOfOrigin: string;
  locality: string;
  district: string;
  province: string;
  phone: string;
  streetOrBlock: string;
  houseNumber: string;
  neighborhood: string;
  city: string;
  age: number;
  gender: string;
  docType: string;
  docNumber: string;
  issuedCountry: string;
  suspension: MoztisSuspensionDTO;
  certificate: MoztisCertificateDTO[];
  driverLicenseStatus: MoztisDriverLicenseStatusDTO[];
  orderProcessStatus: MoztisOrderProcessStatusDTO[];
  requestForTheType: MoztisDLAppDTO[];
  categoryRequestPDP: MoztisCategoryRequestPDPEntity[];
}

export interface MoztisSuspensionDTO {
  driverLicenseNumber: number;
  sequence: number;
  susCaseNo: string;
  suspensionPeriod: string;
  suspensionStartDate: Date;  // Usando 'Date' para representar a data
  suspensionEndDate: Date;    // Usando 'Date' para representar a data
  suspensionReason: string;
  suspensionUpdateDay: Date;  // Usando 'Date' para representar a data
  suspensionReasonUpdate: string;
  userDetail: string;
  suspensionStatus: string;
  suspensionRestrictions: string;
  driverRestrictions: string;
}

export interface MoztisCertificateDTO {
  certificateNumber: number;             // Representa o número do certificado (Long em Java)
  certificateIssueNumber: number;        // Número de emissão do certificado (Integer em Java)
  certificateTypeCode: string;           // Código do tipo de certificado (String em Java)
  referenceCode: string;                 // Código de referência do certificado (String em Java)
  referenceValue: string;                // Valor de referência associado ao certificado (String em Java)
  referenceSequenceNumber: number;       // Número de sequência da referência (Integer em Java)
  certificateStatusCode: string;         // Código de status do certificado (String em Java)
  certificateStartDate: Date;            // Data de início de validade do certificado (Timestamp em Java)
  certificateBarcode: string;            // Código de barras do certificado (String em Java)
  certificateExpiryDate: Date;           // Data de expiração do certificado (Timestamp em Java)
  receiptNumber: number;                 // Número do recibo associado ao certificado (Long em Java)
  applicationNumber: number;
}

export interface MoztisDriverLicenseStatusDTO {
  driverLicenseNumber: number;   // Representa o número de licença do motorista (Long em Java)
  batchNumber: number;           // Número do lote (Long em Java)
  licenseStatusCode: string;     // Código de status da licença (String em Java)
  licenseExpiryDate: Date;
}

export interface MoztisOrderProcessStatusDTO {
    orderProcessNumber: number;
    driverLicenseNumber: number | null;
    orderDate: Date;
    orderStatus: string;
    orderInProcess: string;
    requestOperationStatus: string;
}

export interface MoztisDLAppDTO {
  driverLicenseNumber: number;        // Long → number
  driverLicenseClass: string;
  vehicleRestrictions: string;
  processStatus: string;
  driverlicenseType: string;
  requestDate: Date;                  // Timestamp → Date
  expirationDate: Date;
  issueDate: Date;
  schoolDate: Date;
  school: string;
}

export interface MoztisCategoryRequestPDPEntity {
  appNo: number;                  // Long → number
  categoryCode: string;
  expirationDate: Date;           // Timestamp → Date
  requestDate: Date;
  licenseStatusCode: string;
  schoolName: string;
  issueDate: Date;
}

export interface DrivingLicenseAppointmentModel {
  id: number;
  code: string;
   fullName: string;
  driverLicenseNumber: string;
  transactionReference: string;
  serviceDescription: string;
  appointmentDate: string;
   paymentStatus: string;
}
