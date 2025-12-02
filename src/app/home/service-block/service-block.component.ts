import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-service-block',
  templateUrl: './service-block.component.html',
  styleUrls: ['./service-block.component.css']
})
export class ServiceBlockComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  loginCitizen() {
    this.router.navigate(['/login-utente']);
  }
}
