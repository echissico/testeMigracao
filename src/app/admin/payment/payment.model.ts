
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
	issueInvoiceDate: Date
	issueReceptDate: Date
	payerIdentificationType: string
	payerIdentificationNumber: string
	referenceIdentifier: string
	email: string
	paymentUrl: string
	paymentMethod: string
	applicationId: string
  startDate:Date
  endDate:Date
  reportType:string
  }

  // export class ServiceRateModel{
  //   description: string;
  //   code: string;
  //   rate: RateModel [];
  // }

  // export interface RateModel{
  //   descriptionRate: string
  //   amount: number

  // }
