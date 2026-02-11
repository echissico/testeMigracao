import { Component, OnInit } from '@angular/core';
import { InatroDrivingLicenseService } from '../../driving-license/model-and-services/inatro-driving-license.service';
import { DrivingLicenseAppointmentModel } from '../../driving-license/model-and-services/moztis-driving-license.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-appointment-driving-license',
  templateUrl: './list-appointment-driving-license.component.html',
  styleUrls: ['./list-appointment-driving-license.component.css'],
})
export class ListAppointmentDrivingLicenseComponent implements OnInit {
  appointmentList: DrivingLicenseAppointmentModel[] = [];
  filteredAppointments: DrivingLicenseAppointmentModel[] = [];
  loading = false;
  searchTerm: string = ''; // campo de busca

  constructor(private drivingLicenseService: InatroDrivingLicenseService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.loading = true;
    this.drivingLicenseService.getDrivingLicenseAppointments().subscribe({
      next: (data) => {
        this.appointmentList = data;
        this.filteredAppointments = [...data]; // inicializa filteredAppointments
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao buscar agendamentos', err);
        this.loading = false;
      },
    });
  }

  applyFilter(): void {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredAppointments = this.appointmentList.filter(
      (appointment) =>
        appointment.code.toLowerCase().includes(term) ||
        appointment.driverLicenseNumber.toLowerCase().includes(term)
    );
  }

  clearFilter(): void {
    this.searchTerm = '';
    this.filteredAppointments = [...this.appointmentList];
  }

captureData(appointment: DrivingLicenseAppointmentModel): void {
  console.log('Captando dados do agendamento:', appointment);

  this.router.navigate([
    '/admin/dados-biometricos',
    appointment.driverLicenseNumber
  ]);
}


}
