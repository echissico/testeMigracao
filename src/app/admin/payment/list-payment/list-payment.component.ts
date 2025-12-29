import { AuthService } from 'src/app/security/auth.service';
import { Component, OnInit } from '@angular/core';
import { PaymentService } from '../payment.service';
import { DomSanitizer } from '@angular/platform-browser';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { PaymentModel, PaymentReportModel, PaymentRequestModel } from '../payment.model';
import { RateModel } from '../../rates/rate.model';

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
  showDownload: boolean = false;
  loading: boolean = false
  docType: number = null;
  docNumber: string;
  payments: PaymentReportModel [] = [];
  total: number  = 0;
  user: any

  constructor(
    private authService: AuthService,
    private paymentService: PaymentService,
    private sanitizer: DomSanitizer,
    private util :UtilsService
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getPrincipal()
  }

  public search(){
    this.loading = true
    this.paymentService.findByChassiAndStatus(this.docNumber, this.docType).subscribe(
      (response)=>{
        this.showResult = true
        this.payments = response.sort((a, b) => (a.paymentDate > b.paymentDate ? 1 : -1))
        console.log(response);
        this.loading = false
        if(this.payments.length==0){
          this.showResult = false
          this.util.showError("Não foi possivel localizar o processo com número do documento informado!")
        }
      },
      (error)=>{
        console.log(error);
        this.showResult = false
      this.loading = false
      }
    )
  }


  onChangeField(){
    this.showResult = false
  }

  public reportRecipt(p: PaymentReportModel) {

    let businessData = JSON.parse(p?.businessData), chassi
    let rates: RateModel [] = JSON.parse(p?.rates+"")
    console.log(rates, "r and b ", businessData );
    let rates2 = rates.map(({creationDate, activationDate,updateDate, ...rates2}) => rates2)

    businessData?.chassisNumber?chassi= businessData?.chassisNumber: chassi=null;
    businessData?.chassi?chassi= businessData?.chassisNumber: chassi=null;


    let licensePlateReport = {
      "username":"n",
      "numberPlate":businessData?.numberPlate,
      "currency":"MZN",
      "entityCode":"12315",
      "organicDescription":p.unitDescription,
      "applicant": businessData?.name,
      "nuit":businessData?.nuit,
      "chassi": chassi,
      "paymentPlatform": p?.paymentMethod,
      "transactionReference":p?.transactionReference,
      "serviceDescription":p?.serviceDescription,
      "paymentDate":p?.paymentDate,
      "total":p?.amount,
      "amount":p?.amount,
      "rates": rates2
    }



    console.log(licensePlateReport);

    this.showDownload = true
    this.paymentService.reportRecipt(licensePlateReport).subscribe(
      file => {
        const report: Blob = new Blob([file], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(report);

        // Create a link element
        const a = document.createElement('a');
        a.href = url;
        a.download = 'recibo.pdf'; // Set the desired file name
        document.body.appendChild(a); // Append the link to the body
        a.click(); // Trigger the download
        document.body.removeChild(a); // Remove the link after triggering the download
        window.URL.revokeObjectURL(url); // Clean up the URL object
        this.showDownload = false
      }
    );

  }

  clean(){
    this.docNumber = null
    this.docType = null
    this.loading = false
    this.showDownload = false
  }


}
