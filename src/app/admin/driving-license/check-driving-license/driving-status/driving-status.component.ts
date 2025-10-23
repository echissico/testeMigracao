import { Component, Input, OnInit } from '@angular/core';
import { MoztisSuspensionDTO } from '../../model-and-services/moztis-driving-license.model';

@Component({
  selector: 'app-driving-status',
  templateUrl: './driving-status.component.html',
  styleUrls: ['./driving-status.component.css']
})
export class DrivingStatusComponent implements OnInit {

  @Input() suspension: MoztisSuspensionDTO;

  constructor() { }

  ngOnInit(): void {
  }

}
