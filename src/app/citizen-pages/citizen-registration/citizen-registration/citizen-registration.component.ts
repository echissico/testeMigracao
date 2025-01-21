import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { CitizenPaymentService } from '../../citizen-payment/citizen-payment.service';
import { RegistrationLicensePlateModel, ServiceRateEnum } from '../citizen-registration.model';
import { CitizenPaymentModel } from '../../citizen-payment/citizen-payment.model';
import { CitizenServiceRateModel } from '../../citizen-rates/citizen-rate.model';
import { CitizenService } from '../../citizen-services-list/citizen.service';
import { CitizenRateService } from '../../citizen-rates/citizen-rates.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { CodeEmitterService } from '../../services/code-emitter.service';
import { ServiceRateModel } from 'src/app/admin/rates/rate.model';
import { PaymentModel } from 'src/app/admin/payment/payment.model';
import { PaymentService } from 'src/app/admin/payment/payment.service';
import { RateService } from 'src/app/admin/rates/rates.service';
import { RegistrationOwnerService } from 'src/app/admin/registration/scenario2/registration-owner-model-service/registration-owner.service';
import { RegistrationLicensePlateService } from 'src/app/admin/registration/scenario1/model-and-service/registrationLicensePlate.services';
import { Scenario5Service } from 'src/app/admin/registration/scenario5/model-and-service-scenario5/scenario5.services';
import { Scenario7Service } from 'src/app/admin/registration/scenario7/model-and-service-scenario7/scenario7.service';
import { Scenario8Service } from 'src/app/admin/registration/scenario8/model-and-service-scenario8/scenario8.service';
import { Scenario9Service } from 'src/app/admin/registration/scenario9/model-and-service-scenario9/scenario9.service';
import { Scenario4Service } from '../citizen-scenario4/citizen-model-and-service-scenario4/citizen-scenario4.services';
import { RegistrationEmissionService } from 'src/app/admin/registration/scenario6/model-and-service-registration-emission/registrationEmission.service';
import { Scenario3Service } from 'src/app/admin/registration/scenario3/model-and-service-scenario3/scenario3.services';

@Component({
  selector: 'app-citizen-registration',
  templateUrl: './citizen-registration.component.html',
  styleUrls: ['./citizen-registration.component.css']
})
export class CitizenRegistrationComponent implements OnInit {

  // Declarações de variáveis
  showRate: boolean = true;
  showRegistrationMatricula: boolean = false;
  showRegistrationOwner: boolean = false;
  showPayment: boolean = false;
  showRegistrationEmission:  boolean = false
  selectedServiceRate: CitizenServiceRateModel | ServiceRateModel;
  payment: CitizenPaymentModel | PaymentModel;
  licensePlate: RegistrationLicensePlateModel;
  inatroDelegations: any[] = [];
  delegationServices: any[] = [];
  selectedDelegationCode: string = '';
  hideDelegationSelect: boolean;
  servicesRate: ServiceRateModel
  showScenario3:  boolean = false
  showScenario4: boolean = false;
  showScenario5: boolean = false;
  showScenario7: boolean = false;
  showScenario8: boolean = false;
  showScenario9: boolean = false;




  form: FormGroup;

  constructor(
    private paymentService: CitizenPaymentService,
    private delegationsService: CitizenService,
    private rateService: CitizenRateService,
    private utils: UtilsService,
    private codeEmitterService: CodeEmitterService,
    private paymentServiceAdmin: PaymentService,
    private rateServiceAdmin: RateService,
    private licensePlateService: RegistrationLicensePlateService,
    private registrationOwnerService: RegistrationOwnerService,
    private registrationEmissionService: RegistrationEmissionService,
    private scenario4Service: Scenario4Service,
    private scenario3Service: Scenario3Service,
    private scenario5Service: Scenario5Service,
    private scenario7Service: Scenario7Service,
    private scenario8Service: Scenario8Service,
    private scenario9Service: Scenario9Service,
  ) { }


    ngOnInit(): void {
    // Subscrição para esconder opção de delegação
    this.codeEmitterService.currentHideDelegationOption.subscribe(
      option => this.hideDelegationSelect = option
    );

    // Carrega delegações do INATRO
    this.delegationsService.getINATRODelegations().subscribe(
      (delegations) => {
        this.inatroDelegations = delegations;
      },
      (error) => {
        console.log("Erro ao recuperar delegações do INATRO: " + error.message);
      }
    );

    // Remove valores anteriores
    this.rateServiceAdmin.removeRate();
    this.licensePlateService.removeRegistrationPlate();
    this.registrationOwnerService.removeRegistrationOwner();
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


  // Métodos de resultado de eventos
  rateResult($event: CitizenServiceRateModel | ServiceRateModel) {
    this.selectedServiceRate = $event;
    this.checkTemplateForm();
  }

  paymentResult($event: CitizenPaymentModel | PaymentModel) {
    this.payment = $event;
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


  licensePlateResult($event: RegistrationLicensePlateModel) {
    this.licensePlate = $event;
    this.showPayment = true;
    this.showRegistrationMatricula = false;
    this.showRegistrationOwner = false;
  }

  // Navegação
  // backToRate() {
  //   this.showRate = true;
  //   this.showPayment = false;
  //   this.showRegistrationMatricula = false;
  //   this.showRegistrationOwner = false;
  // }

  // previous() {
  //   console.log('Selecionado')
  //   this.checkTemplateForm();
  // }

  // checkTemplateForm() {
  //   if (this.selectedServiceRate.scenario === ServiceRateEnum.LICENSEPLATE_SCENARIO) {
  //     this.showRegistrationMatricula = true;
  //     this.showRegistrationOwner = false;
  //     this.showPayment = false;
  //     this.showRate = false;
  //   } else if (this.selectedServiceRate.scenario === ServiceRateEnum.BOOKLET_SCENARIO) {
  //     this.showRegistrationMatricula = false;
  //     this.showRegistrationOwner = true;
  //     this.showPayment = false;
  //     this.showRate = false;
  //   }
  // }

  // Mudança de delegação
  onDelegationChange(delegacaoId: number) {
    this.selectedDelegationCode = this.inatroDelegations.filter(d => d.id == delegacaoId)[0].code;
    console.log("Código da delegação selecionada:", this.selectedDelegationCode);
    localStorage.setItem('selectedDelegationCode', this.selectedDelegationCode);
    this.codeEmitterService.changeCode(this.selectedDelegationCode);
  }

}
