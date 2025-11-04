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
  year = new Date().getFullYear()

  constructor(private authService: AuthService, private router: Router) {
    // this.authService.getPrincipal().subscribe((response) => {
    //   // this.principal = response;
    // });
    //console.log(this.principal);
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

      console.log(this.principal?.firstLogin);

      // Verifique se é o primeiro acesso
      // if (this.principal?.firstLogin) {
      //   this.router.navigate(['/trocar-senha']); // Redirecione para a tela de primeiro acesso
      // }
    }

    this.menus = [
      {
        "code": "1231",
        "label": "Pagamento",
        "routerLink": "",
        "items": [
          {
            "code": "fa fa-user",
            "label": "Serviços",
            "routerLink": "servicos",
          },

        ]
      },

      {
        "code": "12314",
        "label": "Consultar Processo",
        "routerLink": "",
        "items": [
          // {
          //   "code": "fa fa-user",
          //   "label": "Estágio do Processo",
          //   "routerLink": null,
          // }

        ]
      },

      {
        "code": "12315",
        "label": "Carta de Condução",
        "routerLink": "",
        "items": [
          {
            "code": "fa fa-user",
            "label": "Consultar Carta de Condução",
            "routerLink":  "carta",
          }

        ]
      },

      {
        "code": "12321",
        "label": "Relatório",
        "routerLink": "",
        "items": [

          // {
          //   "code": "fa fa-user",
          //   "label": "Emissão do Certificado de Matricula",
          //   "routerLink": "",
          // },
          {
            "code": "fa fa-user",
            "label": "Emissão da 2ª Via de Recibo de Pagamento",
            "routerLink": "consular-pagamento",
          },
          {
            "code": "fa fa-user",
            "label": "Emissão do Certificado de Matrícula",
            "routerLink": "certificate",
          },
          {
            "code": "fa fa-user",
            "label": "Pagamento de Serviços",
            "routerLink": "report",
          },


        ]
      },

      {
        "code": "12316",
        "label": "Manutenção do Cadastro",
        "routerLink": "",
        "items": [
          {
            "code": "fa fa-user",
            "label": "Criar Utilizador",
            "routerLink":  "cadastrar-utilizador",
          },
          {
            "code": "fa fa-user",
            "label": "Manter Utilizador",
            "routerLink":  "manter-utilizador",
          }

        ]
      },
    ]
  }
}
