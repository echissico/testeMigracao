import { Component, OnInit, Input } from '@angular/core';
import { ContractModel } from '../contract.model';

@Component({
  selector: 'pcp-contract-details',
  templateUrl: './contract-details.component.html'
})
export class ContractDetailsComponent implements OnInit {

  @Input() contract: ContractModel;

  constructor() { }

  ngOnInit(): void {
  }

}
