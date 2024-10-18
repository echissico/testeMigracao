import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-citizen-registration',
  templateUrl: './citizen-registration.component.html',
  styleUrls: ['./citizen-registration.component.css']
})
export class CitizenRegistrationComponent implements OnInit {

  delegation = "SOFALA";
  selectedRate: any = null;
  form: FormGroup;

  showRegistrationMatricula: boolean = false
  showRegistrationOwner:  boolean = false

  constructor() { }

  ngOnInit(): void {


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


  /*delegation = "SOFALA";
  selectedService: any = null;
  form: FormGroup;

  showRegistrationMatricula: boolean = false
  showRegistrationOwner:  boolean = false

  constructor() { }

  ngOnInit(): void {


  }

  serviceResult($event: any){
    this.selectedService = $event
    console.log(this.selectedService,"here");
    if(this.selectedService?.serviceForm == "form1"){
      this.showRegistrationMatricula=true
      this.showRegistrationOwner=false
      console.log(this.showRegistrationMatricula);

    }
    if(this.selectedService?.serviceForm == "form2"){
      this.showRegistrationMatricula=false
      this.showRegistrationOwner=true
    }
  }

  onPayment(){

  }*/

}
