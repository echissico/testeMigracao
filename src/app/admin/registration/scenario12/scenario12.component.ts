import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ServiceRateModel } from '../../rates/rate.model';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { RegistrationOwnerService } from '../scenario2/registration-owner-model-service/registration-owner.service';

@Component({
  selector: 'app-scenario12',
  templateUrl: './scenario12.component.html',
  styleUrls: ['./scenario12.component.css']
})
export class Scenario12Component implements OnInit {


    @Output() registrationOwner = new EventEmitter<any>();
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
      console.log(this.registrationOwnerService.getRegistrationOwner());

      if(this.registrationOwnerService.getRegistrationOwner()!=null){
        let owner = this.registrationOwnerService.getRegistrationOwner()

        this.form = new FormGroup({
          numberPlate: new FormControl(owner?.numberPlate, Validators.required),
          chassisNumber: new FormControl(owner?.chassisNumber, Validators.required),
          owner: new FormControl(null,Validators.required),
          categoryCode: new FormControl(this.registrationOwnerService.getRegistrationOwner()?.categoryCode),



        });
      }else{
        this.form = new FormGroup({
          numberPlate: new FormControl(null, Validators.required),
          chassisNumber: new FormControl(null, Validators.required),
          owner: new FormControl(null,Validators.required),
          categoryCode: new FormControl(null),

        });
      }

    }


    onFindCar() {
      if(this.form.get('numberPlate').value.length==8){
        let numberPlate = this.form.value.numberPlate;
        this.registrationOwnerService.getCarByNumberPlate(numberPlate).subscribe({
          next: (data) => {
            this.form.controls['numberPlate'].setValue(data?.car?.numberPlate);
            this.form.controls['chassisNumber'].setValue(data.car?.chassisNumber);
            this.form.controls['owner'].setValue(data?.owner?.ownerName?data?.owner?.ownerName:''+" "+data?.owner?.ownerSurname?data?.owner?.ownerSurname:'');

            this.obj = this.form.value
            this.disableFielad()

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

      this.form.enable()

      this.registrationOwnerService.removeRegistrationOwner()
      if(this.obj==null){
        this.registrationOwnerService.setRegistrationOwner(this.form.value)
      }else{
        this.registrationOwnerService.setRegistrationOwner(this.form.value)
      }

      this.disableFielad()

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

    disableFielad(){
      Object.keys(this.form.controls).forEach(field => {
        if(field !== 'numberPlate' && field !== 'categoryCode')
          this.form.get(field).disable();
      });
    }


}
