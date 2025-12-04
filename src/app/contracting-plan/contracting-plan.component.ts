// import { Component, OnInit } from '@angular/core';
// import { UtilsService } from '../shared/services/utils.service';
// import { ContractingPlanFilter, ContractingPlanModel, ModalityModel, TenderFilter } from '../tenders/tender.model';
// import { TenderService } from '../tenders/tender.service';

// @Component({
//   selector: 'pcp-contracting-plan',
//   templateUrl: './contracting-plan.component.html'
// })
// export class ContractingPlanComponent implements OnInit {

//   plans: ContractingPlanModel[] = [];
//   modalities: ModalityModel[] = [];
//   filter: ContractingPlanFilter;

//   constructor(    private tenderService: TenderService,
//     private utils: UtilsService) {
//       this.filter = {} as ContractingPlanFilter;
//     }

//   ngOnInit(): void {
//     this.findAllModalities();
//   }

//   findAllModalities() {
//     this.tenderService.findAllModalities().subscribe((response) => {
//       this.modalities = response;
//     });
//   }

//   searchPlans() {
//     this.tenderService
//     .findContractingPlans(this.utils.cleanFilter(this.filter))
//     .subscribe((response) => {
//       this.utils.checkResponse(response.content, 'Plano de Contratacao');
//       this.plans = response.content;
//       console.log(response.content)
//     });
// }

// }
