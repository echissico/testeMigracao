import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { RegistrationOwnerService } from './registration-owner-model-service/registration-owner.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { RateModel, ServiceRateModel } from '../../rates/rate.model';
import { RateService } from '../../rates/rates.service';
import { ServiceCodeEnum } from '../service-mode-registration/registration.enum';

@Component({
  selector: 'app-scenario2',
  templateUrl: './registration-owner.component.html',
  styleUrls: ['./registration-owner.component.css']
})
export class RegistrationOwnerComponent implements OnInit {

  @Output() registrationOwner = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

  showOwner: boolean = false;
  carFound: boolean = false;
  form: FormGroup;
  obj: any
  serviceRates = {} as ServiceRateModel
  rate: RateModel;

  constructor(
    private registrationOwnerService: RegistrationOwnerService,
    private utils: UtilsService,
    private rateService: RateService
  ) { }

  ngOnInit(): void {
    this.onInitForm()
    this.shouldFindRate() && this.findRateBycode()
  }

  public shouldFindRate(): boolean {
    return this.selectedServiceRate.code == ServiceCodeEnum.TAXA_FIXACAO_LOTACAO;
  }

  onInitForm(){
    if(this.registrationOwnerService.getRegistrationOwner()!=null){
      let owner = this.registrationOwnerService.getRegistrationOwner()

      if(this.registrationOwnerService.getRegistrationOwner()?.categoryCode!=null &&
        this.selectedServiceRate?.code==this.registrationOwnerService.getRegistrationOwner()?.categoryCode.substring(0,4)){
        owner.category = this.registrationOwnerService.getRegistrationOwner()?.categoryCode
      }else{
        owner.category = null
      }
      this.form = new FormGroup({
        numberPlate: new FormControl(owner?.numberPlate, Validators.required),
        chassisNumber: new FormControl(owner?.chassisNumber, Validators.required),
        brand: new FormControl(owner?.brand, ),
        model: new FormControl(owner?.model, ),
        owner: new FormControl(null),
        licenseYear: new FormControl(this.registrationOwnerService.getRegistrationOwner()?.licenseYear, [Validators.min(1111), Validators.max(9999), Validators.pattern(/^\d{4}$/) ]),
        categoryCode: new FormControl(owner?.category),
        CapacityFixingRate: new FormControl(this.registrationOwnerService.getRegistrationOwner()?.CapacityFixingRate),
        CapacityFixingRateDescription: new FormControl(this.registrationOwnerService.getRegistrationOwner()?.CapacityFixingRateDescription),
        CapacityFixingRateAmount: new FormControl(this.registrationOwnerService.getRegistrationOwner()?.CapacityFixingRateAmount),
      });
    }else{
      this.form = new FormGroup({
        numberPlate: new FormControl(null, Validators.required),
        chassisNumber: new FormControl(null, Validators.required),
        brand: new FormControl(null, ),
        model: new FormControl(null, ),
        owner: new FormControl(null),
        licenseYear: new FormControl(null, [Validators.min(1111), Validators.max(9999), Validators.pattern(/^\d{4}$/)]),
        categoryCode: new FormControl(null),
        CapacityFixingRate: new FormControl(null),
        CapacityFixingRateDescription: new FormControl(null),
        CapacityFixingRateAmount: new FormControl(null),
      });
    }

  }


  onFindCar() {
    if(!this.form.value.numberPlate){
      this.utils.warning("Preencha o campo 'Matrícula'!")
      return
    }
    let numberPlate = this.form.value.numberPlate;
    this.registrationOwnerService.getCarByNumberPlate(numberPlate).subscribe({
      next: (data) => {
        this.form.controls['numberPlate'].setValue(data?.car?.numberPlate);
        this.form.controls['chassisNumber'].setValue(data.car?.chassisNumber);
        this.form.controls['brand'].setValue(data?.car?.brand);
        this.form.controls['model'].setValue(data?.car?.model);

        this.obj = this.form.value
        this.disableFielad()

        this.carFound = true;
        this.showOwner = false;
      },
      error: (err) => {
        this.carFound = false;
        this.showOwner = true;
        this.obj = null
        Object.keys(this.form.controls).forEach(field => {
          if(field !== 'numberPlate')
            this.form.get(field).setValue('');
            this.form.get(field).enable();
        });
      }
    });

  }

  onSelectedBookletReplacement(){
    if(this.form.get("CapacityFixingRate").value==true){
      this.form.patchValue({
        CapacityFixingRateDescription: this.rate?.description,
        CapacityFixingRateAmount: this.rate?.amount,
      })
    }else{
      this.form.patchValue({
        CapacityFixingRateDescription: null,
        CapacityFixingRateAmount: null,
      })
    }
  }


  submitToParent(){

    if(['null', null].includes(this.form.get("categoryCode").value) && ['0013', '0029'].includes(this.selectedServiceRate?.code)){
      this.utils.warning("O campo 'Categoria' é obrigatório")
      return
    }

    this.form.enable()

    this.registrationOwnerService.removeRegistrationOwner()
    if(this.obj==null){
      this.registrationOwnerService.setRegistrationOwner(this.form.value)
    }else{
      this.registrationOwnerService.setRegistrationOwner(this.form.value)
    }

    this.disableFielad()

    if (this.form.valid) {
      console.log(this.registrationOwnerService.getRegistrationOwner(), "aaa");
      this.registrationOwner.emit(this.registrationOwnerService.getRegistrationOwner())
    } else {
      this.utils.showError("Por favor, Preencha devidamente o formulário")
      console.log(this.form.errors);
    }
  }

  goBack(){
    this.showRate.emit(true)
  }

  disableFielad(){
    Object.keys(this.form.controls).forEach(field => {
      if(field !== 'numberPlate' && field !== 'categoryCode' && field !== 'licenseYear' && field !== 'CapacityFixingRate')
        this.form.get(field).disable();
    });
  }

  findRateBycode(){
    this.rateService.getRateServicesBycode("0003").subscribe(
      (response)=>{
        this.serviceRates = response
        this.rate = this.serviceRates?.categories[0]?.rates[0]
        console.log("finding rate");
      },
      (error)=>{
        console.log(error);
        this.utils.showError(error)
      }
    )
  }

}
