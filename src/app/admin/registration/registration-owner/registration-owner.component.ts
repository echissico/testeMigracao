import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-registration-owner',
  templateUrl: './registration-owner.component.html',
  styleUrls: ['./registration-owner.component.css']
})
export class RegistrationOwnerComponent implements OnInit {

  show
  form: FormGroup;

  constructor() { }

  ngOnInit(): void {
    this.form = new FormGroup({
      owner: new FormControl(null, Validators.required),
      brand: new FormControl(null, Validators.required),
      modelIndicator: new FormControl(null, Validators.required),
      chassi: new FormControl(null, Validators.required),
      vehicleModel: new FormControl(null, Validators.required),
    });
  }

  onPayment(){

  }

}
