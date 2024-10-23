import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { RegistrationOwnerService } from './registration-owner-model-service/registration-owner.service';
import { UtilsService } from 'src/app/shared/services/utils.service';

@Component({
  selector: 'app-registration-owner',
  templateUrl: './registration-owner.component.html',
  styleUrls: ['./registration-owner.component.css']
})
export class RegistrationOwnerComponent implements OnInit {

  @Output() registrationOwner= new EventEmitter<any>();
  carFound: boolean = false;
  form: FormGroup;

  constructor(
    private registrationOwnerService: RegistrationOwnerService,
    private utils: UtilsService,
  ) { }

  ngOnInit(): void {
    console.log("over here");

    this.onInitForm()
  }

  onInitForm(){
    if(this.registrationOwnerService.getRegistrationOwner()!=null){
      let owner = this.registrationOwnerService.getRegistrationOwner()
      this.form = new FormGroup({
        numberPlate: new FormControl(owner?.numberPlate, Validators.required),
        chassisNumber: new FormControl(owner?.chassisNumber, Validators.required),
        brand: new FormControl(owner?.brand, Validators.required),
        modelIndicator: new FormControl(owner?.model, Validators.required),
        model: new FormControl(owner?.model, Validators.required),
      });
    }else{
      this.form = new FormGroup({
        numberPlate: new FormControl(null, Validators.required),
        chassisNumber: new FormControl(null, Validators.required),
        brand: new FormControl(null, Validators.required),
        model: new FormControl(null, Validators.required),
      });
    }

  }


  onFindCar() {
    if(this.form.get('numberPlate').value.length==8){
      let numberPlate = this.form.value.numberPlate;
      this.registrationOwnerService.getCarByNumberPlate(numberPlate).subscribe({
        next: (data) => {
          this.form.controls['numberPlate'].setValue(data.numberPlate);
          this.form.controls['chassisNumber'].setValue(data.chassisNumber);
          this.form.controls['brand'].setValue(data.brand);
          this.form.controls['model'].setValue(data.model);

          this.registrationOwnerService.removeRegistrationOwner()
          this.registrationOwnerService.setRegistrationOwner(this.form.value)

          Object.keys(this.form.controls).forEach(field => {
            if(field !== 'numberPlate')
              this.form.get(field).disable();
          });
          this.carFound = true;
        },
        error: (err) => {
          this.carFound = false;
          Object.keys(this.form.controls).forEach(field => {
            if(field !== 'numberPlate')
              this.form.get(field).setValue('');
              this.form.get(field).enable();
          });
        }
      });
    }else{
      // this.form.reset()
    }


  }


  submitToParent(){
    if (this.form.valid) {
      this.registrationOwner.emit(this.registrationOwnerService.getRegistrationOwner())
    } else {
      this.utils.showError("Por favor, Preencha devidamente o formulário")
      console.log(this.form.errors);
    }
  }

}
