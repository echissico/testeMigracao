import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  accessType: string = '';
  loginFuncionario = { usuario: '', senha: '' };
  loginCidadao = { celular: '' };

  setAccessType(type: string) {
    this.accessType = type;
    sessionStorage.setItem('accessType', type);
  }

  login() {
    // Adicionar lógica de autenticação
  }
}
