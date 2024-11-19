import { UtilsService } from './../../../shared/services/utils.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RegistrationEmissionService } from './model-and-service-registration-emission/registrationEmission.service';
import { RegistrationEmissionModel } from './model-and-service-registration-emission/registrationEmission.model';
import { ServiceRateModel } from '../../rates/rate.model';

@Component({
  selector: 'app-registration-emission',
  templateUrl: './registration-emission.component.html',
  styleUrls: ['./registration-emission.component.css']
})
export class RegistrationEmissionComponent implements OnInit {

  @Output() registrationEmission = new EventEmitter<any>();
  @Input() selectedServiceRate: ServiceRateModel
  showData: boolean = false
  form: FormGroup;
  driver = {}  as RegistrationEmissionModel;
  showSearching: boolean = false

  constructor(
    private registrationEmissionService: RegistrationEmissionService,
    private alert: UtilsService

  ) { }

  ngOnInit(): void {
    this.onInitForm()
  }


  onInitForm(){
    if(this.registrationEmissionService.getDriverData()!=null){
      let e = this.registrationEmissionService.getDriverData()
      this.form = new FormGroup({
        licenseNumber: new FormControl(e?.licenseNumber, Validators.required),
        birthday: new FormControl(e?.birthday, Validators.required),
        name: new FormControl(e?.name, Validators.required),
        issueDate: new FormControl(e?.issueDate),
      });
    }else{
      this.form = new FormGroup({
        licenseNumber: new FormControl(null, Validators.required),
        birthday: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
        issueDate: new FormControl(null),
      });
    }
  }

  onFindDrivingLicensing(){

    if(!this.form.get('licenseNumber').value || !this.form.get('birthday').value){
      return this.alert.warning("O campo Número da Carta e Data de Nascimento são de preenchimento obrigatório!")
    }

    let date = this.convertDate(this.form.get('birthday').value);
    this.showSearching = true

    this.registrationEmissionService.findDriverData(this.form.get('licenseNumber').value, date).subscribe(
      (response)=>{
        console.log(response);
        this.driver = response
        this.form.controls.name.setValue(response.name)
        this.alert.giveFeedack("Carta de condução encontrada!")
        this.showData = true
        this.showSearching = false
      },
      (error)=>{
        this.showData = false
        this.showSearching = false
        this.alert.showError(error?.error?.rawMessage)
        console.log(error?.error?.rawMessage);
      }
    )

  }

  submitToParent(){
    let form = {} as RegistrationEmissionModel
    form.licenseNumber = this.form.get("licenseNumber").value
    form.birthday = this.form.get("birthday").value
    form.name = this.form.get("name").value
    form.issueDate = this.driver.issueDate

    this.registrationEmissionService.setDriverData(form)
    this.registrationEmission.emit(this.form.value)
  }

  convertDate(dateInput: Date): string{
    const date = new Date(dateInput);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('default', { month: 'short' }).toUpperCase().substring(0,3);
    const year = date.getFullYear().toString().slice(-2); // Pega os dois últimos dígitos do ano
    return `${day}-${month}-${year}`;
  }

  onClean(){
    this.showData = false
    this.form.reset()
  }

}
