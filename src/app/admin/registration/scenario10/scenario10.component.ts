import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ServiceRateModel } from '../../rates/rate.model';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { NuitDetails } from '../../commom/commom.model';
import { NuitService } from '../../commom/nuit.service';
import { RegistrationLicensePlateModel } from '../scenario1/model-and-service/registrationLicensePlate.model';
import { RegistrationLicensePlateService } from '../scenario1/model-and-service/registrationLicensePlate.services';
import { Scenario10Service } from './model-and-service-scenario10/scenario10.service';

@Component({
  selector: 'app-scenario10',
  templateUrl: './scenario10.component.html',
  styleUrls: ['./scenario10.component.css']
})
export class Scenario10Component implements OnInit {

    @Output() scenario10 = new EventEmitter<any>();
    @Output() showRate = new EventEmitter<boolean>();
    @Input() selectedServiceRate: ServiceRateModel

    form: FormGroup;
    showPayment: boolean = false
    hideForm: boolean = true
    showInputMoney: boolean = false
    nuitDetails = {} as NuitDetails;
    inputMoney = 0

    constructor(
      private nuitService: NuitService,
      private utils: UtilsService,
      private scenario10Service: Scenario10Service,

    ) { }

    ngOnInit(): void {
      console.log(this.scenario10Service.getScenario10());

      this.OnInitForm(this.scenario10Service.getScenario10())
    }

    OnInitForm(data: RegistrationLicensePlateModel){
      if(data!=null){
        let l = data
        this.form = new FormGroup({
          nuit: new FormControl(l.nuit, Validators.required),
          name: new FormControl(l.name, Validators.required),
          address: new FormControl(l.address, Validators.required),
          entityType: new FormControl(l.entityType, Validators.required),
          categoryCode: new FormControl(l.categoryCode),
          amount: new FormControl(l.amount, [ Validators.pattern(/^\d+(\.\d{1,2})?$/)]),
          salaryQuantity: new FormControl(l.salaryQuantity, [ Validators.pattern(/^\d+(\.\d{1,2})?$/)]),
          wageMinimum: new FormControl(this.selectedServiceRate.categories[0]?.rates[0]?.amount, [ Validators.pattern(/^\d+(\.\d{1,2})?$/)]),

        });
        this.scenario10Service.getScenario10().amount?this.showInputMoney=true:this.showInputMoney=false
      }else{
        this.form = new FormGroup({
          nuit: new FormControl(null, Validators.required),
          name: new FormControl(null, Validators.required),
          address: new FormControl(null, Validators.required),
          entityType: new FormControl(null, Validators.required),
          categoryCode: new FormControl(null),
          amount: new FormControl(null,[ Validators.pattern(/^\d+(\.\d{1,2})?$/)]),
          salaryQuantity: new FormControl(null,[ Validators.pattern(/^\d+(\.\d{1,2})?$/)]),
          wageMinimum: new FormControl(this.selectedServiceRate.categories[0]?.rates[0]?.amount,[ Validators.pattern(/^\d+(\.\d{1,2})?$/)]),

        });
      }
    }

    submitToParent(){

      if((this.form.get("categoryCode").value=="00180005" && !this.form.get("amount").value) ||
        (this.form.get("categoryCode").value=="00180006" && !this.form.get("amount").value)){
          this.utils.warning("Campo valor é obrigatório")
          return
      }

      if(this.selectedServiceRate.code=="0028" && !this.form.get("amount").value){
        this.utils.warning("Campo valor é obrigatório")
        return
      }

      if((this.selectedServiceRate.code=="0018" || this.selectedServiceRate.code=="0024" ) &&
            (this.form.get("categoryCode").value==null || this.form.get("categoryCode").value=='null')){
        this.utils.warning("Campo 'Categoria' é obrigatório")
        return
      }

      if(this.selectedServiceRate.code=="0022" && (this.form.get("salaryQuantity").value==null || this.form.get("salaryQuantity").value==0)){
        this.utils.warning("Campo 'Quantidade de Salários Mínimos' é obrigatório")
        return
      }


      let form = {} as RegistrationLicensePlateModel
      form.address = this.form.get("address").value
      form.categoryCode = this.form.get("categoryCode").value
      form.name = this.form.get("name").value
      form.nuit = this.form.get("nuit").value
      form.entityType = this.form.get("entityType").value
      form.amount = this.form.get("amount").value

      if (this.form.valid) {
        this.scenario10Service.setScenario10(this.form.value)
        this.scenario10.emit(this.form.value)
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

    calMoney($event){
      console.log($event.target.value);

      if($event.target.value=="00180005" || $event.target.value=="00180006"){
        this.showInputMoney = true
      }else{
        this.showInputMoney = false
        this.form.controls['amount'].setValue(null);
      }
    }

    goBack(){
      this.showRate.emit(true)
    }


}
