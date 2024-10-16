import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';

@Component({
  selector: 'app-citizen-layout',
  templateUrl: './citizen-layout.component.html',
  styleUrls: ['./citizen-layout.component.css']
})
export class CitizenLayoutComponent implements OnInit {
  principal: AuthenticationResponse;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();
    if (this.principal == null) {
      this.router.navigate(['/login']);
    }
  }

}
