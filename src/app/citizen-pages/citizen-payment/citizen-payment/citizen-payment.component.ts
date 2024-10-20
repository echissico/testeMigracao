import { CategoryModel, RateModel } from '../../citizen-rates/citizen-rate.model';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/security/auth.service';
import { NuitService } from 'src/app/admin/commom/nuit.service';
import { PaymentModel } from '../citizen-payment.model';
import { CitizenPaymentService } from '../citizen-payment.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { StringUtils } from 'turbocommons-ts';
import { ServiceRateModel } from '../../citizen-rates/citizen-rate.model';
import { RegistrationLicensePlateModel } from '../../citizen-registration/citizen-registration.model';

@Component({
  selector: 'app-citizen-payment',
  templateUrl: './citizen-payment.component.html',
  styleUrls: ['./citizen-payment.component.css']
})
export class CitizenPaymentComponent implements OnInit {

  @Input() sonServicesRate: ServiceRateModel;
  @Input() sonLicensePlate: RegistrationLicensePlateModel;
  @Output() paymentResult: EventEmitter<PaymentModel> = new EventEmitter<PaymentModel>();

  CategoryModel: CategoryModel
  rates: RateModel [] = []

  public form: FormGroup;

  public payments: PaymentModel[];
  public payment = {} as PaymentModel;

  formRequest: boolean = true;
  formInvoice: boolean = false;
  formPayment: boolean = false;
  formSuccess: boolean = false;
  formErro: boolean = false;
  inputMpesa: boolean = false;
  inputMkesh: boolean = false;
  inputEmola: boolean = false;
  inputCard: boolean = false;
  btnGenerateReference: boolean = false;
  btnPay: boolean = true;
  btnInvoice: boolean = true;
  btnDownload: boolean = false;
  btnDownl: boolean = false;
  btnReceipt: boolean = false;
  btnClose: boolean = false;
  reprintStatus: boolean = false
  showInputCard: boolean = false;

  fileToUpload: File | null = null;
  fieldMessage: String = 'Escolher ficheiro';

  transactionReference: string;
  holderNuit: string;
  holderName: string;
  processNumber: string;
  amount: number;
  currency: string;
  revenueTypeCode: string;
  revenueTypeDescription: string;
  paymentDescription: string;
  requestId: number;
  licenseNumber: string;
  total: number = 0;

  constructor(
    private paymentService: CitizenPaymentService,
  ) { }

  ngOnInit(): void {

    if(this.sonServicesRate && this.sonLicensePlate?.categoryCode){
      this.filterRate(this.sonServicesRate, this.sonLicensePlate?.categoryCode)
    }

    this.form = new FormGroup({
      'nuit': new FormControl(null, Validators.required),
      'revenueTypeCode': new FormControl(null, Validators.required),
      'unitCode': new FormControl(null, [Validators.required, Validators.email]),
      'unitDescription': new FormControl(null, Validators.required),
      'customerMSISDN': new FormControl(null, [Validators.required, Validators.minLength(9)]),
      'email': new FormControl(null,   [Validators.required, Validators.email,Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')])
    });

  }

  filterRate(serviceRate: ServiceRateModel, categoryCode: string){
    serviceRate.categories.forEach(element => {
      element.code==categoryCode?this.rates=element.rates:null;
    })

    this.totalRate(this.rates)
    console.log(this.rates);

  }

  totalRate(rates: RateModel[]){
    rates.forEach(e => {
      if(e?.amount){
        this.total =  this.total + e.amount
      }
    });
  }

  public generateReference(serviceCode: string) {
    // this.spinner.show();
    this.paymentService.getReference(serviceCode).subscribe(
      (response) => {
        this.payment = response;
        console.log(response);
        this.formRequest = true;
        this.formInvoice = true;
        this.btnGenerateReference = false;
        this.btnPay = false;
        this.btnInvoice = false;
        this.btnClose = true;
      })
  }

  public paymentByMpesa() {
    // this.spinner.show();
    this.paymentService.paymentByMpesa(this.payment).subscribe(
      (response) => {
        this.payment = response;
        console.log("ENTROU")

        if (response.responseCode != "INS-0" || "41"  || "06") {
          this.formSuccess = false;
          this.formErro = true;
          this.formRequest = true;
          this.formInvoice = true;
          this.formPayment = true;
          this.btnDownload = false;
          this.btnReceipt = false;
          this.btnClose = false;
        }

        if (response.responseCode == 'INS-0') {

          console.log("entrou no sitio certo" + response.responseCode);
          this.formRequest = true;
          this.formInvoice = true;
          this.formPayment = false;
          this.formSuccess = true;
          this.formErro = false;
          this.btnGenerateReference = true
          this.btnInvoice = true
          this.btnPay = true
          this.btnDownload = false;
          this.btnReceipt = true;
          this.btnClose = true;
          this.showInputCard = false
          // this.spinner.hide();
        }

        console.log("gravado com sucesso")
        // this.spinner.hide();
      },
      (error) => {
        console.log("entrou no sitio errado xs");
        this.formSuccess = false;
        this.formErro = false;
        this.btnClose = true;
        // this.spinner.hide();
      }
    );

  }

  public paymentByCard(){
  }

  public checkPaymentStatus(referenceIdentifier: string){
  }

  public showFormPayment() {
    this.formRequest = true;
    this.formInvoice = true;
    this.formPayment = true;
    this.btnInvoice = true;
    this.btnPay = true;
  }

  public showFormPaymentInvoice() {
    this.formRequest = false;
    this.formInvoice = true;
    this.formPayment = false;
    this.btnInvoice = false;
    this.btnPay = false;
    this.formErro = false;
    this.formSuccess = false;
    this.btnDownload = true;
  }

  public showFormInvoice() {
    this.formRequest = false;
    this.formInvoice = true;
    this.formPayment = false;
    this.btnInvoice = false;
    this.btnPay = false;
    this.formErro = false;
    this.formSuccess = false;
    this.btnDownload = false;
  }


  public showFormRequest() {
    this.formRequest = true;
    this.formInvoice = false;
    this.formPayment = false;
    this.btnInvoice = false;
    this.btnPay = false;
    this.formErro = false;
    this.formSuccess = false;
  }

  public showInputMpesa() {
    this.inputMpesa = true;
    this.inputMkesh = false;
    this.inputEmola = false;
    this.inputCard = false;
  }

  public showInputMkesh() {
    this.inputMpesa = false;
    this.inputMkesh = true;
    this.inputEmola = false;
    this.inputCard = false;
  }

  public showInputEmola() {
    this.inputMpesa = false;
    this.inputMkesh = false;
    this.inputEmola = true;
    this.inputCard = false;
  }

  public showInputCardMethod() {
    this.inputMpesa = false;
    this.inputMkesh = false;
    this.inputEmola = false;
    this.inputCard = true;
  }


  public reportInv() {
    // this.paymentService.reportInvoice(this.payment.transactionReference, this.processNumber).subscribe(
    //   file => {
    //     const report: Blob = new Blob([file], { type: 'application/pdf' });
    //     const url = window.URL.createObjectURL(report);
    //     window.open(url);

    //     this.toastrService.success("Aviso de Pagamento Gerado com Sucesso");
    //     console.log(report)
    //   });
  }

  public reportRecipt() {
    // this.paymentService.reportRecipt(this.payment.transactionReference, this.processNumber).subscribe(
    //   file => {
    //     const report: Blob = new Blob([file], { type: 'application/pdf' });
    //     const url = window.URL.createObjectURL(report);
    //     window.open(url);

    //   });
  }


}
