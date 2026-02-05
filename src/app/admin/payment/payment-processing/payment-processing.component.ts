import { PaymentMethodEnum } from './../../registration/service-mode-registration/registration.enum';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Location } from '@angular/common';
import { RateModel, ServiceRateModel } from '../../rates/rate.model';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/security/auth.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { PaymentService } from '../payment.service';
import { PayerModel, PaymentModel, PaymentRequestModel } from '../payment.model';
import { RateService } from '../../rates/rates.service';
import { SaonAppointmentResponseModel } from 'src/app/appointments/appointment.model';

@Component({
  selector: 'app-payment-processing',
  templateUrl: './payment-processing.component.html',
  styleUrls: ['./payment-processing.component.css']
})
export class PaymentProcessingComponent implements OnInit {

  @Input()  rates: RateModel[] =[];
  @Input()  organicCode: string;
  @Input()  appointment = {} as SaonAppointmentResponseModel;
  @Input()  payer = {} as PayerModel;

  @Output() paymentResult = new EventEmitter<PaymentModel>();

  paymentResponse= {} as PaymentModel;
  total: number = 0;
  public form: FormGroup;
  serviceRateDescription: string;
  PaymentMethodEnum = PaymentMethodEnum;
  inputMobileWallet: string;
  paymentMethod: any;
  placeholderMsisdn: string;
  showReference: boolean = false;
  formPayment: boolean = false;
  formSuccess: boolean = false;
  formErro: boolean = false;
  formPendingMkesh: boolean = false;

  constructor(
    private paymentService: PaymentService,
    private authservice: AuthService,
    private utils: UtilsService,
    private serviceRate: RateService,
    private location: Location
  ) { }


  ngAfterViewInit() {
    // resolve o erro do ExpressionChangedAfterItHasBeenCheckedError
    setTimeout(() => this.getServiceRateDescription());
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      'customerMSISDN': new FormControl(null, [Validators.required, Validators.pattern(/^(82|83|84|85|86|87)[0-9]{7}$/), Validators.minLength(9)]),
      'email': new FormControl(null,   [Validators.required, Validators.email,Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')])
    });
    this.totalRate(this.rates);
  }

  totalRate(rates: RateModel[]){
    rates.forEach(e => {
      if(e?.amount){
        this.total =  this.total + e.amount
      }
    });
  }

  getServiceRateDescription(){
    this.serviceRate.getRateServicesBycode(this.rates[0]?.code.slice(0,4)).subscribe(
      response => {
        this.serviceRateDescription = response.description;
      }
    );
    return this.serviceRateDescription
  }

  generateReference(){

    const appointmentId = this.appointment?.localAppointmentId ? this.appointment.localAppointmentId : null;

    this.paymentService.requestReference({
      unitCode: this.organicCode,
      payerIdentificationType: this.payer.documentType,
      payerIdentificationNumber: this.payer.documentNumber,
      paymentMethod: PaymentMethodEnum.CARD,
      rates: this.rates,
      id: null,
      status: '',
      customerMSISDN: '',
      businessData: '',
      businessDataTemplete: '',
      email: '',
      appointmentId: appointmentId
    }).subscribe(
      (response) => {
        this.paymentResponse = response;
        if( this.paymentResponse != null){
          this.showReference = true
        }
      },
      (error) => {
        console.log("entrou no sitio errado xs");
        this.utils.showError("Transacção não ocorreu com sucesso")
        this.showReference = false
      }
    );
  }


  showFormPayment(){
    this.formPayment = true
  }


  pay(){

    const appointmentId = this.appointment?.localAppointmentId ? this.appointment.localAppointmentId : null;
    let transactionReference = "";

    if(this.appointment?.transactionReference){
      transactionReference = this.appointment?.transactionReference;
    }

    this.paymentService.paymentByMobileWallet(
      {
        unitCode: this.organicCode,
        payerIdentificationType: this.payer.documentType,
        payerIdentificationNumber: this.payer.documentNumber,
        paymentMethod: this.inputMobileWallet,
        rates: this.rates,
        id: null,
        status: null,
        customerMSISDN: "258"+this.form.get('customerMSISDN')?.value,
        businessData: null,
        businessDataTemplete: null,
        email: this.form.get('email')?.value,
        appointmentId: appointmentId,
        transactionReference: transactionReference
      }
    ).subscribe(
      (response) => {
        this.paymentResponse = response;
        if( this.paymentResponse?.status == "PROCESSED"){
          this.utils.giveFeedack("Pagamento efectuado com sucesso!")
          this.formSuccess = true;
          this.formErro = false;
        }

      },
      (error) => {
        this.utils.showError("Transacção não ocorreu com sucesso.")
        this.utils.showError(error?.error?.rawMessage+"")
        this.paymentResponse = {}  as PaymentModel
      }
    );
  }

  checkPaymentStatus(){
    this.paymentService.checkPaymentStatus(this.paymentResponse?.referenceIdentifier).subscribe(
      (response) => {
        this.paymentResponse = response;
        if( this.paymentResponse?.status == "PROCESSED"){
          this.utils.giveFeedack("Pagamento efectuado com sucesso!")
        }

      },
      (error) => {
        this.utils.showError("Transacção não ocorreu com sucesso.")
        this.utils.showError(error?.error?.rawMessage+"")
        this.formSuccess = false;
        this.formErro = false;
        this.paymentResponse = {}  as PaymentModel
      }
    );
  }

  showInputPaymentMethod(event: any){
    if(!event || event == 'CLOSE'){
      this.inputMobileWallet = null;
      this.formPayment = null;
      return
    }
    this.inputMobileWallet = event;
    switch (event) {
      case PaymentMethodEnum.MKESH: this.placeholderMsisdn = "82/83*******"; break;
      case PaymentMethodEnum.MPESA:this.placeholderMsisdn = "84/85*******"; break;
      case PaymentMethodEnum.EMOLA: this.placeholderMsisdn = "86/87*******"; break;
      default:this.placeholderMsisdn = "8********";
        break;
    }
  }

  previuos() {
    this.location.back();
  }



  // **************** reports  *********************
  reportInv(){
    let invoiceRequest = {
      "username":"",
      "numberPlate":'',
      "currency":"MZN",
      "entityCode":"12315",
      "organicDescription":this.paymentResponse.unitDescription,
      "applicant":this.authservice.getPrincipal().fullName,
      "nuit": this.authservice.getPrincipal().nuit,
      "chassi": '',
      "paymentPlatform":  this.paymentResponse.paymentMethod,
      "transactionReference":this.paymentResponse.transactionReference,
      "serviceDescription":this.serviceRateDescription,
      "paymentDate":this.paymentResponse.paymentDate,
      "total":this.paymentResponse.amount,
      "amount":this.paymentResponse.amount,
      "rates": this.rates
    }

    this.paymentService.reportInvoice(invoiceRequest).subscribe(
      file => {
        const report: Blob = new Blob([file], { type: 'application/pdf'});
        const url = window.URL.createObjectURL(report);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'avisodePagamento.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    );
  }


  reportRecipt() {

    let paymentReportRequest = {
      "username":"",
      "numberPlate":'',
      "currency":"MZN",
      "entityCode":"12315",
      "organicDescription":this.paymentResponse.unitDescription,
      "applicant":this.authservice.getPrincipal().fullName,
      "nuit": this.authservice.getPrincipal().nuit,
      "chassi": '',
      "paymentPlatform":  this.paymentResponse.paymentMethod,
      "transactionReference":this.paymentResponse.transactionReference,
      "serviceDescription":this.serviceRateDescription,
      "paymentDate":this.paymentResponse.paymentDate,
      "total":this.paymentResponse.amount,
      "amount":this.paymentResponse.amount,
      "rates": this.rates
    }

    this.paymentService.reportRecipt(paymentReportRequest).subscribe(
      file => {
        const report: Blob = new Blob([file], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(report);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'recibo.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    );

  }

}
