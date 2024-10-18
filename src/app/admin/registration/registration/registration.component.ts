import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { PaymentModel, RateModel, ServiceRateModel } from '../../payment/payment.model';
import { PaymentService } from '../../payment/payment.service';
import { ServiceRateEnum } from '../registration.model';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {

  selectedRate: any ;
  form: FormGroup;

  showRegistrationMatricula: boolean = false
  showRegistrationOwner:  boolean = false
  payment: PaymentModel;
  matricula: PaymentModel;
  showPayment: boolean;
  servicesRate: ServiceRateModel

  constructor(
    private paymentService: PaymentService,
  ) { }

  ngOnInit(): void {

  }

  rateResult($event: any){
    this.selectedRate = $event
    // if(this.selectedRate.code == ServiceRateEnum.MATRICULA){
      if(this.selectedRate.rateType == "form1"){
        this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      this.showPayment=false
    }
  }

  paymentResult($event: PaymentModel){
    this.payment = $event
  }

  matriculaResult($event: PaymentModel){
    this.matricula = $event
    this.showPayment = true
    this.showRegistrationMatricula = false
    this.showRegistrationOwner = false
    this.getServiceRate()

  }

  getServiceRate(){
    this.paymentService.getService().subscribe(
      (response)=>{
        this.servicesRate = response[0]
        console.log( this.servicesRate, "o");

      }
    )
  }

  onPayment(){

  }

}
