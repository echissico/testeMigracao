import { Component, Input, OnInit } from '@angular/core';
import {
  MoztisOwnerDTO,
  MoztisVehicleDTO,
} from '../../model-and-services/moztis-vehicle.model';

@Component({
  selector: 'app-vehicle-details',
  templateUrl: './vehicle-details.component.html',
  styleUrls: ['./vehicle-details.component.css'],
})
export class VehicleDetailsComponent implements OnInit {
  @Input() vehicleDetails = {} as MoztisVehicleDTO;

  constructor() {}

  ngOnInit(): void {}
}
