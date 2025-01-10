import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { PaymentService } from '../../payment/payment.service';
import { PaymentModel } from '../../payment/payment.model';
import { ServiceRateModel } from '../../rates/rate.model';
import { RateService } from '../../rates/rates.service';
import { Scenario4Service } from '../scenario4/model-and-service-scenario4/scenario4.services';
import { Scenario3Service } from '../scenario3/model-and-service-scenario3/scenario3.services';
import { Scenario5Service } from '../scenario5/model-and-service-scenario5/scenario5.services';
import { RegistrationLicensePlateModel, ServiceRateEnum } from '../scenario1/model-and-service/registrationLicensePlate.model';
import { RegistrationLicensePlateService } from '../scenario1/model-and-service/registrationLicensePlate.services';
import { RegistrationOwnerService } from '../scenario2/registration-owner-model-service/registration-owner.service';
import { RegistrationEmissionModel } from '../scenario6/model-and-service-registration-emission/registrationEmission.model';
import { RegistrationEmissionService } from '../scenario6/model-and-service-registration-emission/registrationEmission.service';
import { Scenario7Service } from '../scenario7/model-and-service-scenario7/scenario7.service';
import { Scenario8Service } from '../scenario8/model-and-service-scenario8/scenario8.service';
import { Scenario9Service } from '../scenario9/model-and-service-scenario9/scenario9.service';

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
  payment: PaymentModel;
  licensePlate: RegistrationLicensePlateModel;
  driver: RegistrationEmissionModel;
  showPayment: boolean;
  servicesRate: ServiceRateModel
  showScenario3:  boolean = false
  showScenario4: boolean = false;
  showScenario5: boolean = false;
  showScenario7: boolean = false;
  showScenario8: boolean = false;
  showScenario9: boolean = false;

  constructor(
    private paymentService: PaymentService,
    private rateService: RateService,
    private licensePlateService: RegistrationLicensePlateService,
    private registrationOwnerService: RegistrationOwnerService,
    private registrationEmissionService: RegistrationEmissionService,
    private scenario3Service: Scenario3Service,
    private scenario4Service: Scenario4Service,
    private scenario5Service: Scenario5Service,
    private scenario7Service: Scenario7Service,
    private scenario8Service: Scenario8Service,
    private scenario9Service: Scenario9Service,

  ) { }

  ngOnInit(): void {
    this.removeData()
  }

  removeData(){
    this.rateService.removeRate()
    this.licensePlateService.removeRegistrationPlate()
    this.registrationOwnerService.removeRegistrationOwner()
    this.registrationEmissionService.removeDriverData()
    this.scenario4Service.removeScenario4()
    this.scenario3Service.removeScenario3()
    this.scenario5Service.removeScenario5()
    this.scenario7Service.removeScenario7()
    this.scenario8Service.removeScenario8()
    this.scenario9Service.removeScenario9()
  }

  removeDataScenario(scenario: string){

    if(scenario!=ServiceRateEnum.LICENSEPLATE_SCENARIO){
      this.licensePlateService.removeRegistrationPlate()
    }
    if(scenario!=ServiceRateEnum.BOOKLET_SCENARIO){
      this.registrationOwnerService.removeRegistrationOwner()
    }
     if(scenario!=ServiceRateEnum.EMISSION_SCENARIO){
      this.registrationEmissionService.removeDriverData()
    }
     if(scenario!=ServiceRateEnum.SCENARIO_3){
      this.scenario3Service.removeScenario3()
    }
     if(scenario!= ServiceRateEnum.SCENARIO_4){
      this.scenario4Service.removeScenario4()
    }
     if(scenario!= ServiceRateEnum.SCENARIO_5){
      this.scenario5Service.removeScenario5()
    }
    if(scenario!= ServiceRateEnum.SCENARIO_7){
      this.scenario7Service.removeScenario7()
    }
    if(scenario!= ServiceRateEnum.SCENARIO_8){

      if(this.registrationOwnerService.getRegistrationOwner()){
        this.scenario7Service.removeScenario7()
        this.scenario8Service.removeScenario8()
      }else{
        this.registrationOwnerService.removeRegistrationOwner()
      }


    } if(scenario!= ServiceRateEnum.SCENARIO_9){
      this.scenario9Service.removeScenario9()
    }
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
    this.showScenario5 = false
    this.showScenario7 = false
    this.showScenario8 = false
    this.showScenario9 = false
    this.showRegistrationEmission = false
    this.showRegistrationMatricula = false
    this.showRegistrationOwner = false
  }

  selectTypeOfScenario($event: any){
   let selectedScenario = $event
    switch (selectedScenario?.typeForm) {
      case "driverForm":
          this.showScenario7 = true
          this.showScenario8 = false
        break;
      case "carForm":
          this.showRegistrationOwner = true
          this.showScenario8 = false
        break;
      default:
        break;
    }
  }


  backToRate(){
    this.showRate = true
    this.showPayment = false
    this.showRegistrationMatricula = false
    this.showRegistrationEmission = false
    this.showRegistrationOwner = false
    this.showScenario9 = false
    this.showScenario8 = false
    this.showScenario7 = false
    this.showScenario5 = false
    this.showScenario4 = false
    this.showScenario3=false
  }

  previous(){
    this.checkTemplateForm()
  }

  checkTemplateForm(){

    if(this.selectedServiceRate.scenario == ServiceRateEnum.LICENSEPLATE_SCENARIO){
      this.removeDataScenario(ServiceRateEnum.LICENSEPLATE_SCENARIO)
      this.showScenario3=false
      this.showScenario4=false
      this.showScenario5=false
      this.showScenario7=false
      this.showScenario8=false
      this.showScenario9=false
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.BOOKLET_SCENARIO){
      this.removeDataScenario(ServiceRateEnum.BOOKLET_SCENARIO)
      this.showScenario3=false
      this.showScenario4=false
      this.showScenario5=false
      this.showScenario7=false
      this.showScenario8=false
      this.showScenario9=false
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=true
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.EMISSION_SCENARIO){
      this.removeDataScenario(ServiceRateEnum.EMISSION_SCENARIO)
      this.showScenario3=false
      this.showScenario4=false
      this.showScenario5=false
      this.showScenario7=false
      this.showScenario8=false
      this.showScenario9=false
      this.showRegistrationEmission=true
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_3){
      this.removeDataScenario(ServiceRateEnum.SCENARIO_3)
      this.showScenario3=true
      this.showScenario4=false
      this.showScenario5=false
      this.showScenario7=false
      this.showScenario8=false
      this.showScenario9=false
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_4){
       this.removeDataScenario(ServiceRateEnum.SCENARIO_4)
      this.showScenario3=false
      this.showScenario4=true
      this.showScenario5=false
      this.showScenario7=false
      this.showScenario8=false
      this.showScenario9=false
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_5){
       this.removeDataScenario(ServiceRateEnum.SCENARIO_5)
      this.showScenario3=false
      this.showScenario4=false
      this.showScenario5=true
      this.showScenario7=false
      this.showScenario8=false
      this.showScenario9=false
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }

    if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_7){
      this.removeDataScenario(ServiceRateEnum.SCENARIO_7)
     this.showScenario3=false
     this.showScenario4=false
     this.showScenario5=false
     this.showScenario7=true
     this.showScenario8=false
     this.showScenario9=false
     this.showRegistrationEmission=false
     this.showRegistrationMatricula=false
     this.showRegistrationOwner=false
     this.showPayment=false
     this.showRate=false
   }

   if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_8){
    this.removeDataScenario(ServiceRateEnum.SCENARIO_8)
    this.showScenario3=false
    this.showScenario4=false
    this.showScenario5=false
    this.showScenario7=false
    this.showScenario8=true
    this.showScenario9=false
    this.showRegistrationEmission=false
    this.showRegistrationMatricula=false
    this.showRegistrationOwner=false
    this.showPayment=false
    this.showRate=false
    }

    if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_9){
      console.log("over here",this.selectedServiceRate);

      this.removeDataScenario(ServiceRateEnum.SCENARIO_9)
      this.showScenario3=false
      this.showScenario4=false
      this.showScenario5=false
      this.showScenario7=false
      this.showScenario8=false
      this.showScenario9=true
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
      }
  }



}
