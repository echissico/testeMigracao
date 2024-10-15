import { UtilsService } from './../shared/services/utils.service';
import { Component } from '@angular/core';

import { ItemModel, CatalogPage, CatalogFilter } from './catalog.model';
import { CatalogService } from './catalog.service';

@Component({
  selector: 'pcp-catalog',
  templateUrl: './catalog.component.html',
})
export class CatalogComponent {
  page: CatalogPage;
  filter: CatalogFilter;
  items: ItemModel[] = [];
  maxSize = 15;
  currentPage = 1;

  constructor(
    private catalogService: CatalogService,
    private utils: UtilsService
  ) {
    this.page = {} as CatalogPage;
    this.filter = {} as CatalogFilter;
    this.filter.size = 20;
  }

  onSearch() {
    this.currentPage = 1;
    this.filter.page = null;
    this.utils.checkFilter(this.filter);
    this.searchItems();
  }

  onPageChange(event: any): void {
    this.filter.page = event.page - 1;
    this.searchItems();
  }

  onPageSizeChange(event: any): void {
    if (this.filter.code || this.filter.description) {
      this.searchItems();
    }
  }

  searchItems() {
    this.catalogService
      .findItems(this.utils.cleanFilter(this.filter))
      .subscribe((response) => {
        this.utils.checkResponse(response.content, 'Item');
        this.page = response;
        this.items = response.content;
      });
  }
}
