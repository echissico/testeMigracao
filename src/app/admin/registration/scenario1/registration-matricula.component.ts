import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { NuitService } from '../../commom/nuit.service';
import { NuitDetails } from '../../commom/commom.model';
import { ServiceRateModel } from '../../rates/rate.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { RegistrationLicensePlateService } from './model-and-service/registrationLicensePlate.services';
import { RegistrationLicensePlateModel } from './model-and-service/registrationLicensePlate.model';

@Component({
  selector: 'app-registration-matricula',
  templateUrl: './registration-matricula.component.html',
  styleUrls: ['./registration-matricula.component.css']
})
export class RegistrationMatriculaComponent implements OnInit {

  @Output() registrationMatricula = new EventEmitter<any>();
  @Output() registrationOwner = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

  form: FormGroup;
  showPayment: boolean = false
  hideForm: boolean = true
  nuitDetails = {} as NuitDetails;

  constructor(
    private nuitService: NuitService,
    private utils: UtilsService,
    private licensePlateService: RegistrationLicensePlateService,

  ) { }

  ngOnInit(): void {
    console.log(this.selectedServiceRate);
    this.OnInitForm(this.licensePlateService.getRegistrationPlate())
  }

  OnInitForm(data: RegistrationLicensePlateModel){
    if(data!=null){
      let l = data
      this.form = new FormGroup({
        nuit: new FormControl(l.nuit, Validators.required),
        name: new FormControl(l.name, Validators.required),
        address: new FormControl(l.address, Validators.required),
        entityType: new FormControl(l.entityType, Validators.required),
        chassi: new FormControl(l.chassi, Validators.required),
        categoryCode: new FormControl(l.categoryCode, Validators.required),
        applicant: new FormControl(l.applicant),
        modelApproval: new FormControl(l.modelApproval),
        markApproval: new FormControl(l.markApproval),
      });
    }else{
      this.form = new FormGroup({
        nuit: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
        address: new FormControl(null, Validators.required),
        entityType: new FormControl(null, Validators.required),
        chassi: new FormControl(null, Validators.required),
        categoryCode: new FormControl(null, Validators.required),
        applicant: new FormControl(null),
        modelApproval: new FormControl(true),
        markApproval: new FormControl(null),
      });
    }

    this.selectedServiceRate?.code=='0016'?
      this.form.controls.categoryCode.setValue(this.selectedServiceRate?.categories[0].code):null;
  }

  submitToParent(){

    let form = {} as RegistrationLicensePlateModel
    form.address = this.form.get("address").value
    form.categoryCode = this.form.get("categoryCode").value
    form.chassi = this.form.get("chassi").value
    form.name = this.form.get("name").value
    form.nuit = this.form.get("nuit").value
    form.entityType = this.form.get("entityType").value

    if (this.form.valid) {
      this.licensePlateService.setRegistrationPlate(this.form.value)
      this.registrationMatricula.emit(this.form.value)
    } else {
      this.utils.showError("Por favor, Preencha devidamente o formulário")
      console.log(this.form.errors);
    }
  }

  getNuitDetails(){
    let nuit: string = this.form.get('nuit').value
    if(nuit.length==9){
      this.nuitService.getNuitDetails(nuit).subscribe(
        (response)=>{
          this.nuitDetails = response;
          if(Number(nuit.substring(0,1))>=4){
              this.form.controls.entityType.setValue('COLECTIVO');
              this.form.controls.name.setValue(this.nuitDetails?.taxpayer?.taxpayerNames);
          }else{
            this.form.controls.entityType.setValue('SINGULAR');
            this.form.controls.name.setValue(this.nuitDetails?.taxpayer?.firstName+" "+this.nuitDetails?.taxpayer?.surname);
          }
        },
        (error)=>{
          this.utils.showError(`Dados do NUIT ${nuit} não encontrado`)
        }
      )
    }else{
      this.form.controls.name.setValue(null);
      this.form.controls.entityType.setValue(null);
     }
  }

  goBack(){
    this.showRate.emit(true)
  }

}
