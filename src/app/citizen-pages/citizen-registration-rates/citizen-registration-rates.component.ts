import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { PaymentModel } from 'src/app/admin/payment/payment.model';
import { ServiceRateModel } from 'src/app/admin/rates/rate.model';
import { RateService } from 'src/app/admin/rates/rates.service';
import { RegistrationLicensePlateService } from 'src/app/admin/registration/scenario1/model-and-service/registrationLicensePlate.services';
import { Scenario10Service } from 'src/app/admin/registration/scenario10/model-and-service-scenario10/scenario10.service';
import { Scenario11Service } from 'src/app/admin/registration/scenario11/model-and-service-scenario11/scenario11.service';
import { Scenario12Service } from 'src/app/admin/registration/scenario12/model-and-service/scenario12.service';
import { Scenario14Service } from 'src/app/admin/registration/scenario14/model-and-service-scenario14/scenario14.service';
import { Scenario15Service } from 'src/app/admin/registration/scenario15/model-and-service-scenario15/scenario15.service';
import { RegistrationOwnerService } from 'src/app/admin/registration/scenario2/registration-owner-model-service/registration-owner.service';
import { Scenario3Service } from 'src/app/admin/registration/scenario3/model-and-service-scenario3/scenario3.services';
import { Scenario5Service } from 'src/app/admin/registration/scenario5/model-and-service-scenario5/scenario5.services';
import { RegistrationEmissionService } from 'src/app/admin/registration/scenario6/model-and-service-registration-emission/registrationEmission.service';
import { Scenario8Service } from 'src/app/admin/registration/scenario8/model-and-service-scenario8/scenario8.service';
import { RegistrationEmissionModel, RegistrationLicensePlateModel } from 'src/app/admin/registration/service-mode-registration/registration.model';
import { Scenario9Service } from 'src/app/admin/registration/scenario9/model-and-service-scenario9/scenario9.service';
import { Scenario4Service } from 'src/app/admin/registration/scenario4/model-and-service-scenario4/scenario4.services';
import { Scenario7Service } from 'src/app/admin/registration/scenario7/model-and-service-scenario7/scenario7.service';
import { ServiceRateEnum } from 'src/app/admin/registration/service-mode-registration/registration.enum';
import { CitizenService } from '../citizen-services-list/citizen.service';
import { CodeEmitterService } from '../services/code-emitter.service';


@Component({
  selector: 'app-citizen-registration-rates',
  templateUrl: './citizen-registration-rates.component.html',
  styleUrls: ['./citizen-registration-rates.component.css']
})
export class CitizenRegistrationRatesComponent implements OnInit {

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
    showScenario10: boolean = false;
    showScenario11: boolean = false;
    showScenario12: boolean = false;
    showScenario14: boolean = false;
    showScenario15: boolean = false;

    inatroDelegations: any[] = [];
    delegationServices: any[] = [];
    selectedDelegationCode: string = '';
    selectedDelegationDescription: string = '';
    hideDelegationSelect: boolean;

    constructor(
      private rateService: RateService,
      private delegationsService: CitizenService,
      private codeEmitterService: CodeEmitterService,
      private licensePlateService: RegistrationLicensePlateService,
      private registrationOwnerService: RegistrationOwnerService,
      private registrationEmissionService: RegistrationEmissionService,
      private scenario3Service: Scenario3Service,
      private scenario4Service: Scenario4Service,
      private scenario5Service: Scenario5Service,
      private scenario7Service: Scenario7Service,
      private scenario8Service: Scenario8Service,
      private scenario9Service: Scenario9Service,
      private scenario10Service: Scenario10Service,
      private scenario11Service: Scenario11Service,
      private scenario12Service: Scenario12Service,
      private scenario14Service: Scenario14Service,
      private scenario15Service: Scenario15Service,

    ) { }

    ngOnInit(): void {

      // if(this.rateService.getRate()!=null){
      //   this.rateSelected.push(this.rateService.getRate())
      //   this.showSelected = true
      // }

      this.organics()

      this.removeData()
    }

    organics(){
      this.delegationsService.getINATRODelegations().subscribe(
        (delegations) => {
          this.inatroDelegations = delegations;
        },
        (error) => {
          console.log("Erro ao recuperar delegações do INATRO: " + error.message);
        }
      );
    }

    servicesRates(){
      // this.rateService.getRateServices(this.authService.getPrincipal().organicCode).subscribe(
      //   (response)=>{
      //     this.rates = response.sort((a, b) => (a.description > b.description ? 1 : -1))
      //     this.utils.checkResponse(response,"")
      //   },
      //   (error)=>{
      //     console.log(error);
      //     this.utils.showError(error)
      //   }
      // )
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
      this.scenario10Service.removeScenario10()
      this.scenario11Service.removeScenario11()
      this.scenario12Service.removeScenario12()
      this.scenario14Service.removeScenario14()
      this.scenario15Service.removeScenario15()
    }

    removeDataScenario(scenario: string){

      if(scenario!=ServiceRateEnum.SCENARIO_1){
        this.licensePlateService.removeRegistrationPlate()
      }
      if(scenario!=ServiceRateEnum.SCENARIO_2){
        this.registrationOwnerService.removeRegistrationOwner()
      }
       if(scenario!=ServiceRateEnum.SCENARIO_6){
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
      if(scenario!= ServiceRateEnum.SCENARIO_10){
        this.scenario10Service.removeScenario10()
      }
      if(scenario!= ServiceRateEnum.SCENARIO_11){
        this.scenario11Service.removeScenario11()
      }
      if(scenario!= ServiceRateEnum.SCENARIO_12){
        this.scenario12Service.removeScenario12()
      }
      if(scenario!= ServiceRateEnum.SCENARIO_14){
        this.scenario14Service.removeScenario14()
      }
      if(scenario!= ServiceRateEnum.SCENARIO_15){
        this.scenario15Service.removeScenario15()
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
      this.showScenario10 = false
      this.showScenario11 = false
      this.showScenario12 = false
      this.showScenario14 = false
      this.showScenario15 = false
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
      this.showScenario3=false
      this.showScenario4 = false
      this.showScenario5 = false
      this.showScenario7 = false
      this.showScenario8 = false
      this.showScenario9 = false
      this.showScenario10 = false
      this.showScenario11 = false
      this.showScenario12 = false
      this.showScenario14 = false
      this.showScenario15 = false
    }

    previous(){
      this.checkTemplateForm()
    }

    checkTemplateForm(){

      this.showScenario3=this.showScenario4=this.showScenario5=this.showScenario7=
      this.showScenario8=this.showScenario9=this.showScenario10=this.showRegistrationEmission=
      this.showRegistrationMatricula=this.showRegistrationOwner= this.showPayment=
      this.showRate=false;

      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_1){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_1)
        this.showRegistrationMatricula=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_2){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_2)
        this.showRegistrationOwner=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_6){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_6)
        this.showRegistrationEmission=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_3){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_3)
        this.showScenario3=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_4){
         this.removeDataScenario(ServiceRateEnum.SCENARIO_4)
        this.showScenario4=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_5){
         this.removeDataScenario(ServiceRateEnum.SCENARIO_5)
        this.showScenario5=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_7){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_7)
       this.showScenario7=true
      }
     if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_8){
      this.removeDataScenario(ServiceRateEnum.SCENARIO_8)
      this.showScenario8=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_9){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_9)
        this.showScenario9=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_10){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_10)
        this.showScenario10=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_11){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_11)
        this.showScenario11=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_12){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_12)
        this.showScenario12=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_14){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_14)
        this.showScenario14=true
      }
      if(this.selectedServiceRate.scenario == ServiceRateEnum.SCENARIO_15){
        this.removeDataScenario(ServiceRateEnum.SCENARIO_15)
        this.showScenario15=true
      }
    }

    // Mudança de delegação
  onDelegationChange(delegacaoId: number) {
    this.selectedDelegationCode = this.inatroDelegations.filter(d => d.id == delegacaoId)[0].code;
    this.selectedDelegationDescription = this.inatroDelegations.filter(d => d.id == delegacaoId)[0].description;
    this.codeEmitterService.changeCode(this.selectedDelegationCode);
  }



}

