import { Component, OnInit } from '@angular/core';
import {
  faChartLine,
  faPlus,
  faUserCircle,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';

@Component({
  selector: 'pcp-admin-nav',
  templateUrl: './admin-nav.component.html',
})
export class AdminNavComponent implements OnInit {
  faAccount = faUserCircle;
  faUsers = faUsers;
  faAddUser = faPlus;
  faDashboard = faChartLine;

  isInternalUser = false;
  isExternalUser = false;

  principal: AuthenticationResponse;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // this.isInternalUser = this.authService.isAdmin() || this.authService.isInternalUser();
    this.isExternalUser = this.authService.isExternalUser();
    //this.principal = this.authService.getPrincipal();
  }
}
