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
  principal: any;
  year = new Date().getFullYear()

  constructor(
    private authService: AuthService,
    private router: Router

  ) { }

  ngOnInit(): void {

    this.principal = this.authService.getPrincipal();
    if (this.principal == null) {
      this.router.navigate(['/login-utente']);
    }else{
           if (this.principal.firstLogin) {
            this.router.navigate(['/trocar-senha']);
          }
    }
  }


}


// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { AuthService } from 'src/app/security/auth.service';
// import { AuthenticationResponse } from 'src/app/security/security.model';

// @Component({
//   selector: 'app-citizen-layout',
//   templateUrl: './citizen-layout.component.html',
//   styleUrls: ['./citizen-layout.component.css']
// })
// export class CitizenLayoutComponent implements OnInit {
//   principal: any;

//   constructor(
//     private authService: AuthService,
//     private router: Router
//   ) { }

//   ngOnInit(): void {
//     this.principal = this.authService.getPrincipal();
//     if (this.principal == null) {
//       this.router.navigate(['/login']);
//     } else {
//       if (this.principal?.accessProfileCode !== "AGL") {
//         this.authService.logout();
//         this.router.navigate(['/login']);
//       } else if (this.principal?.firstLogin) {
//         this.router.navigate(['/first-login']); // Redirecione para a tela de primeiro login
//       }
//     }
//   }
// }

