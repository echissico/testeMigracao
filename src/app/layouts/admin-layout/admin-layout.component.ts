import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse, Menu } from 'src/app/security/security.model';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css'],
})
export class AdminLayoutComponent implements OnInit {
  principal: AuthenticationResponse;
  menus: Menu[];

  constructor(private authService: AuthService, private router: Router) {
    // this.authService.getPrincipal().subscribe((response) => {
    //   // this.principal = response;
    // });
    //console.log(this.principal);
  }

  ngOnInit(): void {
    // this.authService.isAuthenticated.subscribe((response) => {
    //   if (!response) {
    //     this.router.navigate(['/login']);
    //   }

    // });
    this.principal = this.authService.getPrincipal();
    if (this.principal == null) {
      this.router.navigate(['/login']);
    }
  }
}
