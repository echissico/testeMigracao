import { Component } from '@angular/core';

@Component({
  selector: 'app-create-account',
  templateUrl: './create-account.component.html',
  styleUrls: ['./create-account.component.css'],
})
export class CreateAccountComponent {
  form = {
    name: '',
    birthdate: '',
    phone: '',
    email: '',
  };

  register() {
    console.log('Formulário enviado:', this.form);
    // Aqui você pode adicionar lógica para enviar os dados para o backend
  }
}
