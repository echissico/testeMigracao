import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/security/auth.service';
import { AppointmentService } from '../appointment.service';
import { AppointmentListModel, SaonAppointmentResponseModel, SaonServiceModel } from '../appointment.model';
import { PagerService } from 'src/app/shared/pager/pager.service';
import { PayerModel } from 'src/app/admin/payment/payment.model';
import { RateService } from 'src/app/admin/rates/rates.service';
import { RateModel } from 'src/app/admin/rates/rate.model';
import { UtilsService } from 'src/app/shared/services/utils.service';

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

  service: any = null;
  user: any;
  serviceList: string [] = [];
  statusList: string [] = [];
  rates: RateModel[] = [];
  appointmentList: AppointmentListModel [] = [];
  showResult: boolean = false;
  showPayment: boolean = false;
  organicCode: string;

  searchValue: any;
  searchType: string = null;
  payer = {} as PayerModel
  appointment = {} as SaonAppointmentResponseModel;



  constructor(
    private authservice: AuthService,
    private appointmentService: AppointmentService,
    private rateService: RateService,
    public pagerService: PagerService,
    private util: UtilsService,
  ) { }

  ngAfterViewInit() {
    setTimeout(() => this.getAppointmentList());
  }

  ngOnInit(): void {
    this.user = this.authservice.getPrincipal();
    this.payer.documentNumber = this.user.username;
    this.payer.documentType = 'DRIVER_LICENSE';
  }

  getAppointmentList(){
    this.user?.accessProfileCode=='CID'?this.searchAppointments():null;
  }

  searchAppointments() {
   const searchValue =  this.user?.accessProfileCode=='CID'?this.user?.username:this.searchValue;
    this.appointmentService.getAppointmentList(searchValue).subscribe({
      next: (response) => {
        this.appointmentList = response;

        response.length==0?this.util.showError("Nenhum agendamento encontrado!") : null;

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
        this.util.showError("Nenhum agendamento encontrado! "+ err)
      }
    });
  }

  pay(serviceCode: string, organicCode: string, appointment: SaonAppointmentResponseModel) {
    this.organicCode = organicCode;
    this.appointment = appointment;

    this.rateService.getRateServicesBycode(serviceCode).subscribe(
      response=>{
        this.rates = response?.categories[0]?.rates
        this.showPayment = true;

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
