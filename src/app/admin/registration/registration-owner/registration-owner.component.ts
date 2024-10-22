import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { RegistrationService } from '../registration.service';

@Component({
  selector: 'app-registration-owner',
  templateUrl: './registration-owner.component.html',
  styleUrls: ['./registration-owner.component.css']
})
export class RegistrationOwnerComponent implements OnInit {

  show
  carFound: boolean = false;
  form: FormGroup;

  constructor(private registrationService: RegistrationService) { }

  ngOnInit(): void {
    this.form = new FormGroup({
      licensePlate: new FormControl(null, Validators.required),
      chassi: new FormControl(null, Validators.required),
      brand: new FormControl(null, Validators.required),
      modelIndicator: new FormControl(null, Validators.required),
      vehicleModel: new FormControl(null, Validators.required),
    });
  }

  onPayment() {

  }
  onFindCar() {
    let licensePlate = this.form.value.licensePlate;
    this.registrationService.getCarByNumberPlate(licensePlate).subscribe({
      next: (data) => {
        this.form.controls['licensePlate'].setValue(data.numberPlate);
        this.form.controls['chassi'].setValue(data.chassisNumber);
        this.form.controls['brand'].setValue(data.brand);
        this.form.controls['vehicleModel'].setValue(data.model);
        Object.keys(this.form.controls).forEach(field => {
          if(field !== 'licensePlate')
            this.form.get(field).disable();
        });
        this.carFound = true;
      },
      error: (err) => {
        this.carFound = false;
        Object.keys(this.form.controls).forEach(field => {
          if(field !== 'licensePlate')
            this.form.get(field).setValue('');
            this.form.get(field).enable();
        });
      }
    });

  }
}
