import { Component, OnInit } from '@angular/core';
import {
  faChartLine,
  faPlus,
  faUserCircle,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
import { AuthService } from 'src/app/security/auth.service';

@Component({
  selector: 'pcp-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css'],
})
export class NavBarComponent implements OnInit {
  isLoggedIn: boolean;
  faAccount = faUserCircle;
  faUsers = faUsers;
  faAddUser = faPlus;
  faDashboard = faChartLine;

  isInternalUser = false;
  isExternalUser = false;
  principal: any;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.isAuthenticated.subscribe((response) => {
      this.isLoggedIn = response;
      if(this.isLoggedIn){
        this.principal = this.authService.getPrincipal();
      }
    });
    // this.isInternalUser = this.authService.isAdmin() || this.authService.isInternalUser();
    this.isExternalUser = this.authService.isExternalUser();
    
  }
}
