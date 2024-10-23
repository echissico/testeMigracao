import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { PaymentService } from '../../payment/payment.service';
import { RegistrationLicensePlateModel, ServiceRateEnum } from '../registration-matricula/model-and-service/registrationLicensePlate.model';
import { PaymentModel } from '../../payment/payment.model';
import { ServiceRateModel } from '../../rates/rate.model';
import { RateService } from '../../rates/rates.service';
import { RegistrationLicensePlateService } from '../registration-matricula/model-and-service/registrationLicensePlate.services';
import { RegistrationOwnerService } from '../registration-owner/registration-owner-model-service/registration-owner.service';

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
    private licensePlateService: RegistrationLicensePlateService,
    private registrationOwnerService: RegistrationOwnerService,
  ) { }

  ngOnInit(): void {
    this.rateService.removeRate()
    this.licensePlateService.removeRegistrationPlate()
    this.registrationOwnerService.removeRegistrationOwner()
  }

  rateResult($event: ServiceRateModel){
    this.selectedServiceRate = $event
    this.checkTemplateForm()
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

  backToRate(){
    this.showRate = true
    this.showPayment = false
    this.showRegistrationMatricula = false
    this.showRegistrationOwner = false
  }

  previous(){
    this.checkTemplateForm()
  }

  checkTemplateForm(){
    if(this.selectedServiceRate.code == ServiceRateEnum.LICENSEPLATE){
      this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.code == ServiceRateEnum.BOOKLET){
      console.log(this.selectedServiceRate, "kkkk");
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=true
      this.showPayment=false
      this.showRate=false
    }
  }



}
