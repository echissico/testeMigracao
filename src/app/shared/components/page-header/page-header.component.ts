import { Component, OnInit, Input } from '@angular/core';
//import { AuthService } from 'src/app/security/auth.service';
//import { AuthenticationResponse } from 'src/app/security/security.model';

@Component({
  selector: 'pcp-page-header',
  templateUrl: './page-header.component.html',
})
export class PageHeaderComponent {
  @Input() title: string;
  //principal: AuthenticationResponse;
  isLoggedIn: boolean;

  //constructor(private authService: AuthService) {}

  ngOnInit(): void {
    /*this.authService.isAuthenticated.subscribe((response) => {
      this.isLoggedIn = response;
    });*/
    //this.principal = this.authService.getPrincipal();
  }
}
