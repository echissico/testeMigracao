import { Component, OnInit } from '@angular/core';
import { UtilsService } from '../shared/services/utils.service';

import {
  ReferencePricePage,
  ReferencePriceModel,
  ReferencePriceFilter,
  ReferencePriceItemModel,
} from './reference-price.model';
import { ReferencePriceService } from './reference-price.service';

@Component({
  selector: 'pcp-reference-prices',
  templateUrl: './reference-prices.component.html',
})
export class ReferencePricesComponent {
  page: ReferencePricePage;
  refPrices: ReferencePriceItemModel[] = [];
  filter: ReferencePriceFilter;
  maxSize = 15;
  currentPage = 1;

  constructor(
    private referencePriceService: ReferencePriceService,
    private utils: UtilsService
  ) {
    this.filter = {} as ReferencePriceFilter;
    this.page = {} as ReferencePricePage;
  }

  onSearch() {
    this.currentPage = 1;
    this.filter.page = null;
    this.utils.checkFilter(this.filter);
    this.searchPrices();
  }

  onPageChange(event: any): void {
    this.filter.page = event.page - 1;
    this.searchPrices();
  }

  searchPrices(): void {
    this.referencePriceService
      .findReferencePrices(this.utils.cleanFilter(this.filter))
      .subscribe((response) => {
        this.utils.checkResponse(response.content, 'preço de mercado');
        this.page = response;
        this.refPrices = response.content;
      });
  }
}
