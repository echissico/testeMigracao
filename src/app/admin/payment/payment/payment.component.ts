import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/security/auth.service';
import { NuitService } from '../../commom/nuit.service';
import { PaymentModel, ServiceRateModel } from '../payment.model';
import { PaymentService } from '../payment.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { StringUtils } from 'turbocommons-ts';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {


  @Input() sonServicesRate: ServiceRateModel;
  @Output() paymentResult: EventEmitter<PaymentModel> = new EventEmitter<PaymentModel>();


  public form: FormGroup;

  public payments: PaymentModel[];
  public payment = {} as PaymentModel;

  formRequest: boolean = true;
  formInvoice: boolean = false;
  formPayment: boolean = false;

  inputMpesa: boolean = false;
  inputMkesh: boolean = false;
  inputEmola: boolean = false;
  inputCard: boolean = false;

  fileToUpload: File | null = null;
  fieldMessage: String = 'Escolher ficheiro';

  formSuccess: boolean = false;
  formErro: boolean = false;

  btnGenerateReference: boolean = false;
  btnPay: boolean = true;
  btnInvoice: boolean = true;

  btnDownload: boolean = false;
  btnDownl: boolean = false;
  btnReceipt: boolean = false;

  btnClose: boolean = false;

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

  reprintStatus: boolean = false
  licenseNumber: string;
  showInputCard: boolean = false;
  res: ServiceRateModel;

  constructor(
    private paymentService: PaymentService,
  ) { }

  ngOnInit(): void {
    this.res = this.sonServicesRate
  }





  public generateReference(processNumber: string) {

  }

  public paymentByMpesa() {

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
