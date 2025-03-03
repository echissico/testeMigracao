import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  accessType: string = '';
  loginFuncionario = { usuario: '', senha: '' };
  loginCidadao = { celular: '' };

  constructor(private router: Router) {}

  setAccessType(type: string) {
    this.accessType = type;
    sessionStorage.setItem('accessType', type);
  }

  login() {
    this.setAccessType('funcionario');
    this.router.navigate(['/sespe/']);
  }
}
