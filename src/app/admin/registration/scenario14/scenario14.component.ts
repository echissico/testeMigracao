import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { NuitDetails } from '../../commom/commom.model';
import { NuitService } from '../../commom/nuit.service';
import { ServiceRateModel } from '../../rates/rate.model';
import { Scenario14Model, Scenario15Model } from '../service-mode-registration/registration.model';
import { Scenario14Service } from './model-and-service-scenario14/scenario14.service';

@Component({
  selector: 'app-scenario14',
  templateUrl: './scenario14.component.html',
  styleUrls: ['./scenario14.component.css']
})
export class Scenario14Component implements OnInit {

  @Output() scenario14 = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

  docTypes = [
    {
      "code":"BI",
      "description":"BI",
    },
    {
      "code":"PASSAPORTE",
      "description":"Passaporte",
    },
  ]

  showNuitFound: boolean = true

  form: FormGroup;
  showPayment: boolean = false
  hideForm: boolean = true
  showInputMoney: boolean = false
  nuitDetails = {} as NuitDetails;
  inputMoney = 0

  constructor(
    private nuitService: NuitService,
    private utils: UtilsService,
    private scenario14Service: Scenario14Service,

  ) { }

  ngOnInit(): void {
    this.OnInitForm(this.scenario14Service.getScenario14())
  }

  OnInitForm(data: Scenario14Model){
    if(data!=null){
      this.form = new FormGroup({
        nuit: new FormControl(data.nuit),
        name: new FormControl(data.name, Validators.required),
        address: new FormControl(data.address),
        docType: new FormControl(data.docType),
        docNumber: new FormControl(data.docNumber),
        categoryCode: new FormControl(data.categoryCode, Validators.required),
      });
    }else{
      this.form = new FormGroup({
        nuit: new FormControl(null),
        name: new FormControl(null, Validators.required),
        address: new FormControl(null ),
        docType: new FormControl(null),
        docNumber: new FormControl(null),
        categoryCode: new FormControl(null, Validators.required),
      });
    }

  }

  submitToParent(){
    if(['null', null].includes(this.form.get("categoryCode").value)){
      this.utils.warning("O campo 'Categoria' é obrigatório")
      return
    }

    let form = {} as Scenario14Model
    form.address = this.form.get("address").value
    form.name = this.form.get("name").value
    form.nuit = this.form.get("nuit").value
    form.docType = this.form.get("docType").value
    form.docNumber = this.form.get("docNumber").value
    form.categoryCode = this.form.get("categoryCode").value

    if (this.form.valid) {
      this.scenario14Service.setScenario14(form)
      this.scenario14.emit(this.form.value)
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
              this.form.controls.name.setValue(this.nuitDetails?.taxpayer?.taxpayerNames);
          }else{
            this.form.controls.name.setValue(this.nuitDetails?.taxpayer?.firstName+" "+this.nuitDetails?.taxpayer?.surname);
          }
          this.form.controls.name.disable()
        },
        (error)=>{
          this.utils.showError(`Dados do NUIT ${nuit} não encontrado`)
          this.showNuitFound = false
          this.form.controls.name.enable()
        }
      )
    }else{
      this.form.controls.name.setValue(null);
    }
  }


  goBack(){
    this.showRate.emit(true)
  }


}
