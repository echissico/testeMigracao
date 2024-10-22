import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { CitizenPaymentService } from '../../citizen-payment/citizen-payment.service';
import { RegistrationLicensePlateModel, ServiceRateEnum } from '../citizen-registration.model';
import {CitizenPaymentModel } from '../../citizen-payment/citizen-payment.model';
import { CitizenServiceRateModel } from '../../citizen-rates/citizen-rate.model';
import { CitizenService } from '../../citizen-services-list/citizen.service';
import { CitizenRateService } from '../../citizen-rates/citizen-rates.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { CodeEmitterService } from '../../services/code-emitter.service';

@Component({
  selector: 'app-citizen-registration',
  templateUrl: './citizen-registration.component.html',
  styleUrls: ['./citizen-registration.component.css']
})
export class CitizenRegistrationComponent implements OnInit {

  selectedServiceRate: CitizenServiceRateModel;
  form: FormGroup;
  showRegistrationMatricula: boolean = false
  showRegistrationOwner:  boolean = false
  payment: CitizenPaymentModel;
  licensePlate: RegistrationLicensePlateModel;
  showPayment: boolean;
  servicesRate: CitizenServiceRateModel;
  inatroDelegations: any[] = [];
  delegationServices: any[] = [];
  selectedDelegationId: number;
  selectedDelegationCode: string = '';
  hideDelegationSelect: boolean;

  constructor(
    private paymentService: CitizenPaymentService,
    private delegationsService: CitizenService,
    private rateService: CitizenRateService,
    private utils: UtilsService,
    private codeEmitterService: CodeEmitterService
  ) { }

  ngOnInit(): void {
    
    this.codeEmitterService.currentHideDelegationOption.subscribe(
      option => this.hideDelegationSelect = option
    );

    this.delegationsService.getINATRODelegations().subscribe(
      (delegations) => {
        this.inatroDelegations = delegations;
        //console.log(this.tstDelegations);
      },
      (error) => {
        console.log("Erro ao recuperar delegações do INATRO: " + error.message);
      }
    );

  }

  rateResult($event: CitizenServiceRateModel){
    this.selectedServiceRate = $event
    if(this.selectedServiceRate.code == ServiceRateEnum.LICENSEPLATE){
        this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      this.showPayment=false
    }
  }

  paymentResult($event: CitizenPaymentModel){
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

  onDelegationChange(delegacaoId: number) {
    //console.log(delegacao)
    this.selectedDelegationCode = this.inatroDelegations.filter(d => d.id == delegacaoId)[0].code;
    this.codeEmitterService.changeCode(this.selectedDelegationCode);
    
    /*if(this.selectedDelegationCode != null){
      this.rateService.getRateServices(this.selectedDelegationCode).subscribe(
        (response)=>{
          this.delegationServices = response;
          console.log(this.delegationServices);
          //this.utils.checkResponse(response,"")
        },
        (error)=>{
          console.log(error);
          this.utils.showError(error);
        }
      )
    }*/
    /*if (delegacao.indexOf('Clique para selecionar') < 0) {
      this.selectedDelegationId = delegacao;
      this.selectedDelegation.emit(this.delegation);
    }*/
  }

}
