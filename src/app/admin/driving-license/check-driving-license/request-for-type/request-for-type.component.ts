import { Component, Input, OnInit } from '@angular/core';
import { MoztisDLAppDTO } from '../../model-and-services/moztis-driving-license.model';

@Component({
  selector: 'app-request-for-type',
  templateUrl: './request-for-type.component.html',
  styleUrls: ['./request-for-type.component.css']
})
export class RequestForTypeComponent implements OnInit {

  @Input() requestForType: MoztisDLAppDTO;

  constructor() { }

  ngOnInit(): void {
  }

}
