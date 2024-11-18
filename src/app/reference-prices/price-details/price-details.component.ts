import { Component, Input, OnInit } from '@angular/core';
import { ReferencePriceItemModel } from '../reference-price.model';

@Component({
  selector: 'pcp-ref-price-details',
  templateUrl: './price-details.component.html'
})
export class PriceDetailsComponent implements OnInit {

  @Input() refPrice: ReferencePriceItemModel;

  constructor() { }

  ngOnInit(): void {
  }

}
