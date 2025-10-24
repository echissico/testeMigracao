import { Component, Input, OnInit } from '@angular/core';
import { MoztisDriverLicenseStatusDTO } from '../../model-and-services/moztis-driving-license.model';

@Component({
  selector: 'app-driver-license',
  templateUrl: './driver-license.component.html',
  styleUrls: ['./driver-license.component.css']
})
export class DriverLicenseComponent implements OnInit {

  @Input() driverLicenses: MoztisDriverLicenseStatusDTO[] = []

  constructor() { }

  ngOnInit(): void {
  }

}
