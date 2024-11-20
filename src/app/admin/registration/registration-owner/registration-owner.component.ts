import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { RegistrationOwnerService } from './registration-owner-model-service/registration-owner.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { ServiceRateModel } from '../../rates/rate.model';

@Component({
  selector: 'app-registration-owner',
  templateUrl: './registration-owner.component.html',
  styleUrls: ['./registration-owner.component.css']
})
export class RegistrationOwnerComponent implements OnInit {

  @Output() registrationOwner= new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

  showOwner: boolean = false;
  carFound: boolean = false;
  form: FormGroup;
  obj: any

  constructor(
    private registrationOwnerService: RegistrationOwnerService,
    private utils: UtilsService,
  ) { }

  ngOnInit(): void {
    this.onInitForm()
  }

  onInitForm(){
    console.log(this.selectedServiceRate);

    if(this.registrationOwnerService.getRegistrationOwner()!=null){
      let owner = this.registrationOwnerService.getRegistrationOwner()
      this.form = new FormGroup({
        numberPlate: new FormControl(owner?.numberPlate, Validators.required),
        chassisNumber: new FormControl(owner?.chassisNumber, Validators.required),
        brand: new FormControl(owner?.brand, ),
        model: new FormControl(owner?.model, ),
        owner: new FormControl(null, [Validators.pattern('[-_a-zA-Z0-9]*')]),
      });
    }else{
      this.form = new FormGroup({
        numberPlate: new FormControl(null, Validators.required),
        chassisNumber: new FormControl(null, Validators.required),
        brand: new FormControl(null, ),
        model: new FormControl(null, ),
        owner: new FormControl(null, [Validators.pattern('[-_a-zA-Z0-9]*')]),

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

          this.obj = this.form.value

          Object.keys(this.form.controls).forEach(field => {
            if(field !== 'numberPlate')
              this.form.get(field).disable();
          });
          this.carFound = true;
          this.showOwner = false;
        },
        error: (err) => {
          this.carFound = false;
          this.showOwner = true;
          this.obj = null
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

    this.registrationOwnerService.removeRegistrationOwner()
    if(this.obj==null){
      this.registrationOwnerService.setRegistrationOwner(this.form.value)
    }else{
      this.registrationOwnerService.setRegistrationOwner(this.obj)
    }

    // if(this.showOwner = true){
    //   this.form.get('numberPlate').value
    // }

    if (this.form.valid) {
      this.registrationOwner.emit(this.registrationOwnerService.getRegistrationOwner())
    } else {
      this.utils.showError("Por favor, Preencha devidamente o formulário")
      console.log(this.form.errors);
    }
  }

  goBack(){
    this.showRate.emit(true)
  }

}
