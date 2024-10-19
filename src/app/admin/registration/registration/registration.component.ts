import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { PaymentService } from '../../payment/payment.service';
import { RegistrationLicensePlateModel, ServiceRateEnum } from '../registration.model';
import { PaymentModel } from '../../payment/payment.model';
import { ServiceRateModel } from '../../rates/rate.model';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {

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
  ) { }

  ngOnInit(): void {

  }

  rateResult($event: ServiceRateModel){
    this.selectedServiceRate = $event
    if(this.selectedServiceRate.code == ServiceRateEnum.LICENSEPLATE){
        this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      this.showPayment=false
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

  onPayment(){
  }

}
