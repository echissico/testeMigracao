import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { OrganicUnitServiceModel, ParameterizeModel } from '../organic-unit-servece.model';
import { OrganicUnitService } from '../organic-unit-service.service';
import { AuthService } from 'src/app/auth/auth.service';
import { Principal } from 'src/app/user/user.model';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ValidationService } from 'src/app/shared/services/validation.service';

@Component({
  selector: 'app-parameterize-service',
  templateUrl: './parameterize-service.component.html',
  styleUrls: ['./parameterize-service.component.css']
})
export class ParameterizeServiceComponent {

  parameterizeForm: FormGroup
  organicUnitServices: OrganicUnitServiceModel[] = [];
  organicUnitServiceElement = {} as OrganicUnitServiceModel
  principal = {} as Principal;
  parameterize = {} as ParameterizeModel;
  idOrganicUnitService: number = null
  time: string = null
  tax: any;
  amountString: string = null

  checkData = false
  showConfirm: boolean = false


  constructor(
    private router: Router,
    private toastrService: ToastrService,
    private organicUnitService: OrganicUnitService,
    private authService: AuthService,
    private validationService: ValidationService,

  ) { }



  ngOnInit() {

    this.principal = this.authService.getPrincipal();
    this.organicUnitService.getByOrganicUnitService(this.principal?.organicUnit?.code).subscribe(
      (response) => {
      this.organicUnitServices = response;
      console.log(response);
      },
      (error)=>{
        this.toastrService.error(error)
      }
    );

    this.onInitForm()

  }

  onInitForm(){
    this.parameterizeForm = new FormGroup({
      organicUnitServiceId: new FormControl(null, [Validators.required]),
      descriptionRate: new FormControl(null,Validators.required),
      amountRate: new FormControl(null, [Validators.required]),
      duration: new FormControl(null, [Validators.required]),
      startDate: new FormControl(null,  [Validators.required]),
      endDate: new FormControl(null,  [Validators.required]),
    });
  }

  onValidator() {
    console.log(this.parameterizeForm.get('startDate').value, this.parameterizeForm.get('endDate').value)

    if(this.parameterizeForm.get('startDate').value>this.parameterizeForm.get('endDate').value){
      this.toastrService.error("'Data Início'não pode ser supeior a 'Data Fim'")
      return
    }

    this.parameterizeForm.controls['organicUnitServiceId'].disable();
    this.parameterizeForm.controls['descriptionRate'].disable();
    this.parameterizeForm.controls['amountRate'].disable();
    this.parameterizeForm.controls['duration'].disable();
    this.parameterizeForm.controls['startDate'].disable();
    this.parameterizeForm.controls['endDate'].disable();
    this.showConfirm= true
  }

  onSubmit(){

    this.organicUnitServiceElement.id = this.parameterizeForm.get('organicUnitServiceId').value
    this.parameterize.organicUnitService = this.organicUnitServiceElement
    this.parameterize.amount = this.parameterizeForm.get('amountRate').value
    this.parameterize.currency = "MZN"
    this.parameterize.description = this.parameterizeForm.get('descriptionRate').value
    this.parameterize.endDate = this.parameterizeForm.get('endDate').value
    this.parameterize.startDate = this.parameterizeForm.get('startDate').value
    console.log(this.parameterize);

    this.organicUnitService.create(this.parameterize).subscribe(
      (response) => {
      console.log(response);
      this.toastrService.success("Serviço adicionado com sucesso")
      this.router.navigate(['admin/service/listar-parametrizar'])
    },
    (error)=>{
      console.log(error);
      this.toastrService.error("Serviço não adicionado")
    });
  }

  setTime(){
    console.log(this.time);
   if(this.time=="Indeterminado"){
    this.parameterize.endDate=null
    this.parameterize.startDate=null
    console.log(this.parameterize);
   }
  }


  formatCurrency_TaxableValue(event) {
    var uy = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'MZN' }).format(event.target.value);
    this.tax = event.target.value;
    this.amountString = uy;
  }

  onValidate(field: string) {
    return this.validationService.showValidationMessage(this.parameterizeForm, field);
  }

  getErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.parameterizeForm, field);
  }

  onBack(){
    if(this.showConfirm == true){
      this.parameterizeForm.controls['organicUnitServiceId'].enable();
      this.parameterizeForm.controls['descriptionRate'].enable();
      this.parameterizeForm.controls['amountRate'].enable();
      this.parameterizeForm.controls['duration'].enable();
      this.parameterizeForm.controls['startDate'].enable();
      this.parameterizeForm.controls['endDate'].enable();
      this.showConfirm= false
    }else{

    }
  }

  onCancel(){
    this.parameterizeForm.reset()
    this.parameterizeForm.enable()
  }

}
