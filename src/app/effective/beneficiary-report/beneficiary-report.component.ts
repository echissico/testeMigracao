import { Component, OnInit } from '@angular/core';
import { EffectiveService } from '../effective.service';
import { HttpErrorResponse } from '@angular/common/http';
import { EffetiveModel } from '../effective.model';
import { ContractService } from 'src/app/contracts/contract.service';
import { ContractModel } from 'src/app/contracts/contract.model';

@Component({
  selector: 'app-beneficiary-report',
  templateUrl: './beneficiary-report.component.html',
  styleUrls: ['./beneficiary-report.component.css']
})
export class BeneficiaryReportComponent implements OnInit {

  public effectives: EffetiveModel[];
  public contracts: any[];

  constructor(
    private effectiveService: EffectiveService,
    private contractService: ContractService
  ) { }

  ngOnInit(): void {

    this.contractService.findEffectives().subscribe((response: any[]) => {
      this.contracts = response;
      // console.log("AAA",this.contracts);
    },
    (error: HttpErrorResponse) => {
      alert(error.message);
    }
  );


  }

}
