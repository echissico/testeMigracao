import { Component, OnInit } from '@angular/core';
import {
  TenderModel,
  ModalityModel,
  ProvinceModel,
  TenderFilter,
  TenderStatus,
  TenderPage,
} from './tender.model';
import { TenderService } from './tender.service';
import { ItemGroupModel } from '../catalog/catalog.model';
import { TerritoryService } from '../shared/services/territory.service';
import { CatalogService } from '../catalog/catalog.service';
import { UtilsService } from '../shared/services/utils.service';
import { formatDate } from '@angular/common';

@Component({
  selector: 'pcp-tenders',
  templateUrl: './tenders.component.html',
})
export class TendersComponent implements OnInit {
  tenders: TenderModel[] = [];
  modalities: ModalityModel[] = [];
  provinces: ProvinceModel[] = [];
  groups: ItemGroupModel[] = [];
  filter: TenderFilter;
  status: TenderStatus[] = [];
  titleSufix: string = 'Recentes';
  page: TenderPage;
  maxSize = 15;
  currentPage = 1;
  startDate: Date;
  endDate: Date;

  constructor(
    private tenderService: TenderService,
    private territoryService: TerritoryService,
    private catalogService: CatalogService,
    private utils: UtilsService
  ) {
    this.filter = {} as TenderFilter;
    this.page = {} as TenderPage;
    //this.filter.size=5;
  }

  ngOnInit() {
    this.findAllModalities();
    this.findAllProvinces();
    this.findAllItemGroups();
    this.findAllStatus();
  }

  findLatestTenders() {
    // this.tenderService.findLatestTenders().subscribe((response) => {
    //   this.tenders = response;
    // });
  }

  findAllModalities() {
    this.tenderService.findAllModalities().subscribe((response) => {
      this.modalities = response;
    });
  }

  findAllProvinces() {
    this.territoryService.findAllProvinces().subscribe((response) => {
      this.provinces = response;
    });
  }

  findAllItemGroups() {
    this.catalogService.findAllGroups().subscribe((response) => {
      this.groups = response;
    });
  }

  findAllStatus() {
    this.tenderService.findTenderStatus().subscribe((response) => {
      this.status = response;
    });
  }

  onSearch() {
    this.currentPage = 1;
    this.filter.page = null;
    this.tenders = [];
    this.page.totalPages = 0;
    this.utils.checkFilter(this.filter);
    this.searchTenders();
  }

  onPageChange(event: any): void {
    this.filter.page = event.page - 1;
    this.tenders = [];
    this.searchTenders();
  }

  onPageSizeChange(event: any): void {
    this.searchTenders();
  }

  onDatePick() {
    if (this.startDate) {
      this.filter.fereseenStartDate = formatDate(
        this.startDate,
        'yyyy-MM-dd',
        'en-US'
      );
    }
    if (this.endDate) {
      this.filter.fereseenEndDate = formatDate(
        this.endDate,
        'yyyy-MM-dd',
        'en-US'
      );
    }
  }

  searchTenders() {
    console.log(this.filter);
    this.tenderService
      .findTenders(this.utils.cleanFilter(this.filter))
      .subscribe((response) => {
        this.utils.checkResponse(response.content, 'Concurso');
        this.page = response;
        this.tenders = response.content;
      });
  }
  // searchTenders() {
  //   if (this.tenderService.isFilterSet(this.filter)) {
  //     this.tenders = [];
  //     this.titleSufix = '';
  //     this.tenderService.findTenders(this.filter).subscribe((response) => {
  //       this.utils.checkResponse(response, 'concurso');
  //       this.tenders = response;
  //     });
  //   } else {
  //     throw new Error('Selecione pelo menos um filtro');
  //   }
  // }
}
