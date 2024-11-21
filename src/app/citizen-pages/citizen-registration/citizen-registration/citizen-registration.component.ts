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
import { RegistrationLicensePlateService } from 'src/app/admin/registration/registration-matricula/model-and-service/registrationLicensePlate.services';
import { RegistrationOwnerService } from 'src/app/admin/registration/registration-owner/registration-owner-model-service/registration-owner.service';
import { RegistrationEmissionModel } from 'src/app/admin/registration/registration-emission/model-and-service-registration-emission/registrationEmission.model';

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
  
  selectedServiceRate: CitizenServiceRateModel | ServiceRateModel;
  payment: CitizenPaymentModel | PaymentModel;
  licensePlate: RegistrationLicensePlateModel;
  driver: RegistrationEmissionModel;
  servicesRate: ServiceRateModel;
  showRegistrationEmission:  boolean = false;

  inatroDelegations: any[] = [];
  delegationServices: any[] = [];
  selectedDelegationCode: string = '';
  hideDelegationSelect: boolean;
  
  form: FormGroup;

  constructor(
    private paymentService: CitizenPaymentService,
    private delegationsService: CitizenService,
    // private rateService: CitizenRateService,
    private utils: UtilsService,
    private rateService: RateService,
    private codeEmitterService: CodeEmitterService,
    private paymentServiceAdmin: PaymentService,
    private rateServiceAdmin: RateService,
    private licensePlateService: RegistrationLicensePlateService,
    private registrationOwnerService: RegistrationOwnerService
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
  }

  // Métodos de resultado de eventos
  rateResult($event: CitizenServiceRateModel | ServiceRateModel) {
    this.selectedServiceRate = $event;
    this.checkTemplateForm();
  }

  paymentResult($event: CitizenPaymentModel | PaymentModel) {
    this.payment = $event;
  }

  licensePlateResult($event: RegistrationLicensePlateModel) {
    this.licensePlate = $event;
    this.showPayment = true;
    this.showRegistrationEmission = false
    this.showRegistrationMatricula = false;
    this.showRegistrationOwner = false;
  }

  driverResult($event: any){
    this.driver = $event
    this.showPayment = true
    this.showRegistrationMatricula = false
    this.showRegistrationEmission = false
    this.showRegistrationOwner = false
  }

  // Navegação
  backToRate() {
    this.showRate = true;
    this.showPayment = false;
    this.showRegistrationMatricula = false;
    this.showRegistrationEmission = false
    this.showRegistrationOwner = false;
  }

  previous() {
    console.log('Selecionado')
    this.checkTemplateForm();
  }


  checkTemplateForm(){
    if(this.selectedServiceRate.scenario == ServiceRateEnum.LICENSEPLATE_SCENARIO){
      this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.BOOKLET_SCENARIO){
      this.showRegistrationEmission=false
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=true
      this.showPayment=false
      this.showRate=false
    }
    if(this.selectedServiceRate.scenario == ServiceRateEnum.EMISSION_SCENARIO){
      this.showRegistrationEmission=true
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=false
      this.showPayment=false
      this.showRate=false
    }
  }

  // Mudança de delegação
  onDelegationChange(delegacaoId: number) {
    this.selectedDelegationCode = this.inatroDelegations.filter(d => d.id == delegacaoId)[0].code;
    console.log("Código da delegação selecionada:", this.selectedDelegationCode);
    localStorage.setItem('selectedDelegationCode', this.selectedDelegationCode);
    this.codeEmitterService.changeCode(this.selectedDelegationCode);
  }

}
