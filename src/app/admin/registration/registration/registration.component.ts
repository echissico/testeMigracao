import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {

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

}
