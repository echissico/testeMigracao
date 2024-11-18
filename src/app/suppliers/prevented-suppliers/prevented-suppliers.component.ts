import { Component, OnInit } from '@angular/core';
import { AlertService } from 'src/app/shared/components/alert';
import { UtilsService } from 'src/app/shared/services/utils.service';
import {
  SupplierFilter,
  SupplierModel,
  SupplierPage,
  SupplierViolationModel,
  SupplierViolationPage,
} from '../supplier.model';
import { SupplierService } from '../supplier.service';

@Component({
  selector: 'pcp-prevented-suppliers',
  templateUrl: './prevented-suppliers.component.html',
})
export class PreventedSuppliersComponent implements OnInit {
  page: SupplierViolationPage;
  filter: SupplierFilter;
  suppliers: SupplierViolationModel[] = [];
  maxSize = 15;
  currentPage = 1;

  constructor(
    private alertService: AlertService,
    private supplierService: SupplierService,
    private utils: UtilsService
  ) {
    this.filter = {} as SupplierFilter;
    this.filter.size = 20;
    this.page = {} as SupplierViolationPage;
  }

  ngOnInit(): void {
    this.findPreventedSuppliers();
  }

  onSearch() {
    this.currentPage = 1;
    this.filter.page = null;
    // this.utils.checkFilter(this.filter);
    this.findPreventedSuppliers();
  }

  onPageChange(event: any): void {
    this.filter.page = event.page - 1;
    this.findPreventedSuppliers();
  }

  onPageSizeChange(event: any): void {
    this.findPreventedSuppliers();
  }

  findPreventedSuppliers() {
    this.supplierService
      .findPreventedSuppliers(this.utils.cleanFilter(this.filter))
      .subscribe((response) => {
        this.utils.checkResponse(response.content, 'Fornecedor Impedido');
        this.page = response;
        this.suppliers = response.content;
      });
  }
}
