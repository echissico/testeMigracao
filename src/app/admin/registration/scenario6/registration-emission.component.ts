import { UtilsService } from './../../../shared/services/utils.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RegistrationEmissionService } from './model-and-service-registration-emission/registrationEmission.service';
import { ServiceRateModel } from '../../rates/rate.model';
import { RegistrationEmissionModel } from '../service-mode-registration/registration.model';

@Component({
  selector: 'app-scenario6',
  templateUrl: './registration-emission.component.html',
  styleUrls: ['./registration-emission.component.css']
})
export class RegistrationEmissionComponent implements OnInit {

  @Output() registrationEmission = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

  showData: boolean = false
  form: FormGroup;
  driver = {}  as RegistrationEmissionModel;
  showSearching: boolean = false

  constructor(
    private registrationEmissionService: RegistrationEmissionService,
    private utils: UtilsService

  ) { }

  ngOnInit(): void {
    this.onInitForm()
  }


  onInitForm(){
    if(this.registrationEmissionService.getDriverData()!=null){
      this.showData = true
      this.form = new FormGroup({
        licenseNumber: new FormControl(this.registrationEmissionService.getDriverData()?.licenseNumber, Validators.required),
        name: new FormControl(this.registrationEmissionService.getDriverData()?.name, Validators.required),
        categoryCode: new FormControl(this.registrationEmissionService.getDriverData()?.categoryCode),
      });
    }else{
      this.form = new FormGroup({
        licenseNumber: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
        categoryCode: new FormControl(null),
      });
    }
  }

  onFindDrivingLicensing(){

    if(!this.form.get('licenseNumber').value){
      return this.utils.warning("O campo Número da Carta é de preenchimento obrigatório!")
    }

    this.showSearching = true
      this.driver = {}  as RegistrationEmissionModel;

    this.registrationEmissionService.findDriverData(this.form.get('licenseNumber').value, true).subscribe(
      (response)=>{
        if(response?.name){
          this.driver = response
          this.form.controls.name.setValue(response.name)
          this.utils.giveFeedack("O número da carta foi  encontrada com sucesso!")
          this.showData = true
          this.showSearching = false
        }else{
          this.utils.showError("O número da carta não encontrada!")
        }
      },
      (error)=>{
        this.showData = false
        this.showSearching = false
        this.utils.showError("O número da carta não encontrada!")
        this.utils.showError(error?.error?.rawMessage)
        // console.log(error?.error?.rawMessage);
      }
    )

  }

  submitToParent(){
    console.log("===", this.driver);

    if(this.driver==null || this.driver?.name==null){
      this.utils.warning("número da carta de condução não encontrada!")
      return
    }

    if(['null', null].includes(this.form.get("categoryCode").value) && ['0031', '0032'].includes(this.selectedServiceRate?.code)){
      this.utils.warning("O campo 'Categoria' é obrigatório")
      return
    }


    let form = {} as RegistrationEmissionModel
    form.licenseNumber = this.form.get("licenseNumber").value
    form.name = this.form.get("name").value
    form.categoryCode = this.form.get("categoryCode").value
    form.birthday = this.driver?.birthday
    form.address = this.driver?.address
    form.expirationDate = this.driver?.expirationDate
    form.phone = this.driver?.phone
    form.emissionNumber = this.driver?.emissionNumber

    this.registrationEmissionService.setDriverData(form)
    this.registrationEmission.emit(this.form.value)
  }

  convertDate(dateInput: Date): string{
    const date = new Date(dateInput);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase().substring(0,3);
    const year = date.getFullYear().toString().slice(-2); // Pega os dois últimos dígitos do ano
    return `${day}-${month}-${year}`;
  }

  onChange(){
    this.showData = false
  }

  onClean(){
    this.showData = false
    this.form.reset()
  }

  goBack(){
    this.showRate.emit(true)
  }

}
