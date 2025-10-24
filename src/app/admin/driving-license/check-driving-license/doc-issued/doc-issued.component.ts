import { Component, Input, OnInit } from '@angular/core';
import { MoztisCertificateDTO } from '../../model-and-services/moztis-driving-license.model';

@Component({
  selector: 'app-doc-issued',
  templateUrl: './doc-issued.component.html',
  styleUrls: ['./doc-issued.component.css']
})
export class DocIssuedComponent implements OnInit {

  @Input() docs: MoztisCertificateDTO[]= [];
  constructor() { }

  ngOnInit(): void {
  }

}
