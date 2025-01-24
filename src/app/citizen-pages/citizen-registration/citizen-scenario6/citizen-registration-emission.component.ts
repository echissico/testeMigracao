import { UtilsService } from '../../../shared/services/utils.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
// import { RegistrationEmissionService } from './citizen-model-and-service-registration-emission/citizen-registrationEmission.service';
// import { ServiceRateModel } from '../../rates/rate.model';
import { CitizenRegistrationEmissionModel } from './citizen-model-and-service-registration-emission/citizen-registrationEmission.model';
import { CitizenServiceRateModel } from '../../citizen-rates/citizen-rate.model';
import { CitizenRegistrationEmissionService } from './citizen-model-and-service-registration-emission/citizen-registrationEmission.service';

@Component({
  selector: 'app-citizen-scenario6',
  templateUrl: './citizen-registration-emission.component.html',
  styleUrls: ['./citizen-registration-emission.component.css']
})
export class CitizenRegistrationEmissionComponent implements OnInit {

  @Output() registrationEmission = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: CitizenServiceRateModel

  showData: boolean = false
  form: FormGroup;
  driver = {}  as CitizenRegistrationEmissionModel;
  showSearching: boolean = false

  constructor(
    private registrationEmissionService: CitizenRegistrationEmissionService,
    private alert: UtilsService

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
      });
    }else{
      this.form = new FormGroup({
        licenseNumber: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
      });
    }
  }

  onFindDrivingLicensing(){

    if(!this.form.get('licenseNumber').value){
      return this.alert.warning("O campo Número da Carta é de preenchimento obrigatório!")
    }

    this.showSearching = true
      this.driver = {}  as CitizenRegistrationEmissionModel;

    this.registrationEmissionService.findDriverData(this.form.get('licenseNumber').value, true).subscribe(
      (response)=>{
        if(response?.name){
          this.driver = response
          this.form.controls.name.setValue(response.name)
          this.alert.giveFeedack("O número da carta foi  encontrada com sucesso!")
          this.showData = true
          this.showSearching = false
        }else{
          this.alert.showError("O número da carta não encontrada!")
        }
      },
      (error)=>{
        this.showData = false
        this.showSearching = false
        this.alert.showError("O número da carta não encontrada!")
        this.alert.showError(error?.error?.rawMessage)
        // console.log(error?.error?.rawMessage);
      }
    )

  }

  submitToParent(){
    console.log("===", this.driver);

    if(this.driver==null || this.driver?.name==null){
      this.alert.warning("número da carta de condução não encontrada!")
    }

    let form = {} as CitizenRegistrationEmissionModel
    form.licenseNumber = this.form.get("licenseNumber").value
    form.birthday = this.driver?.birthday
    form.name = this.form.get("name").value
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
