import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { PaymentModel, ServiceRateModel } from '../../payment/payment.model';
import { PaymentService } from '../../payment/payment.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {

  delegation = "SOFALA";
  selectedRate: any = null;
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
    //console.log( this.selectedRate,"here");
    if(this.selectedRate[0]?.rateType == "form1"){
      this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      this.showPayment=false
      console.log(this.showRegistrationMatricula);

    }
    if(this.selectedRate[0]?.rateType == "form2"){
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=true
      this.showPayment=false

    }
  }

  paymentResult($event: PaymentModel){
    this.payment = $event
    console.log( this.payment,"here");

  }

  matriculaResult($event: PaymentModel){
    this.matricula = $event
    console.log( this.matricula,"here");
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
