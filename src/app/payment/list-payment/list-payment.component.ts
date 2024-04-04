import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/auth/auth.service';
import { OrganicUnitService } from 'src/app/organic-unit-service/organic-unit-service.service';
import { NuitService } from 'src/app/statistical-information/services/nuit.service';
import { PaymentService } from '../payment.service';
import { PaymentModel } from '../payment.model';
import { ApplicantETMModel } from 'src/app/statistical-information/models/nuit.model';
import { Principal } from 'src/app/user/user.model';
import { PagerService } from 'src/app/shared/pager/pager.service';

@Component({
  selector: 'app-list-payment',
  templateUrl: './list-payment.component.html',
  styleUrls: ['./list-payment.component.css']
})
export class ListPaymentComponent {


  principal = {} as Principal;
  payment = {} as PaymentModel
  payments: PaymentModel [] = []
  nuit: number = null
  searchFilter: string = ""

  inputMpesa: boolean = false;
  inputMkesh: boolean = false;
  inputEmola: boolean = false;
  inputCard: boolean = false;
  showPayed: boolean = false;
  showPayedErro: boolean = false;
  showResult: boolean = false
  showSearchButton: boolean = false;

  startDate: Date
  endDate: Date



  constructor(
    private router: Router,
    private toastrService: ToastrService,
    public pagerService: PagerService,
    private organicUnitService: OrganicUnitService,
    private authService: AuthService,
    private paymentService: PaymentService
  ) { }

  ngOnInit() {
    this.principal = this.authService.getPrincipal();

    this.pagerService.pagedItems = []

    this.paymentService.getAllPayment().subscribe(
      (response)=>{
        this.payments = response
        this.pagerService.setItems(this.payments)
        console.log(this.pagerService.allItems);
      },
      (error)=>{
        console.log(error);

      }
    )

  }


  readyToSearch(s: any){
    console.log(s?.target.value);
    if(this.endDate || this.startDate  || this.nuit){

            if(this.startDate>this.endDate && (this.endDate!=null || this.endDate!=undefined)){
                this.toastrService.error("A data fim não pode ser inferior a data ínicio");
                 this.showSearchButton=false
            }else{
              this.showSearchButton = true
            }

    }else{
      this.showSearchButton = false
    }
  }


}
