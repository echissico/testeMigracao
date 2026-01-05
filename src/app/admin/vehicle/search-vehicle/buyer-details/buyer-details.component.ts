import { Component, Input, OnInit } from '@angular/core';
import { MoztisOwnerDTO } from '../../model-and-services/moztis-vehicle.model';

@Component({
  selector: 'app-buyer-details',
  templateUrl: './buyer-details.component.html',
  styleUrls: ['./buyer-details.component.css'],
})
export class BuyerDetailsComponent implements OnInit {
  @Input() buyerDetail = {} as MoztisOwnerDTO;

  constructor() {}

  ngOnInit(): void {}
}
