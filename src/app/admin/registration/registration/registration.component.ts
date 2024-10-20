import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { PaymentService } from '../../payment/payment.service';
import { RegistrationLicensePlateModel, ServiceRateEnum } from '../registration-matricula/model-and-service/registrationLicensePlate.model';
import { PaymentModel } from '../../payment/payment.model';
import { ServiceRateModel } from '../../rates/rate.model';
import { RateService } from '../../rates/rates.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {

  showRate: boolean = true
  selectedServiceRate: ServiceRateModel;
  form: FormGroup;
  showRegistrationMatricula: boolean = false
  showRegistrationOwner:  boolean = false
  payment: PaymentModel;
  licensePlate: RegistrationLicensePlateModel;
  showPayment: boolean;
  servicesRate: ServiceRateModel

  constructor(
    private paymentService: PaymentService,
    private rateService: RateService,
  ) { }

  ngOnInit(): void {

    this.rateService.removeRate()

  }

  rateResult($event: ServiceRateModel){
    this.selectedServiceRate = $event
    if(this.selectedServiceRate.code == ServiceRateEnum.LICENSEPLATE){
        this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
  }

  paymentResult($event: PaymentModel){
    this.payment = $event
  }

  licensePlateResult($event: any){
    this.licensePlate = $event
    this.showPayment = true
    this.showRegistrationMatricula = false
    this.showRegistrationOwner = false
  }

  backToRate($event: boolean){
    console.log($event);
    this.showRate = true
    this.showPayment = false
    this.showRegistrationMatricula = false
    this.showRegistrationOwner = false
  }

  onPayment(){
  }

}
