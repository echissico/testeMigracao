import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ServiceRateModel } from '../../rates/rate.model';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { NuitDetails } from '../../commom/commom.model';
import { NuitService } from '../../commom/nuit.service';
import { Scenario5Service } from './model-and-service-scenario5/scenario5.services';
import { Scenario5Model } from './model-and-service-scenario5/scenario5.model';

@Component({
  selector: 'app-scenario5',
  templateUrl: './scenario5.component.html',
  styleUrls: ['./scenario5.component.css']
})
export class Scenario5Component implements OnInit {

  @Output() scenario5 = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

  form: FormGroup
  showPayment: boolean = false
  hideForm: boolean = true
  nuitDetails = {} as NuitDetails;

  constructor(
    private nuitService: NuitService,
    private utils: UtilsService,
    private scenario5Service: Scenario5Service,
  ) { }

  ngOnInit(): void {
    this.OnInitForm(this.scenario5Service?.getScenario5())
  }


  OnInitForm(data: Scenario5Model){
    if(data!=null){
      this.form = new FormGroup({
        nuit: new FormControl(data.nuit, Validators.required),
        name: new FormControl(data.name, Validators.required),
        address: new FormControl(data.address, Validators.required),
        categoryCode: new FormControl(data.categoryCode, Validators.required),

        alvaraIssuanceRate: new FormControl(data.alvaraIssuanceRate, ),
        installationInspectionRate: new FormControl(data.installationInspectionRate, ),
        equippingRate: new FormControl(data.equippingRate,),

        transferPropertyByLicenseEndorsement: new FormControl(data.transferPropertyByLicenseEndorsement,),
        changeDesignationbyLicenseEndorsement: new FormControl(data.changeDesignationbyLicenseEndorsement,),
        changeHeadquartersLicenseEndorsement: new FormControl(data.changeHeadquartersLicenseEndorsement,),
        changeVehicleClassLicenseEndorsement: new FormControl(data.changeVehicleClassLicenseEndorsement,),

        proofCertificateLicenseIssuance: new FormControl(data.proofCertificateLicenseIssuance,),

        itinerantDrivingLessonsAuthorizationRate: new FormControl(data.itinerantDrivingLessonsAuthorizationRate,),
        permanentActivityClosedAuthorizationRate: new FormControl(data.permanentActivityClosedAuthorizationRate,),
        temporaryClosedAuthorizationRate: new FormControl(data.temporaryClosedAuthorizationRate,),
      });
    }else{
      this.form = new FormGroup({
        nuit: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
        address: new FormControl(null, Validators.required),
        categoryCode: new FormControl(null, Validators.required),

        alvaraIssuanceRate: new FormControl(false, ),
        installationInspectionRate: new FormControl(false, ),
        equippingRate: new FormControl(false,),

        transferPropertyByLicenseEndorsement: new FormControl(false,),
        changeDesignationbyLicenseEndorsement: new FormControl(false,),
        changeHeadquartersLicenseEndorsement: new FormControl(false,),
        changeVehicleClassLicenseEndorsement: new FormControl(false,),

        proofCertificateLicenseIssuance: new FormControl(false,),

        itinerantDrivingLessonsAuthorizationRate: new FormControl(false,),
        permanentActivityClosedAuthorizationRate: new FormControl(false,),
        temporaryClosedAuthorizationRate: new FormControl(false,),
      });
    }
  }

  submitToParent(){

    if( this.form.get("alvaraIssuanceRate").value==false
        && this.form.get("installationInspectionRate").value==false
        && this.form.get("equippingRate").value==false
        && this.form.get("transferPropertyByLicenseEndorsement").value==false
        && this.form.get("changeDesignationbyLicenseEndorsement").value==false
        && this.form.get("changeHeadquartersLicenseEndorsement").value==false
        && this.form.get("changeVehicleClassLicenseEndorsement").value==false
        && this.form.get("proofCertificateLicenseIssuance").value==false
        && this.form.get("itinerantDrivingLessonsAuthorizationRate").value==false
        && this.form.get("permanentActivityClosedAuthorizationRate").value==false
        && this.form.get("temporaryClosedAuthorizationRate").value==false
      ){
      this.utils.warning("Selecione uma das taxa para avançar!")
      return
    }

    let form = {} as Scenario5Model
    form.address = this.form.get("address").value
    form.alvaraIssuanceRate = this.form.get("alvaraIssuanceRate").value
    form.installationInspectionRate = this.form.get("installationInspectionRate").value
    form.equippingRate = this.form.get("equippingRate").value
    form.transferPropertyByLicenseEndorsement = this.form.get("transferPropertyByLicenseEndorsement").value
    form.changeDesignationbyLicenseEndorsement = this.form.get("changeDesignationbyLicenseEndorsement").value
    form.changeHeadquartersLicenseEndorsement = this.form.get("changeHeadquartersLicenseEndorsement").value
    form.changeVehicleClassLicenseEndorsement = this.form.get("changeVehicleClassLicenseEndorsement").value
    form.proofCertificateLicenseIssuance = this.form.get("proofCertificateLicenseIssuance").value
    form.itinerantDrivingLessonsAuthorizationRate = this.form.get("itinerantDrivingLessonsAuthorizationRate").value
    form.permanentActivityClosedAuthorizationRate = this.form.get("permanentActivityClosedAuthorizationRate").value
    form.temporaryClosedAuthorizationRate = this.form.get("temporaryClosedAuthorizationRate").value
    form.name = this.form.get("name").value
    form.nuit = this.form.get("nuit").value
    form.categoryCode = this.form.get("categoryCode").value

    if (this.form.valid) {
      this.scenario5Service.setScenario5(form)
      this.scenario5.emit(form)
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
          console.log(response);

          if(Number(nuit.substring(0,1))>=4){
            this.form.controls.name.setValue(this.nuitDetails?.taxpayer?.taxpayerNames);
          }else{
            this.form.controls.name.setValue(this.nuitDetails?.taxpayer?.firstName+" "+this.nuitDetails?.taxpayer?.surname);
          }
        },
        (error)=>{
          this.utils.showError(`Dados do NUIT ${nuit} não encontrado`)
        }
      )
    }else{
      this.form.controls.name.setValue(null);
      this.form.controls.address.setValue(null);
     }
  }


  goBack(){
    this.showRate.emit(true)
  }

}
