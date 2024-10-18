import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import {Location} from '@angular/common';

@Component({
  selector: 'app-citizen-services-list',
  templateUrl: './citizen-services-list.component.html',
  styleUrls: ['./citizen-services-list.component.css']
})
export class CitizenServicesListComponent implements OnInit {

  delegation : string = ''
  delegacoes: string[] = ['Clique para selecionar', 'Central', 'Maputo Cidade', 'Maputo Provincia', 'Xai-xai', 'SOFALA'];
  selectedRate: any = null;
  form: FormGroup;
  @Output() selectedDelegation = new EventEmitter<string>();

  showRegistrationMatricula: boolean = false
  showRegistrationOwner:  boolean = false

  constructor(private _location: Location) { }

  ngOnInit(): void {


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

  onPayment(){

  }

  onDelegationChange(delegacao: string) {
    if (delegacao.indexOf('Clique para selecionar') < 0) {
      this.delegation = delegacao;
      this.selectedDelegation.emit(this.delegation);
    }
  }
}
