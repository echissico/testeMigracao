import { Component, Input, OnInit } from '@angular/core';
import { MoztisOrderProcessStatusDTO } from '../../model-and-services/moztis-driving-license.model';

@Component({
  selector: 'app-request-process-status',
  templateUrl: './request-process-status.component.html',
  styleUrls: ['./request-process-status.component.css']
})
export class RequestProcessStatusComponent implements OnInit {

  @Input() requestProcessStatus: MoztisOrderProcessStatusDTO[] = [];
  constructor() { }

  ngOnInit(): void {
  }

}
