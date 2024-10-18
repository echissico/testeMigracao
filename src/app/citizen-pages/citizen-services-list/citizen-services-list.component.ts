import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import {Location} from '@angular/common';
import { ServiceRateModel } from 'src/app/admin/payment/payment.model';
import { PaymentModel } from '../citizen-payment/payment.model';
import { PaymentService } from 'src/app/admin/payment/payment.service';
import { CitizenService } from './citizen.service';

@Component({
  selector: 'app-citizen-services-list',
  templateUrl: './citizen-services-list.component.html',
  styleUrls: ['./citizen-services-list.component.css']
})
export class CitizenServicesListComponent implements OnInit {

  delegation : string = ''
  tstDelegations : any[] = [];
  delegacoes: string[] = ['Clique para selecionar', 'Central', 'Maputo Cidade', 'Maputo Provincia', 'Xai-xai', 'SOFALA'];
  selectedRate: any = null;
  form: FormGroup;
  @Output() selectedDelegation = new EventEmitter<string>();

  showRegistrationMatricula: boolean = false
  showRegistrationOwner:  boolean = false
  payment: PaymentModel;
  matricula: PaymentModel;
  showPayment: boolean;
  servicesRate: ServiceRateModel

  constructor(
    private _location: Location,
    private paymentService: PaymentService,
    private delegationsService: CitizenService
  ) { }

  ngOnInit(): void {
    this.delegationsService.getINATRODelegations().subscribe(
      (delegations) => {
        this.tstDelegations = delegations;
        console.log(this.tstDelegations);
      },
      (error) => {
        console.log("Erro ao recuperar delegacoes do INATRO: " + error.message);
      }
    )
  }

  goBack(){
    this._location.back();
  }

  rateResult($event: any){
    this.selectedRate = $event
    console.log( this.selectedRate,"here");
    if(this.selectedRate[0]?.rateType == "form1"){
      this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      console.log(this.showRegistrationMatricula);

    }
    if(this.selectedRate[0]?.rateType == "form2"){
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=true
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

  onDelegationChange(delegacao: string) {
    if (delegacao.indexOf('Clique para selecionar') < 0) {
      this.delegation = delegacao;
      this.selectedDelegation.emit(this.delegation);
    }
  }
}
