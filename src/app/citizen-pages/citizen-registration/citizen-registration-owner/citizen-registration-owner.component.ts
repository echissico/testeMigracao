import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-citizen-registration-owner',
  templateUrl: './citizen-registration-owner.component.html',
  styleUrls: ['./citizen-registration-owner.component.css']
})
export class CitizenRegistrationOwnerComponent implements OnInit {

  show
  form: FormGroup;
843986017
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
