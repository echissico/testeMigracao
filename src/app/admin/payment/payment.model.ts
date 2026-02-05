import { RateModel } from "../rates/rate.model"

export interface PaymentModel {
  status: string
	invoiceNumber: string
	receiptNumber: string
	transactionReference: string
	entityCode: string
	amount: number
	currency: string
	customerMSISDN: string
	transactionPaymentReference: string
	paymentDate: Date
	paymentState: string
	paymentStateDescription: string
	financialEntity: string
	paymentPlatform: string
	responseCode: string
	responseDescription: string
	orderTime: Date
	responseTime: Date
	revenueTypeConfigCode: string
	unitCode: string
	unitDescription: string
	nuit: string
	referenceExpirationDate: Date
	issueInvoiceDate: Date
	issueReceptDate: Date
	payerIdentificationType: string
	payerIdentificationNumber: string
	referenceIdentifier: string
	email: string
	url: string
	paymentMethod: string
	applicationId: string
}

  export interface PaymentRequestModel{
    id: number
    status: string
    customerMSISDN: string
    businessData: string
    businessDataTemplete: string
    email: string
    payerIdentificationType: string
    payerIdentificationNumber: string
    paymentMethod: string
    rates: RateModel[]
    unitCode: string
    appointmentId?: number
    transactionReference?: string
  }

export interface PaymentReportModel{
  status: string
  amount: number
  entityCode: number
  paymentDate: Date
  customerMSISDN: string
  serviceCode: string
  serviceDescription: string
  transactionReference: string
  unitDescription: string
  businessData: string
  businessDataTemplete: string
  email: string
  payerIdentificationType: string
  payerIdentificationNumber: string
  paymentMethod: string
  rates: RateModel[]
  unitCode: string
}


export interface InputPaymentReportModel {
  paymentStatus: string
	startDate: Date
  endDate: Date
  organizationCode: string
  serviceCode: string
  reportType: string
}

enum PaymentMethod {
  MPESA = 'MPESA',
  MKESH = 'MKESH',
  EMOLA = 'EMOLA',
  CARD = 'CARD'
}

export enum PayerTypeEnum {
  INDIVIDUAL = 'INDIVIDUAL',
  COMPANY = 'COMPANY'
}

export interface PayerModel {
  name: string;
  surname: string;
  payerType: PayerTypeEnum;
  documentType: string;
  documentNumber: string;
  phoneNumber: string;
  email: string;
}