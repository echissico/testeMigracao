import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { RegistrationOwnerService } from 'src/app/admin/registration/scenario2/registration-owner-model-service/registration-owner.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { CitizenScenario3Service } from './citizen-model-and-service-scenario3/citizen-scenario3.services';
import { ServiceRateModel } from 'src/app/admin/rates/rate.model';
import { CitizenScenario3Model } from './citizen-model-and-service-scenario3/citizen-scenario3.model';
// import { ServiceRateModel } from '../../rates/rate.model';
// import { Scenario3Service } from './citizen-model-and-service-scenario3/citizen-scenario3.services';
// import { Scenario3Model } from './citizen-model-and-service-scenario3/citizen-scenario3.model';
// import { RegistrationOwnerService } from '../scenario2/registration-owner-model-service/registration-owner.service';

@Component({
  selector: 'app-citizen-scenario3',
  templateUrl: './citizen-scenario3.component.html',
  styleUrls: ['./citizen-scenario3.component.css']
})
export class CitizenScenario3Component implements OnInit {

  @Output() scenario3 = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel


  showOwner: boolean = false;
  carFound: boolean = false;
  form: FormGroup;
  obj: any
  chassi: string = ''

  constructor(
    private registrationOwnerService: RegistrationOwnerService,
    private scenario3Service: CitizenScenario3Service,
    private utils: UtilsService,
  ) { }

  ngOnInit(): void {
    this.onInitForm()
  }

  onInitForm(){
    if(this.scenario3Service.getScenario3()!=null){
      let scenario3 = this.scenario3Service.getScenario3()
      this.chassi = scenario3.chassisNumber
      this.form = new FormGroup({
        numberPlate: new FormControl(scenario3?.numberPlate, Validators.required),
        chassisNumber: new FormControl(scenario3?.chassisNumber, Validators.required),
        owner: new FormControl(scenario3?.owner, Validators.required),
        vehicleType: new FormControl(scenario3?.vehicleType, ),
      });
    }else{
      this.form = new FormGroup({
        numberPlate: new FormControl(null, Validators.required),
        chassisNumber: new FormControl(null, Validators.required),
        owner: new FormControl(null, Validators.required),
        vehicleType: new FormControl(null, ),
      });
    }

  }


  onFindCar() {
    if(this.form.get('numberPlate').value.length==8){
      let numberPlate = this.form.value.numberPlate;
      this.registrationOwnerService.getCarByNumberPlate(numberPlate).subscribe({
        next: (data) => {
          this.form.controls['numberPlate'].setValue(data?.car?.numberPlate);
          this.form.controls['chassisNumber'].setValue(data?.car?.chassisNumber);
          let name = data?.owner?.ownerName
          let surname = data?.owner?.ownerSurname?data?.owner?.ownerSurname:''
          this.form.controls['owner'].setValue(name + " "+ surname);

          this.obj = this.form.value

          // Object.keys(this.form.controls).forEach(field => {
          //   if(field !== 'numberPlate')
          //     this.form.get(field).disable();
          // });
          this.carFound = true;
          this.showOwner = false;
        },
        error: (err) => {
          this.utils.showError("Dados da matrícula não encontrados")
          this.carFound = false;
          this.showOwner = true;
          this.obj = null
          Object.keys(this.form.controls).forEach(field => {
            if(field !== 'numberPlate')
              this.form.get(field).setValue(null);
              this.form.get(field).enable();
          });
        }
      });
    }else{
      // this.form.reset()
    }


  }


  submitToParent(){
    let form = {} as CitizenScenario3Model
    form.numberPlate = this.form.get("numberPlate").value
    form.vehicleType = this.form.get("vehicleType").value
    form.chassisNumber = this.form.get("chassisNumber").value
    form.owner = this.form.get("owner").value
    this.form.controls['chassisNumber'].setValue(  form?.chassisNumber);

    if (this.form.valid) {
      this.scenario3Service.setScenario3(form)
      this.scenario3.emit(form)
    } else {
      this.utils.showError("Por favor, Preencha devidamente o formulário")
      console.log(this.form.errors);
    }
  }

  goBack(){
    this.showRate.emit(true)
  }

  getChassiNumber(){
    this.chassi = this.form.get("chassisNumber").value
  }

}
