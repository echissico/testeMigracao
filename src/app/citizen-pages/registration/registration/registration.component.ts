import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {

  delegation = "SOFALA";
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

  }

}
