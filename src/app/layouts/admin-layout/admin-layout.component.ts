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
          const transformMenu = (apiResponse: any[]) => {
            const menuMap = new Map<string, any>();
            apiResponse.forEach(item => {
              const parent = item.parent;
              if (!menuMap.has(parent.code)) {
                menuMap.set(parent.code, {
                  code: parent.code, 
                  label: parent.label,
                  routerLink: parent.routerLink || '', 
                  items: [] 
                });
              }
              menuMap.get(parent.code)?.items.push({
                code: item.iconType, 
                label: item.label, 
                routerLink: item.routerLink,
              });
            });
            return Array.from(menuMap.values());
          };

          this.menus = transformMenu(response);
        }
      )
  }
}

