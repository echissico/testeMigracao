import { Component, Input, OnInit } from '@angular/core';
import { MoztisOwnerDTO } from '../../model-and-services/moztis-vehicle.model';

@Component({
  selector: 'app-owner-details',
  templateUrl: './owner-details.component.html',
  styleUrls: ['./owner-details.component.css'],
})
export class OwnerDetailsComponent implements OnInit {
  @Input() ownerDetail = {} as MoztisOwnerDTO;

  constructor() {}

  ngOnInit(): void {}
}
