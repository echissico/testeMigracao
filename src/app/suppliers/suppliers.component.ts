import { AlertService } from './../shared/components/alert/alert.service';
import { Component, OnInit } from '@angular/core';

import { SupplierModel, SupplierFilter, SupplierPage } from './supplier.model';
import { SupplierService } from './supplier.service';
import { UtilsService } from '../shared/services/utils.service';

@Component({
  selector: 'pcp-suppliers',
  templateUrl: './suppliers.component.html',
})
export class SuppliersComponent {
  page: SupplierPage;
  suppliers: SupplierModel[] = [];
  filter: SupplierFilter;
  maxSize = 15;
  currentPage = 1;

  constructor(
    private alertService: AlertService,
    private supplierService: SupplierService,
    private utils: UtilsService
  ) {
    this.filter = {} as SupplierFilter;
    this.filter.size = 20;
    this.page = {} as SupplierPage;
  }

  onSearch() {
    this.currentPage = 1;
    this.filter.page = null;
    this.utils.checkFilter(this.filter);
    this.searchSuppliers();
  }

  onPageChange(event: any): void {
    this.filter.page = event.page - 1;
    this.searchSuppliers();
  }

  onPageSizeChange(event: any): void {
    if (this.filter.nuit || this.filter.name) {
      this.searchSuppliers();
    }
  }

  searchSuppliers(): void {
    this.supplierService
      .findSuppliers(this.utils.cleanFilter(this.filter))
      .subscribe((response) => {
        this.utils.checkResponse(response.content, 'fornecedor');
        this.page = response;
        this.suppliers = response.content;
      });
  }
}
