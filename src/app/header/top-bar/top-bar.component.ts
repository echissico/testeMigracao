import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';

@Component({
  selector: 'pcp-top-bar',
  templateUrl: './top-bar.component.html'
})
export class TopBarComponent implements OnInit {

  //isAuthenticated: Observable<boolean>;
  isLoggedIn: boolean;

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    //this.isAuthenticated = this.authService.isAuthenticated;
    this.authService.isAuthenticated.subscribe((response) => {
      this.isLoggedIn = response;
    });
  }

}
