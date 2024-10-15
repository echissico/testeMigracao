import { Component, OnInit } from '@angular/core';
import {
  TenderModel,
  ModalityModel,
  ProvinceModel,
  TenderStatus,
  TenderFilter,
  TenderPage,
} from '../tenders/tender.model';
import { TenderService } from '../tenders/tender.service';
import { TerritoryService } from '../shared/services/territory.service';
import { CatalogService } from '../catalog/catalog.service';
import { ItemGroupModel } from '../catalog/catalog.model';
import { UtilsService } from '../shared/services/utils.service';

@Component({
  selector: 'pcp-home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  tenders: TenderModel[] = [];
  modalities: ModalityModel[] = [];
  provinces: ProvinceModel[] = [];
  groups: ItemGroupModel[] = [];
  filter: TenderFilter;
  page: TenderPage;
  status: TenderStatus[] = [];
  titleSufix: string = 'Recentes';
  maxSize = 15;
  currentPage = 1;

  constructor(
    private tenderService: TenderService,
    private territoryService: TerritoryService,
    private catalogService: CatalogService,
    private utils: UtilsService,

  ) {
    this.filter = {} as TenderFilter;
    this.page = {} as TenderPage;
  }

  ngOnInit() {
    this.findAllModalities();
    this.findAllProvinces();
    this.findAllItemGroups();
    this.findAllStatus();
    this.findLaunchedTenders();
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

  onSearch(){
    this.currentPage = 1;
    this.filter.page = null;
    this.filter.size = null;
    this.tenders = [];
    this.page.totalPages=0;
    this.utils.checkFilter(this.filter);
    this.findLaunchedTenders();
  }

  onPageChange(event: any): void {
    this.filter.page = event.page - 1;
    console.log(this.currentPage);
    this.findLaunchedTenders();
  }

  
  findLaunchedTenders() {
    
    this.tenderService
    .findLaunchedTenders(this.utils.cleanFilter(this.filter))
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
  //     this.filter.tenderStatus = 'LAUNCHED';
  //     this.tenderService.findTenders(this.filter).subscribe((response) => {
  //       this.utils.checkResponse(response, 'concurso');
  //       this.tenders = response;
  //     });
  //   } else {
  //     throw new Error('Selecione pelo menos um filtro');
  //   }
  // }
}
