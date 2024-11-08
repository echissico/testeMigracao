import { Component, OnInit } from '@angular/core';
import { PaymentService } from '../payment.service';
import { DomSanitizer } from '@angular/platform-browser';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { error } from 'console';
import { PaymentModel } from '../payment.model';

@Component({
  selector: 'app-list-payment',
  templateUrl: './list-payment.component.html',
  styleUrls: ['./list-payment.component.css']
})
export class ListPaymentComponent implements OnInit {

  public moz: any; // Public
  numberPlate: string = '';
  results: string[] = [];
  public safeUrl: any;
  showResult: boolean = false;
  showPreview: boolean = false;
  loading: boolean = false
  docType: number = null;
  docNumber: string;
  payments = {} as PaymentModel;

  constructor(
    private paymentService: PaymentService,
    private sanitizer: DomSanitizer,
    private util :UtilsService
  ) {}

  ngOnInit(): void {
  }




  public search(){

    this.paymentService.findByChassiAndStatus(this.docNumber).subscribe(
      (response)=>{
        this.showResult = true
        this.payments = response
        console.log(response);
      },
      (error)=>{
        console.log(error);
        this.showResult = false
      }
    )



  }


  onChangeField(){
  }


}
