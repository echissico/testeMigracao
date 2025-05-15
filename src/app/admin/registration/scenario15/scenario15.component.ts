import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { NuitDetails } from '../../commom/commom.model';
import { NuitService } from '../../commom/nuit.service';
import { ServiceRateModel } from '../../rates/rate.model';
import { Scenario15Service } from './model-and-service-scenario15/scenario15.service';
import { Scenario15Model } from '../service-mode-registration/registration.model';

@Component({
  selector: 'app-scenario15',
  templateUrl: './scenario15.component.html',
  styleUrls: ['./scenario15.component.css']
})
export class Scenario15Component implements OnInit {


  @Output() scenario15 = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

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
    private scenario15Service: Scenario15Service,

  ) { }

  ngOnInit(): void {
    this.OnInitForm(this.scenario15Service.getScenario15())
  }

  OnInitForm(data: Scenario15Model){
    if(data!=null){
      let l = data
      this.form = new FormGroup({
        nuit: new FormControl(l.nuit),
        name: new FormControl(l.name, Validators.required),
        address: new FormControl(l.address, Validators.required),
        businessLicenseNumber: new FormControl(l.businessLicenseNumber),
        categoryCode: new FormControl(l.categoryCode, Validators.required),
      });
    }else{
      this.form = new FormGroup({
        nuit: new FormControl(null),
        name: new FormControl(null, Validators.required),
        address: new FormControl(null, Validators.required),
        businessLicenseNumber: new FormControl(null),
        categoryCode: new FormControl(null, Validators.required),
      });
    }

  }

  submitToParent(){
    if(['null', null].includes(this.form.get("categoryCode").value)){
      this.utils.warning("O campo 'Categoria' é obrigatório")
      return
    }

    let form = {} as Scenario15Model
    form.address = this.form.get("address").value
    form.name = this.form.get("name").value
    form.nuit = this.form.get("nuit").value
    form.businessLicenseNumber = this.form.get("businessLicenseNumber").value
    form.categoryCode = this.form.get("categoryCode").value

    if (this.form.valid) {
      this.scenario15Service.setScenario15(form)
      this.scenario15.emit(this.form.value)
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
