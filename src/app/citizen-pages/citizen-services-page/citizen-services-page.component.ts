import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-citizen-services-page',
  templateUrl: './citizen-services-page.component.html',
  styleUrls: ['./citizen-services-page.component.css']
})
export class CitizenServicesPageComponent implements OnInit {

  //@Output() selectedServiceResult = new EventEmitter<any>();

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  navigateToService(){
    this.router.navigate(['cidadao/servicos']);
  }

  navigateToIssuePayment(){
    this.router.navigate(['cidadao/recibo']);
  }

  loginCitizen(url: string, code: string): void {
    this.router.navigate(['cidadao/marcacao']);
  }
}
