import {
  Component,
  OnInit,
  AfterViewInit,
  AfterViewChecked,
  AfterContentInit,
} from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { Principal } from '../user/user.model';

//Metadata
export interface RouteInfo {
  path: string;
  title: string;
  type: string;
  collapse?: string;
  icontype: string;
  roles: number[];
  // icon: string;
  children?: ChildrenItems[];
}

export interface ChildrenItems {
  path: string;
  title: string;
  ab: string;
  type?: string;
}

//Menu Items
export const ROUTES: RouteInfo[] = [
  {
    path: 'dashboard',
    title: 'Início',
    type: 'link',
    icontype: 'nc-icon nc-bank',
    roles: [200, 201, 202, 203, 204, 205, 1, 2, 3, 4, 5],
  },
  {
    path: 'enterprises',
    title: 'Empreedimentos',
    type: 'sub',
    collapse: 'enterprises',
    icontype: 'nc-icon nc-single-copy-04',
    roles: [201],
    children: [
      {
        path: 'add-enterprise',
        title: 'Registar',
        ab: 'RT',
      },
      {
        path: 'list-enterprises',
        title: 'Consultar',
        ab: 'DT',
      },
    ],
  },{
    path: 'license',
    title: 'Licenciamento Turístico',
    type: 'sub',
    collapse: 'license',
    icontype: 'nc-icon nc-single-copy-04',
    roles: [205,206],
    children: [
      {
        path: 'license-request',
        title: 'Pedido de Licensa',
        ab: 'RT',
      },
      {
        path: 'license-list',
        title: 'Listar Licensas',
        ab: 'DT',
      },
    ],
  },
  {
    path: 'enterprises',
    title: 'Empreedimentos',
    type: 'sub',
    collapse: 'enterprises',
    icontype: 'nc-icon nc-single-copy-04',
    roles: [203],
    children: [
      {
        path: 'list-enterprises',
        title: 'Consultar',
        ab: 'DT',
      },
    ],
  },
  {
    path: 'enterprises',
    title: 'Empreedimentos',
    type: 'sub',
    collapse: 'enterprises',
    icontype: 'nc-icon nc-single-copy-04',
    roles: [204],
    children: [
      {
        path: 'consult-list-enterprise',
        title: 'Consultar',
        ab: 'DT',
      },
    ],
  },
  {
    path: '#',
    title: 'Agencia de Viagem',
    collapse: 'Viagem',
    type: 'link',
    icontype: 'nc-icon nc-single-copy-04',
    roles: [201],
  },

  {
    path: '#',
    title: 'Casino',
    collapse: 'Casino',
    type: 'link',
    icontype: 'nc-icon nc-single-copy-04',
    roles: [201],
  },
  {
    path: '#',
    title: 'Profiss. De Turimos',
    collapse: 'Profiss',
    type: 'link',
    icontype: 'nc-icon nc-single-copy-04',
    roles: [201],
  },

  {
    path: '#',
    title: 'Animação Turistica',
    collapse: 'Animacao',
    type: 'link',
    icontype: 'nc-icon nc-single-copy-04',
    roles: [201],
  },
  {
    path: 'conformance',
    title: 'Conformidade',
    type: 'sub',
    collapse: 'conformance',
    icontype: 'nc-icon nc-check-2',
    roles: [202],
    children: [
      {
        path: 'list-conformance-eligible',
        title: 'atribuir',
        ab: 'RT',
      },
      // {
      //   path: 'list-conformances',
      //   title: 'consultar',
      //   ab: 'RT',
      // },
    ],
  },
  {
    path: 'report',
    title: 'Gestão de informação ',
    type: 'sub',
    collapse: 'report',
    icontype: 'nc-icon nc-book-bookmark',
    roles: [201, 202, 204],
    children: [
      {
        path: 'generate-report',
        title: 'Gerar Relatório',
        ab: 'RT'
      },

      {
        path: 'enterprise-occupancy-level-report',
        title: 'Ocupação do empreendimento',
        ab: 'RT'
      },

      {
        path: 'guest-report',
        title: 'Movimentos de hospedes',
        ab: 'RT'
      },
      {
        path: 'reveneu-report',
        title: 'Receitas geradas',
        ab: 'RT'
      }

    ],
  },
  {
    path: 'stats',
    title: 'Info Estatística',
    collapse: 'stats',
    type: 'sub',
    icontype: 'nc-icon nc-chart-bar-32',
    roles: [201, 203],
    children: [
      {
        path: 'list-enterprise-statistical-information',
        title: 'Registar Info Estatistica',
        ab: 'RI',
      },/*{
        path: 'register-general-information',
        title: 'Registar informações gerais',
        ab: 'RI',
      },*/
      {
        path: 'list-genaral-information',
        title: 'Consultar informações gerais',
        ab: 'CI',
      },
      // { path: 'register-Revenue', title: 'Registar Receita', ab: 'RC' },
      { path: 'list-Revenue', title: 'Consultar Receitas', ab: 'CR' },
    ],
  },

  {
    path: 'settings',
    title: 'Configurações',
    collapse: 'settings',
    type: 'sub',
    icontype: 'nc-icon nc-atom',
    roles: [200],
    children: [
      { path: 'add-settings', title: 'Tipos de Empreendimentos', ab: 'RI' },
      { path: 'enterprise-category', title: 'Categoria de Empreend..', ab: 'CI' },
      {
        path: 'enterprise-classification',
        title: 'Classificação de Empreend..',
        ab: 'CI',
      },
      { path: 'room-type', title: 'Tipo de Quartos', ab: 'CI' },
     // { path: 'service-type', title: 'Tipo de Serviços', ab: 'CI' },
      { path: 'carrer', title: 'Tipo de Carreira', ab: 'CI' },
    ],
  },

  {
    path: 'users',
    title: 'Utilizadores',
    collapse: 'users',
    type: 'sub',
    icontype: 'nc-icon nc-badge',
    roles: [200],
    children: [
      {
        path: 'add-user',
        title: 'Adicionar',
        ab: 'RI',
      },
      {
        path: 'list-users',
        title: 'Consultar',
        ab: 'RI',
      },
    ],
  },

// --------------------------
{
  path: 'service',
  title: 'Serviços',
  type: 'sub',
  collapse: 'services',
  icontype: 'nc-icon nc-single-copy-04',
  roles: [2],
  children: [
    {
      path: 'parametrizar',
      title: 'Parametrizar',
      ab: 'A',
    },
    {
      path: 'listar-parametrizar',
      title: 'Listar',
      ab: 'L',
    },

  ],
},

{
  path: 'payment',
  title: 'Pagamentos',
  type: 'sub',
  collapse: 'payment',
  icontype: 'nc-icon nc-money-coins text-success',
  roles: [2],
  children: [
    {
      path: 'add-payment',
      title: 'Efectuar',
      ab: 'A',
    },
    {
      path: 'list-payment',
      title: 'Listar',
      ab: 'L',
    },
  ],
},

{
  path: 'conformance',
  title: 'Conformidade',
  type: 'sub',
  collapse: 'conformance',
  icontype: 'nc-icon nc-check-2',
  roles: [1],
  children: [
    {
      path: 'list-conformance-eligible',
      title: 'atribuir',
      ab: 'RT',
    },

  ],
},

//-------------------------


  {
    path: 'logout',
    title: 'Sair',
    type: 'link',
    icontype: 'nc-icon nc-button-power',
    roles: [200, 201, 202, 203, 204, 1, 2, 3, 4, 5],
  },
];

@Component({
  selector: 'sidebar-cmp',
  templateUrl: 'sidebar.component.html',
})
export class SidebarComponent {
  public menuItems: any[];
  principal: Principal;

  constructor(private authService: AuthService) {}

  isNotMobileMenu() {
    if (window.outerWidth > 991) {
      return false;
    }
    return true;
  }

  ngOnInit() {
    this.principal = this.authService.getPrincipal();
    this.menuItems = ROUTES.filter((menuItem) =>
      menuItem.roles.includes(this.principal.profile.id)
    );
  }
  ngAfterViewInit() {

  }
}
