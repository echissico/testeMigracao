import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/auth/auth.service';
import { OrganicUnitServiceModel, ParameterizeModel } from 'src/app/organic-unit-service/organic-unit-servece.model';
import { OrganicUnitService } from 'src/app/organic-unit-service/organic-unit-service.service';
import { ApplicantETMModel, NuitModel } from 'src/app/statistical-information/models/nuit.model';
import { NuitService } from 'src/app/statistical-information/services/nuit.service';
import { Principal } from 'src/app/user/user.model';
import { PaymentService } from '../payment.service';
import { PaymentModel } from '../payment.model';

@Component({
  selector: 'app-add-payment',
  templateUrl: './add-payment.component.html',
  styleUrls: ['./add-payment.component.css']
})
export class AddPaymentComponent {

  principal = {} as Principal;
  parameterize = {} as ParameterizeModel;
  parameterizes: ParameterizeModel[] = [];
  public idOrganicUnitService: number = null
  nuit: number = null
  applicant = {} as ApplicantETMModel
  payment = {} as PaymentModel


  inputMpesa: boolean = false;
  inputMkesh: boolean = false;
  inputEmola: boolean = false;
  inputCard: boolean = false;
  showPayed: boolean = false;
  showPayedErro: boolean = false;


  constructor(
    private router: Router,
    private toastrService: ToastrService,
    private organicUnitService: OrganicUnitService,
    private authService: AuthService,
    private nuitService: NuitService,
    private paymentService: PaymentService
  ) { }

  ngOnInit() {
    this.principal = this.authService.getPrincipal();

    this.organicUnitService.getByOrganicUnitAndConformance(this.principal.organicUnit.code,"APPROVED").subscribe((response) => {
      this.parameterizes = response;
      console.log(response);
    });

  }

  getService(service: any){
    console.log(service.target.value);

    if(Number(service?.target?.value)){
      let  p = this.parameterizes.filter(p=>p.id==service.target.value)
      this.parameterize = p[0]
      console.log(p);
    }else{
      this.parameterize = {} as ParameterizeModel
    }


  }

  paymentByMpesa(){
    this.payment.nuit = this.nuit+""
    this.payment.amount = this.parameterize.amount
    this.payment.payerIdentificationNumber = this.nuit+""
    this.payment.payerIdentificationType = "NUIT"
    this.payment.amount = this.parameterize.amount
    console.log(this.payment);
    this.paymentService.paymentMpesa(this.payment).subscribe(
      (response)=>{
        console.log(response);
        if(response.paymentStateDescription=="PAGO"){
          this.toastrService.success("Pagamento Efectuado com sucesso")
         this.showPaymentsSucess()
        }else{
          this.showPaymentsSucessErro()
        }
      },
      (error)=>{
        console.log(error);
        this.showPaymentsSucessErro()
      }
    )

  }

  public showInputMpesa() {
    this.inputMpesa = true;
    this.inputMkesh = false;
    this.inputEmola = false;
    this.inputCard = false;
  }

  showPaymentsSucess(){
    this.showPayed = true
    this.showPayedErro = false
    this.inputMpesa = false
  }

  showPaymentsSucessErro(){
    this.showPayedErro = true
    this.showPayed = false
    this.inputMpesa = false
  }

  newPayment(){
    this.inputMpesa = false;
    this.inputMkesh = false;
    this.inputEmola = false;
    this.inputCard = false;
    this.showPayed = false;
    this.showPayedErro = false;
    this.idOrganicUnitService = null
    this.nuit = null
    this.applicant = {} as ApplicantETMModel
    this.payment = {} as PaymentModel
  }

  searchNuit(){
    if( (this.nuit+"").length==9){
      this.nuitService.getNuitELement(this.nuit).subscribe(
        (response)=>{
          console.log(response);
          this.applicant = response
          response==null?this.toastrService.warning("Recurso não encontrado"):null;
        },
        (error)=>{
          this.toastrService.error("Erro", error)
        }
      )
    }
    }


}
