import { ContractService } from './contract.service';
import {
  ContractFilter,
  ContractPage,
  ContractItemModel,
  ContractModel,
} from './contract.model';
import { Component, OnInit } from '@angular/core';
import { UtilsService } from '../shared/services/utils.service';
import { formatDate } from '@angular/common';

@Component({
  selector: 'pcp-contracts',
  templateUrl: './contracts.component.html',
})
export class ContractsComponent {
  page: ContractPage;
  filter: ContractFilter;
  contracts: ContractModel[] = [];
  maxSize = 15;
  currentPage = 1;
  startDate: Date;
  endDate: Date;

  constructor(
    private contractService: ContractService,
    private utils: UtilsService
  ) {
    this.page = {} as ContractPage;
    this.filter = {} as ContractFilter;
  }

  onSearch() {
    this.currentPage = 1;
    this.filter.page = null;
    this.utils.checkFilter(this.filter);
    this.searchContracts();
  }

  onPageChange(event: any): void {
    this.filter.page = event.page - 1;
    console.log(this.currentPage);
    this.searchContracts();
  }

  onPageSizeChange(event: any): void {
    this.searchContracts();
  }

  onDatePick() {
    if (this.startDate) {
      this.filter.signatureStartDate = formatDate(
        this.startDate,
        'yyyy-MM-dd',
        'en-US'
      );
    }
    if (this.endDate) {
      this.filter.signatureEndDate = formatDate(
        this.endDate,
        'yyyy-MM-dd',
        'en-US'
      );
    }
  }
  searchContracts() {
    this.contractService
      .findContracts(this.utils.cleanFilter(this.filter))
      .subscribe((response) => {
        this.utils.checkResponse(response.content, 'Contrato');
        this.page = response;
        this.contracts = response.content;
      });
  }
}
