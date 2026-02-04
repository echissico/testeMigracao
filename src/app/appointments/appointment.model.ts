export interface SaonServiceModel {
  id: number | null;
  status: string | null;
  institutionId: number | null;
  serviceId: number | null;
  delegationId: number | null;
  code: string | null;
  sespeCode: string | null;
  name: string | null;
  price: number | null;
  delegationName: string | null;
  maxBookings: number | null;
  durationMinutes: number | null;
  institutionName: string | null;
  referenceValidityDays: number | null;
}

export interface DelegationModel {
  id: number | null;
  name: string | null;
  status: string | null;
  code: string | null;
  description: string | null;
  delegationTypeId: number | null;
  institutionId: number | null;
  districtId: number | null;
}

export interface SaonLocationModel {
  id: number | null;
  local: string | null;
  status: string | null;
  openTime: string | null;
  closeTime: string | null;
  delegationId: number | null;
  delegationName: string | null;
  code: string | null;
}

export interface SaonAppointmentRequestModel {
  appointmentDate: string | null;
  cellPhone: string | null;
  email: string | null;
  fullName: string | null;
  serviceSettingCode: string | null;
  delegationCode: string | null;
}

export interface SaonAppointmentResponseModel {
  id: number; // long → number
  appointmentDate: string | null;
  reference: string | null;
  appointmentStatus: string | null;
  code: string | null;
  rated: boolean;
  cancelledBy: SaonUserModel | null;
  completedBy: SaonUserModel | null;
  cancelledAt: string | null;
  completedAt: string | null;
  cellPhone: string | null;
  email: string | null;
  fullName: string | null;
  serviceSetting: SaonServiceSettingModel | null;
  local: string | null;
  localCode: string | null;
  localAppointmentId?: number | null;
  transactionReference: string | null;
}

export interface SaonServiceSettingModel {
  id: number;
  status: string | null;
  institutionId: number;
  serviceId: number;
  delegationId: number;
  code: string | null;
  sespeCode: string | null;
  delegationCode: string | null;
  name: string | null;
  price: number;
  delegationName: string | null;
  maxBookings: number;
  durationMinutes: number;
  institutionName: string | null;
  referenceValidityDays: number;
}

export interface SaonUserModel {
  id: number;
  email: string | null;
  nuit: string | null;
  fullname: string | null;
  enabled: boolean;
  status: string | null;
  role: string | null;
  roleDescription: string | null;
}



export interface AppointmentListModel {
  license: string;
  service: string;
  serviceCode: string;
  amount: number;
  referenceExpirationDate: string; // ISO date
  organicDescription: string;
  organicCode: string;
  local: string;
  data: string; // ISO datetime
  status: string;
  statusPayment: string;
  transactionReference: string;
}
