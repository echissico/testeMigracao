import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
})
export class MenuComponent implements OnInit {
  isCollapsed = false;
  menuItems: { name: string; link: string }[] = [];
  isMenuVisible: boolean = false;

  setIsMenuVisible(value: boolean) {
    this.isMenuVisible = value;
  }

  ngOnInit() {
    var accessType = sessionStorage.getItem('accessType');
    console.log('Tipo de Acesso:', accessType);

    if (accessType == null || accessType == undefined) {
      this.menuItems = [];
      this.setIsMenuVisible(false);
      accessType == null;
    } else if (accessType === 'funcionario') {
      this.menuItems = [
        { name: 'Registar Serviços', link: '/sespe/app-create-service' },
        { name: 'Parametrizar Serviços', link: '/sespe/associate-service' },
        { name: 'Pagar Serviços', link: '/sespe/app-payment' },
        { name: 'Emitir Aviso de Pagamento', link: '/sespe/gerar-notificacao' },
      ];
      this.setIsMenuVisible(true);
    } else if (accessType === 'cidadao') {
      this.menuItems = [
        { name: 'Pagar Serviços', link: '/sespe/app-payment' },
        { name: 'Emitir Aviso de Pagamento', link: '/sespe/gerar-notificacao' },
      ];
      this.setIsMenuVisible(true);
    }
  }

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }
}
