import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DelegationModel, SaonAppointmentResponseModel, SaonLocationModel, SaonServiceModel } from '../appointment.model';
import { AppointmentService } from './../appointment.service';
import { Component, OnInit } from '@angular/core';
import { formatDate } from '@angular/common';
import { AuthService } from 'src/app/security/auth.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { RateService } from 'src/app/admin/rates/rates.service';
import { RateModel } from 'src/app/admin/rates/rate.model';
import { PayerModel } from 'src/app/admin/payment/payment.model';
import { MoztisDriverLicenseService } from 'src/app/admin/driving-license/model-and-services/moztis-driver-license.service';
import { DrivingLicenseDocTypeList, MoztisDriverDTO } from 'src/app/admin/driving-license/model-and-services/moztis-driving-license.model';
import DateHolidays from 'date-holidays';
import flatpickr from 'flatpickr';

@Component({
  selector: 'app-add-appointments',
  templateUrl: './add-appointments.component.html',
  styleUrls: ['./add-appointments.component.css']
})
export class AddAppointmentsComponent implements OnInit {

  appointmentForm: FormGroup;
  serviceList: SaonServiceModel[] = [];
  delegation = {} as DelegationModel;
  delegationList: DelegationModel[];
  locationList: SaonLocationModel [];

  now = new Date();
  todayDate: string;
  slotOfTime: String[];
  principal: any;
  appointment: SaonAppointmentResponseModel;
  payer = {} as PayerModel

  showSubmit: boolean = false;
  showPayment: boolean = false;
  rateCode: string;
  rates: RateModel[] = [];
  moztisDriverDTO = {} as MoztisDriverDTO;
  blockedDatesList: String[];

    // Datas bloqueadas
    blockedDates: Date[] = [
      new Date(2026, 1, 5),
      new Date(2026, 1, 10),
      new Date(2026, 1, 15)
    ];

    // Configuração do datepicker
    bsConfig = {
      dateInputFormat: 'DD/MM/YYYY',
      showWeekNumbers: false,
      isAnimated: true,
      datesDisabled: this.blockedDates
    };


  constructor(
    private appointmentService: AppointmentService,
    private rateService: RateService,
    private util: UtilsService,
    private authservice: AuthService,
    private moztisDriverLicenseService: MoztisDriverLicenseService
  ) {
    this.todayDate = formatDate(this.now, 'yyyy-MM-dd', 'en-US');
    this.principal = this.authservice.getPrincipal();
  }

  ngAfterViewInit() {
    // resolve o erro do ExpressionChangedAfterItHasBeenCheckedError
    setTimeout(() => this.getService());
    // flatpickr('#selectedDate', {
    //   disable: [
    //     '2026-02-05',
    //     '2026-02-10',
    //     '2026-02-15'
    //   ],
    //   dateFormat: 'Y-m-d'
    // });
  }


  ngOnInit(): void {
    this.initForm();
    this.payer.documentNumber = this.principal.username;
    this.payer.documentType = 'DRIVER_LICENSE';
  }

  getService(){
    this.appointmentService.getService('0039').subscribe(
      response => {
      const exists = this.serviceList.some(s => s.code === response.code);
      if (!exists) {
        this.serviceList.push(response);
        this.rateCode = response.code;
      }
    });

    const docTypeCode = DrivingLicenseDocTypeList
      .find(docType => docType.label === 'Carta de Condução')
      ?.code;

    this.moztisDriverLicenseService.findByDriverLicenseNumber(this.principal?.username, docTypeCode).subscribe(
      response => {
        this.moztisDriverDTO = response;
        if(response?.suspension?.suspensionStatus=="Suspenso"){
          this.showSubmit=true
        }
      });
  }

  getDelegation(serviceCode: string){
    this.appointmentService.getDelegations(serviceCode).subscribe(response => {
      this.delegationList = response
      this.appointmentForm.get('delegationCode').enable();
    },
    error => {
      this.appointmentForm.get('delegationCode').disable();
    });

    this.rateService.getRateServicesBycode(serviceCode).subscribe(
      response=>{
        this.rates = response?.categories[0]?.rates
      });
  }

  getLocation(delegationCode: string){
      this.appointmentService.getLocation(delegationCode).subscribe(response => {
      this.locationList = response
      this.appointmentForm.get('locationCode').enable();
    },
    error => {
      this.appointmentForm.get('locationCode').disable();
    });
  }

  enableSelectedDate(){
    if  (this.appointmentForm.get('serviceCode').valid &&
      this.appointmentForm.get('delegationCode').valid &&
      this.appointmentForm.get('locationCode').valid
    ) {
      this.appointmentForm.get('selectedDate').enable();
    }else {
      this.appointmentForm.get('selectedDate').disable();
      this.appointmentForm.get('selectedDate').setValue(null);
    }
  }


  getSlotOfTime(){
    this.appointmentService.getWeekendBlockedDates(
      this.appointmentForm.get("serviceCode").value,
      this.appointmentForm.get("delegationCode").value,
    ).subscribe(response => {
      this.blockedDatesList = response
      console.log(this.blockedDatesList);

      const exists = this.blockedDatesList.some((date: string) => {
        return new Date(date).toISOString().split('T')[0] === this.appointmentForm.get("selectedDate").value;
      });

      if (exists) {
        this.appointmentForm.get('selectedTime').disable();
        this.appointmentForm.get('selectedTime').setValue(null);
        this.util.warning('Data selecionada não está disponível!');
        return;
      }
    });

    this.appointmentService.getAvailableSlots(
      this.appointmentForm.get("serviceCode").value,
      this.appointmentForm.get("locationCode").value,
      this.appointmentForm.get("selectedDate").value
    ).subscribe(response => {
      this.slotOfTime = response
      this.appointmentForm.get('selectedTime').enable();
    },
    error => {
      this.appointmentForm.get('selectedTime').disable();
      this.appointmentForm.get('selectedTime').setValue(null);
    });


  }

  showSubmitMethod(s: string){
    if (s === 'showSubmit') {
      this.showSubmit = true;
      this.appointmentForm.disable();
    }
    if (s === 'showEdit') {
      this.showSubmit = false;
      this.appointmentForm.enable();
    }
  }

  initForm(): void {
    this.appointmentForm = new FormGroup({
      'serviceCode': new FormControl(null, [Validators.required]),
      'delegationCode': new FormControl(null, [Validators.required]),
      'locationCode': new FormControl(null, [Validators.required]),
      'selectedDate': new FormControl(null, [Validators.required]),
      'selectedTime': new FormControl(null, [Validators.required]),
      'phone': new FormControl(null, [Validators.required]),
      'email': new FormControl(null, [Validators.required, Validators.email]),
    });

    this.appointmentForm.get('delegationCode').disable();
    this.appointmentForm.get('locationCode').disable();
    this.appointmentForm.get('selectedDate').disable();
    this.appointmentForm.get('selectedTime').disable();
  }


  onSubmit(): void {

    if(this.moztisDriverDTO?.suspension?.suspensionStatus=="Suspenso"){
          this.util.warning("Não é possível Efectuar o agendamento...")
          return
    }

    this.appointmentService.createAppointment({
      appointmentDate: this.appointmentForm.get("selectedTime").value,
      cellPhone: this.appointmentForm.get("phone").value,
      email: this.appointmentForm.get("email").value,
      fullName: this.principal.userFullName,
      serviceSettingCode: this.appointmentForm.get("serviceCode").value,
      delegationCode: this.appointmentForm.get("delegationCode").value,
    }).subscribe(
    response => {
      this.appointment = response
      console.log(response, 'Appointment without payment created successfully' );
      this.showPayment = true;
    });
  }


  validateFields(): boolean {
    return (
      this.appointmentForm.get('serviceCode').valid &&
      this.appointmentForm.get('delegationCode').valid &&
      this.appointmentForm.get('locationCode').valid &&
      this.appointmentForm.get('selectedDate').valid &&
      this.appointmentForm.get('selectedTime').valid &&
      this.appointmentForm.get('phone').valid
    );
  }
}
