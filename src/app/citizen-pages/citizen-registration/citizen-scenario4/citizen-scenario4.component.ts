import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
// import { NuitService } from '../../commom/nuit.service';
import { Scenario4Service } from './citizen-model-and-service-scenario4/citizen-scenario4.services';
// import { NuitDetails } from '../../commom/commom.model';
import { CitizenScenario4Model } from './citizen-model-and-service-scenario4/citizen-scenario4.model';
// import { RateModel, ServiceRateModel } from '../../rates/rate.model';
// import { RateService } from '../../rates/rates.service';
import { NuitDetails } from 'src/app/admin/commom/commom.model';
import { NuitService } from 'src/app/admin/commom/nuit.service';
import { RateModel, ServiceRateModel } from 'src/app/admin/rates/rate.model';
import { RateService } from 'src/app/admin/rates/rates.service';

@Component({
  selector: 'app-citizen-scenario4',
  templateUrl: './citizen-scenario4.component.html',
  styleUrls: ['./citizen-scenario4.component.css']
})
export class CitizenScenario4Component implements OnInit {

  displacementTypeList: RateModel [] = []

  @Output() scenario4 = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

  form: FormGroup
  showPayment: boolean = false
  hideForm: boolean = true
  nuitDetails = {} as NuitDetails;

  constructor(
    private nuitService: NuitService,
    private utils: UtilsService,
    private scenario4Service: Scenario4Service,
    private rateService: RateService,
  ) { }

  ngOnInit(): void {
    this.displacementTypeList =  this.rateService?.getRate()?.categories[0]?.rates
    console.log('Displacement Type List:', this.displacementTypeList);

    this.OnInitForm(this.scenario4Service.getScenario4())
  }

  OnInitForm(data: CitizenScenario4Model){
    if(data!=null){
      this.form = new FormGroup({
        nuit: new FormControl(data.nuit, Validators.required),
        name: new FormControl(data.name, Validators.required),
        address: new FormControl(data.address, Validators.required),
        entityType: new FormControl(data.entityType, Validators.required),
        displacementType: new FormControl(data.displacementType, Validators.required),
        days: new FormControl(data.days, [Validators.required, Validators.min(1), Validators.pattern(/^[1-9]\d*$/) ]),
        technicianNumber: new FormControl(data.technicianNumber, [Validators.required, Validators.min(1), Validators.pattern(/^[1-9]\d*$/) ]),
        amount: new FormControl(data.amount),
      });
    }else{
      this.form = new FormGroup({
        nuit: new FormControl(null, Validators.required),
        name: new FormControl(null, Validators.required),
        address: new FormControl(null, Validators.required),
        entityType: new FormControl(null, Validators.required),
        displacementType: new FormControl(0, Validators.required),
        days: new FormControl(null,  [Validators.required, Validators.min(1), Validators.pattern(/^[1-9]\d*$/) ]),
        technicianNumber: new FormControl(null,  [Validators.required, Validators.min(1), Validators.pattern(/^[1-9]\d*$/) ]),
        amount: new FormControl(null, Validators.required),
      });
    }
  }

  submitToParent(){

    if( this.form.get("displacementType").value==0){
      this.utils.warning("O campo 'Tipo de Deslocação' deve ser preenchido")
      return
    }

    let form = {} as CitizenScenario4Model
    form.address = this.form.get("address").value
    form.displacementType = this.form.get("displacementType").value
    form.days = this.form.get("days").value
    form.technicianNumber = this.form.get("technicianNumber").value
    form.name = this.form.get("name").value
    form.nuit = this.form.get("nuit").value
    form.entityType = this.form.get("entityType").value
    form.amount = this.form.get("amount").value

    if (this.form.valid) {
      this.scenario4Service.setScenario4(form)
      this.scenario4.emit(form)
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

  payable(){
    let displacementType =   this.form.get('displacementType').value? this.form.get('displacementType').value:1
    let technicianNumber = this.form.get('technicianNumber').value?this.form.get('technicianNumber').value:1
    let days = this.form.get('days').value?this.form.get('days').value:1
    this.form.controls.amount.setValue(displacementType * technicianNumber * days);
  }

  goBack(){
    this.showRate.emit(true)
  }

}
