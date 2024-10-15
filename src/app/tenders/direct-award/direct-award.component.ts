import { Component, OnInit } from '@angular/core';
import { ItemGroupModel } from 'src/app/catalog/catalog.model';
import { CatalogService } from 'src/app/catalog/catalog.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { TenderModel, ModalityModel, ProvinceModel, TenderFilter, TenderStatus, TenderPage } from '../tender.model';
import { TenderService } from '../tender.service';

@Component({
  selector: 'app-direct-award',
  templateUrl: './direct-award.component.html'
})
export class DirectAwardComponent implements OnInit {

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
      this.status = response.filter(function(st){
        return st.code != 'LAUNCHED' && st.code != 'DESERTED';
      });
    });
  }

  onSearch(){
    this.currentPage = 1;
    this.filter.page = null;
    this.tenders = [];
    this.page.totalPages=0;
    this.utils.checkFilter(this.filter);
    this.searchTenders();
  }

  onPageChange(event: any): void {
    this.filter.page = event.page - 1;
    console.log(this.currentPage);
    this.searchTenders();
  }

  
  searchTenders() {
    this.tenderService
    .findDirectAwards(this.utils.cleanFilter(this.filter))
    .subscribe((response) => {
      this.utils.checkResponse(response.content, 'Ajuste directo');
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
