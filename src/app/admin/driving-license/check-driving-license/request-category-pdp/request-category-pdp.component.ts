import { Component, Input, OnInit } from '@angular/core';
import { MoztisCategoryRequestPDPEntity } from '../../model-and-services/moztis-driving-license.model';

@Component({
  selector: 'app-request-category-pdp',
  templateUrl: './request-category-pdp.component.html',
  styleUrls: ['./request-category-pdp.component.css']
})
export class RequestCategoryPDPComponent implements OnInit {

  @Input() requestCategoryPDP: MoztisCategoryRequestPDPEntity;

  constructor() { }

  ngOnInit(): void {
  }

}
