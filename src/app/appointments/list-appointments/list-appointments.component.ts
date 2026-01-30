import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/security/auth.service';
import { AppointmentService } from '../appointment.service';
import { AppointmentListModel } from '../appointment.model';
import { PagerService } from 'src/app/shared/pager/pager.service';

@Component({
  selector: 'app-list-appointments',
  templateUrl: './list-appointments.component.html',
  styleUrls: ['./list-appointments.component.css']
})
export class ListAppointmentsComponent implements OnInit {

  onChangeField(arg0: any) {
  throw new Error('Method not implemented.');
  }

  public searchFilter: string = '';

  service: any;
  user: any;
  serviceList: string [] = [];
  statusList: string [] = [];
  showResult: boolean = false;
  appointmentList: AppointmentListModel [] = [];
  searchValue: any;
  searchType: string = null;

  constructor(
    private authservice: AuthService,
    private appointmentService: AppointmentService,
    public pagerService: PagerService,
  ) { }

  ngAfterViewInit() {
    setTimeout(() => this.getAppointmentList());
  }

  ngOnInit(): void {
    this.user = this.authservice.getPrincipal();
  }

  getAppointmentList(){
    this.user?.accessProfileCode=='CID'?this.searchAppointments():null;
  }

  searchAppointments() {
   const searchValue =  this.user?.accessProfileCode=='CID'?this.user?.username:this.searchValue;
    this.appointmentService.getAppointmentList(searchValue).subscribe({
      next: (response) => {
        this.appointmentList = response;
        response.forEach(appointment => {
          appointment.statusPayment = appointment?.statusPayment=="PROCESSED"?"PAGO":"NÃO PAGO";
          appointment.status = appointment?.statusPayment=="CONFIRMED"?"CONFIRMADO":"NÃO CONFIRMADO";
        })
        //add element on service status list
        response.forEach(appointment => {
          if (!this.serviceList.includes(appointment?.service)) {
            this.serviceList.push(appointment?.service);
            this.pagerService.setItems(this.appointmentList)
            this.pagerService.pageItems = 5;
            this.pagerService.setPage(1);
          }
          if (!this.statusList.includes(appointment?.statusPayment)) {
            this.statusList.push(appointment?.statusPayment);
          }
        });
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  reportRecipt(transactionReference: string ) {

    let invoiceRequest = {
      "username":null,
      "numberPlate":null,
      "currency":null,
      "entityCode":null,
      "organicDescription":null,
      "applicant":null,
      "nuit": null,
      "chassi": '',
      "paymentPlatform":  null,
      "transactionReference":transactionReference,
      "serviceDescription":null ,
      "paymentDate":null,
      "total":null,
      "amount":null,
      "rates": null
    }

    this.appointmentService.appointmentReportByTransactionReference(invoiceRequest).subscribe(
      file => {
        const report: Blob = new Blob([file], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(report);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'recibo.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    );
  }

}
