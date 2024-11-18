import { Component, OnInit, Input } from '@angular/core';
import { TenderModel } from '../tender.model';

@Component({
  selector: 'pcp-tender-details',
  templateUrl: './tender-details.component.html'
})
export class TenderDetailsComponent implements OnInit {

  @Input() tender: TenderModel;

  constructor() { }

  ngOnInit(): void {
  }

}
