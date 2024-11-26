import { Component, OnInit } from '@angular/core';
import { AuthService } from '../security/auth.service';

@Component({
  selector: 'pcp-footer',
  templateUrl: './footer.component.html'
})
export class FooterComponent implements OnInit {

  currentYear: number;
  isLoggedIn: boolean;

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    this.currentYear = new Date().getFullYear();
    this.authService.isAuthenticated.subscribe((response) => {
      this.isLoggedIn = response;
    });
  }

}
