import { ApplicantETMModel } from "../statistical-information/models/nuit.model"

export interface PaymentModel {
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
	applicant: ApplicantETMModel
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