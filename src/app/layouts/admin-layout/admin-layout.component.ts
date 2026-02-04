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
  principal: any;
  menus: Menu[];
  year = new Date().getFullYear();

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
      this.principal = this.authService.getPrincipal();
      if (this.principal == null) {
        this.router.navigate(['/login']);
      } else {
        if (!this.principal?.organicCode) {
          this.authService.logout();
          this.router.navigate(['/login']);
        }
      }


      this.authService.getPermissionByProfileCode(this.principal?.accessProfileCode).subscribe(
        response=>{

          const transformMenu = (apiResponse) => {
            return apiResponse.map(item => {
              return {
                code: item.parent.code, // O código do menu pai
                label: item.parent.label, // O label do menu pai
                routerLink: item.parent.routerLink || '', // O routerLink do menu pai
                items: [
                  {
                    code: item.iconType, // O ícone do submenu
                    label: item.label, // O label do submenu
                    routerLink: item.routerLink, // O routerLink do submenu
                  }
                ]
              };
            });
          };

          this.menus = transformMenu(response);
          console.log(this.menus, 'menus');

        }
      )
  }
}

