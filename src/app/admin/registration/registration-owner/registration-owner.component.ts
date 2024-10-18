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
      nuit: new FormControl(null, Validators.required),
      name: new FormControl(null, Validators.required),
      address: new FormControl(null, Validators.required),
      bi: new FormControl(null, Validators.required),
      entityType: new FormControl(null, Validators.required),
      mark: new FormControl(null, Validators.required),
      modelIndicator: new FormControl(null, Validators.required),
      model: new FormControl(null, Validators.required),
      chassis: new FormControl(null, Validators.required),
      vehicleClass: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.required, Validators.email]),
    });
  }

  onPayment(){

  }

}
