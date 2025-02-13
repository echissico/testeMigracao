import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ServiceRateModel } from '../../rates/rate.model';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { Scenario12Service } from './model-and-service/scenario12.service';
import { RegistrationLicensePlateService } from '../scenario1/model-and-service/registrationLicensePlate.services';
import { RegistrationOwnerService } from '../scenario2/registration-owner-model-service/registration-owner.service';

@Component({
  selector: 'app-scenario12',
  templateUrl: './scenario12.component.html',
  styleUrls: ['./scenario12.component.css']
})
export class Scenario12Component implements OnInit {

    @Output() scenario12 = new EventEmitter<any>();
    @Output() showRate = new EventEmitter<boolean>();
    @Input() selectedServiceRate: ServiceRateModel

    showOwner: boolean = false;
    carFound: boolean = false;
    form: FormGroup;
    obj: any

    constructor(
      private scenario12Service: Scenario12Service,
      private registrationOwnerService: RegistrationOwnerService,
      private utils: UtilsService,
    ) { }

    ngOnInit(): void {
      this.onInitForm()
    }

    onInitForm(){
      if(this.scenario12Service.getScenario12()!=null){
        let owner = this.scenario12Service.getScenario12()

        this.form = new FormGroup({
          numberPlate: new FormControl(owner?.numberPlate, Validators.required),
          chassisNumber: new FormControl(owner?.chassisNumber, Validators.required),
          owner: new FormControl(this.scenario12Service.getScenario12()?.owner,Validators.required),
          categoryCode: new FormControl(this.scenario12Service.getScenario12()?.categoryCode),
          vehicleCategoryRate: new FormControl(this.scenario12Service.getScenario12()?.vehicleCategoryRate),
          bookletIssuanceRate: new FormControl(this.scenario12Service.getScenario12()?.bookletIssuanceRate),
        });
      }else{
        this.form = new FormGroup({
          numberPlate: new FormControl(null, Validators.required),
          chassisNumber: new FormControl(null, Validators.required),
          owner: new FormControl(null,Validators.required),
          categoryCode: new FormControl(null),
          vehicleCategoryRate: new FormControl(null),
          bookletIssuanceRate: new FormControl(null),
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
      }
    }


    submitToParent(){
      console.log(this.form.get("categoryCode").value);

      if((!this.form.get("categoryCode").value || this.form.get("categoryCode").value=='null') && this.form.get("vehicleCategoryRate").value){
        this.utils.warning("o campo 'Categoria' deve ser preenchido após a seleção ")
        return
      }

      this.form.enable()

      this.scenario12Service.removeScenario12()
      if(this.obj==null){
        this.scenario12Service.setScenario12(this.form.value)
      }else{
        this.scenario12Service.setScenario12(this.form.value)
      }

      this.disableFielad()

      if (this.form.valid) {
        this.scenario12.emit(this.scenario12Service.getScenario12())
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
        if(field !== 'numberPlate' && field !== 'categoryCode'
          && field !== 'bookletIssuanceRate' && field !== 'vehicleCategoryRate'
        )
          this.form.get(field).disable();
      });
    }

    onChangeVehicleCategory(){
      !this.form.get("vehicleCategoryRate").value?
          this.form.controls['categoryCode'].setValue(null):null;
    }


}
