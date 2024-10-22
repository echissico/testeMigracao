import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Location } from '@angular/common';
import { CitizenService } from './citizen.service';
import { CitizenPaymentModel } from '../citizen-payment/citizen-payment.model';
import { CitizenServiceRateModel } from '../citizen-rates/citizen-rate.model';
import { CitizenPaymentService } from '../citizen-payment/citizen-payment.service';

@Component({
  selector: 'app-citizen-services-list',
  templateUrl: './citizen-services-list.component.html',
  styleUrls: ['./citizen-services-list.component.css']
})
export class CitizenServicesListComponent implements OnInit {

  delegation: string = '';
  tstDelegations: any[] = [];
  delegacoes: string[] = ['Clique para selecionar', 'Central', 'Maputo Cidade', 'Maputo Provincia', 'Xai-xai', 'SOFALA'];
  selectedRate: any = null;
  form: FormGroup;
  
  @Output() selectedDelegation = new EventEmitter<string>();
  @Input() sonServicesRate: CitizenServiceRateModel; // Adicione esta linha


  showRegistrationMatricula: boolean = false;
  showRegistrationOwner: boolean = false;
  payment: CitizenPaymentModel;
  matricula: CitizenPaymentModel;
  showPayment: boolean = false; // Inicialize como false
  servicesRate: CitizenServiceRateModel;

  constructor(
    private _location: Location,
    private paymentService: CitizenPaymentService,
    private delegationsService: CitizenService
  ) { }

  ngOnInit(): void {
    this.delegationsService.getINATRODelegations().subscribe(
      (delegations) => {
        this.tstDelegations = delegations;
        console.log(this.tstDelegations);
      },
      (error) => {
        console.log("Erro ao recuperar delegações do INATRO: " + error.message);
      }
    );
  }

  goBack() {
    this._location.back();
  }

  rateResult($event: any) {
    this.selectedRate = $event;
    console.log(this.selectedRate, "here");
    if (this.selectedRate[0]?.rateType === "form1") {
      this.showRegistrationMatricula = true;
      this.showRegistrationOwner = false;
      console.log(this.showRegistrationMatricula);
    }
    if (this.selectedRate[0]?.rateType === "form2") {
      this.showRegistrationMatricula = false;
      this.showRegistrationOwner = true;
    }
  }

  paymentResult($event: CitizenPaymentModel) {
    this.payment = $event;
    console.log(this.payment, "here");
  }

  matriculaResult($event: CitizenPaymentModel) {
    this.matricula = $event;
    console.log(this.matricula, "here");
    this.showPayment = true;
    this.showRegistrationMatricula = false;
    this.showRegistrationOwner = false;
    this.getServiceRate();
  }

  getServiceRate() {
    this.paymentService.getService().subscribe(
      (response) => {
        this.servicesRate = response[0];
        console.log(this.servicesRate, "o");
      }
    );
  }

  onPayment() {
    // Lógica para processar o pagamento pode ser implementada aqui
  }

  onDelegationChange(delegacao: string) {
    if (delegacao.indexOf('Clique para selecionar') < 0) {
      this.delegation = delegacao;
      this.selectedDelegation.emit(this.delegation);
    }
  }
}
