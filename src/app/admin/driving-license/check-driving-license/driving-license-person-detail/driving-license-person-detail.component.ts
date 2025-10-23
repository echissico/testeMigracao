import { Component, Input, OnInit } from '@angular/core';
import { DriverModel } from 'src/app/admin/registration/service-mode-registration/registration.model';
import { MoztisDriverDTO } from '../../model-and-services/moztis-driving-license.model';

@Component({
  selector: 'app-driving-license-person-detail',
  templateUrl: './driving-license-person-detail.component.html',
  styleUrls: ['./driving-license-person-detail.component.css']
})
export class DrivingLicensePersonDetailComponent implements OnInit {

  @Input() driverDetail = {} as MoztisDriverDTO

  constructor() { }

  ngOnInit(): void {
  }

}
