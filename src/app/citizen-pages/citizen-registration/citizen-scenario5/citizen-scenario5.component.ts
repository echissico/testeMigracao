import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
// import { NuitDetails } from '../../commom/commom.model';
// import { NuitService } from '../../commom/nuit.service';
import { CitizenScenario5Service } from './citizen-model-and-service-scenario5/citizen-scenario5.services';
import { CitizenScenario5Model } from './citizen-model-and-service-scenario5/citizen-scenario5.model';
import { NuitDetails } from 'src/app/admin/commom/commom.model';
import { NuitService } from 'src/app/admin/commom/nuit.service';
import { CitizenServiceRateModel } from '../../citizen-rates/citizen-rate.model';

@Component({
  selector: 'app-citizen-scenario5',
  templateUrl: './citizen-scenario5.component.html',
  styleUrls: ['./citizen-scenario5.component.css']
})
export class CitizenScenario5Component implements OnInit {

  @Output() scenario5 = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: CitizenServiceRateModel

  form: FormGroup
  showPayment: boolean = false
  hideForm: boolean = true
  nuitDetails = {} as NuitDetails;

  constructor(
    private nuitService: NuitService,
    private utils: UtilsService,
    private scenario5Service: CitizenScenario5Service,
  ) { }

  ngOnInit(): void {
    this.OnInitForm(this.scenario5Service?.getScenario5())
  }



  OnInitForm(data: CitizenScenario5Model){
    if(data!=null){
      this.form = new FormGroup({
        nuit: new FormControl(data.nuit, Validators.required),
        name: new FormControl(data.name, Validators.required),
        address: new FormControl(data.address, Validators.required),
        alvaraIssuanceRate: new FormControl(data.alvaraIssuanceRate, ),
        installationInspectionRate: new FormControl(data.installationInspectionRate, ),
        equippingRate: new FormControl(data.equippingRate,),
      });
    }else{
      this.form = new FormGroup({
        nuit: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
        address: new FormControl(null, Validators.required),
        alvaraIssuanceRate: new FormControl(false, ),
        installationInspectionRate: new FormControl(false, ),
        equippingRate: new FormControl(false,),
      });
    }
  }

  submitToParent(){

    if( this.form.get("alvaraIssuanceRate").value==false && this.form.get("installationInspectionRate").value==false
        && this.form.get("equippingRate").value==false){
      this.utils.warning("Selecione uma das taxa para avançar!")
      return
    }

    let form = {} as CitizenScenario5Model
    form.address = this.form.get("address").value
    form.alvaraIssuanceRate = this.form.get("alvaraIssuanceRate").value
    form.installationInspectionRate = this.form.get("installationInspectionRate").value
    form.equippingRate = this.form.get("equippingRate").value
    form.name = this.form.get("name").value
    form.nuit = this.form.get("nuit").value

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
