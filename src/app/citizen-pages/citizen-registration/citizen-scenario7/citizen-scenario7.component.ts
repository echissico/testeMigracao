import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
// import { ServiceRateModel } from '../../rates/rate.model';
// import { RegistrationEmissionModel } from '../scenario6/model-and-service-registration-emission/registrationEmission.model';
import { Scenario7Service } from './citizen-model-and-service-scenario7/citizen-scenario7.service';
import { CitizenServiceRateModel } from '../../citizen-rates/citizen-rate.model';
import { CitizenRegistrationEmissionModel } from '../citizen-scenario6/citizen-model-and-service-registration-emission/citizen-registrationEmission.model';

@Component({
  selector: 'app-citizen-scenario7',
  templateUrl: './citizen-scenario7.component.html',
  styleUrls: ['./citizen-scenario7.component.css']
})
export class CitizenScenario7Component implements OnInit {

    @Output() scenario7 = new EventEmitter<any>();
    @Output() showRate = new EventEmitter<boolean>();
    @Input() selectedServiceRate: CitizenServiceRateModel

    showData: boolean = false
    form: FormGroup;
    driver = {}  as CitizenRegistrationEmissionModel;
    showSearching: boolean = false

    constructor(
      private scenario7Service: Scenario7Service,
      private alert: UtilsService

    ) { }

    ngOnInit(): void {
      this.onInitForm()
    }


    onInitForm(){
      if(this.scenario7Service.getScenario7()!=null){
        this.showData = true
        this.form = new FormGroup({
          licenseNumber: new FormControl(this.scenario7Service.getScenario7()?.licenseNumber, Validators.required),
          name: new FormControl(this.scenario7Service.getScenario7()?.name, Validators.required),
          birthday: new FormControl(this.scenario7Service.getScenario7()?.birthday, Validators.required),
          expirationDate: new FormControl(this.scenario7Service.getScenario7()?.expirationDate,),
        });
      }else{
        this.form = new FormGroup({
          licenseNumber: new FormControl(null, Validators.required),
          name: new FormControl(null, Validators.required),
          birthday: new FormControl(null, Validators.required),
          expirationDate: new FormControl(null, ),
        });
      }
    }


    onFindDrivingLicensing(){

        if(!this.form.get('licenseNumber').value){
          return this.alert.warning("O campo Número da Carta é de preenchimento obrigatório!")
        }

        this.showSearching = true
          this.driver = {}  as CitizenRegistrationEmissionModel;

          if (this.selectedServiceRate?.code=="0021") {
            this.getDrivingLicensingFirstIssuance()
          }else{
            this.getDrivingLicensing()
          }


      }

      getDrivingLicensingFirstIssuance(){
        this.scenario7Service.findDriverDataFirstIssuance(this.form.get('licenseNumber').value).subscribe(
          (response)=>{
            if(response?.name){
              this.driver = response
              this.form.controls.name.setValue(response.name)
              this.form.controls.birthday.setValue(response.birthday)
              this.form.controls.expirationDate.setValue(response.expirationDate)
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


      getDrivingLicensing(){
        this.scenario7Service.findDriverData(this.form.get('licenseNumber').value, false).subscribe(
          (response)=>{
            if(response?.name){
              this.driver = response
              this.form.controls.name.setValue(response.name)
              this.form.controls.birthday.setValue(response.birthday)
              this.form.controls.expirationDate.setValue(response.expirationDate)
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

      this.scenario7Service.setScenario7(form)
      this.scenario7.emit(this.form.value)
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
