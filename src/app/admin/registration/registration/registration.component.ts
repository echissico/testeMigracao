import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { PaymentService } from '../../payment/payment.service';
import { RegistrationLicensePlateModel, ServiceRateEnum } from '../registration-matricula/model-and-service/registrationLicensePlate.model';
import { PaymentModel } from '../../payment/payment.model';
import { ServiceRateModel } from '../../rates/rate.model';
import { RateService } from '../../rates/rates.service';
import { RegistrationLicensePlateService } from '../registration-matricula/model-and-service/registrationLicensePlate.services';
import { RegistrationOwnerService } from '../registration-owner/registration-owner-model-service/registration-owner.service';
import { RegistrationEmissionService } from '../registration-emission/model-and-service-registration-emission/registrationEmission.service';
import { RegistrationEmissionModel } from '../registration-emission/model-and-service-registration-emission/registrationEmission.model';
import { Scenario4Service } from '../scenario4/model-and-service-scenario4/scenario4.services';
import { Scenario3Service } from '../scenario3/model-and-service-scenario3/scenario3.services';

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
  showRegistrationEmission:  boolean = false
  showScenario4:  boolean = false
  payment: PaymentModel;
  licensePlate: RegistrationLicensePlateModel;
  driver: RegistrationEmissionModel;
  showPayment: boolean;
  servicesRate: ServiceRateModel
  showScenario3: boolean = false;

  constructor(
    private paymentService: PaymentService,
    private rateService: RateService,
    private licensePlateService: RegistrationLicensePlateService,
    private registrationOwnerService: RegistrationOwnerService,
    private registrationEmissionService: RegistrationEmissionService,
    private scenario4Service: Scenario4Service,
    private scenario3Service: Scenario3Service,
  ) { }

  ngOnInit(): void {
    this.rateService.removeRate()
    this.licensePlateService.removeRegistrationPlate()
    this.registrationOwnerService.removeRegistrationOwner()
    this.registrationEmissionService.removeDriverData()
    this.scenario4Service.removeScenario4()
    this.scenario3Service.removeScenario3()
  }

  rateResult($event: ServiceRateModel){
    this.selectedServiceRate = $event
    this.checkTemplateForm()
  }

  paymentResult($event: PaymentModel){
    this.payment = $event
  }

  onGoToPayment($event: any){
    this.licensePlate = $event
    this.showPayment = true
    this.showScenario3=false
    this.showScenario4 = false
    this.showRegistrationEmission = false
    this.showRegistrationMatricula = false
    this.showRegistrationOwner = false
  }



  backToRate(){
    this.showRate = true
    this.showPayment = false
    this.showRegistrationMatricula = false
    this.showRegistrationEmission = false
    this.showRegistrationOwner = false
    this.showScenario4 = false
    this.showScenario3=false
  }

  previous(){
    this.checkTemplateForm()
  }

  checkTemplateForm(){

    if(this.selectedServiceRate.scenario == ServiceRateEnum.LICENSEPLATE_SCENARIO){
      this.showScenario3=false
      this.showScenario4=false
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.BOOKLET_SCENARIO){
      this.showScenario3=false
      this.showScenario4=false
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=true
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.EMISSION_SCENARIO){
      this.showScenario3=false
      this.showScenario4=false
      this.showRegistrationEmission=true
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_3){
      this.showScenario3=true
      this.showScenario4=false
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_4){
      this.showScenario3=false
      this.showScenario4=true
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
  }



}
