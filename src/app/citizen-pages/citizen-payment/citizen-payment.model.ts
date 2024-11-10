import { CitizenRateModel } from "../citizen-rates/citizen-rate.model"

export interface CitizenPaymentModel {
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
	paymentUrl: string
	paymentMethod: string
	applicationId: string
  }

  export interface CitizenPaymentRequestModel{
    status: string
    customerMSISDN: string
    businessData: string
    businessDataTemplete: string
    email: string
    payerIdentificationType: string
    payerIdentificationNumber: string
    paymentMethod: string
    rates: CitizenRateModel[]
    unitCode: string
  }
  
