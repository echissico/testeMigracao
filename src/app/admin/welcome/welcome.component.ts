import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/security/auth.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent implements OnInit {
  principal: any;

  constructor(private authService: AuthService,) { }

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();
  }

}
