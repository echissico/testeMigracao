import { Component } from '@angular/core';

@Component({
  selector: 'app-service-list',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
})
export class ServiceListComponent {
  services = [
    { id: 1, name: 'Serviço 1', unitValue: 100 },
    { id: 2, name: 'Serviço 2', unitValue: 150 },
    { id: 3, name: 'Serviço 3', unitValue: 200 },
    // Adicione mais serviços aqui conforme necessário
  ];

  selectedService: number | null = null;
  newService = {
    name: '',
    type: 'Taxa',
    paymentDeadline: 1,
    unitValue: 0,
    predefined: false,
    beneficiaries: [{ name: '', example: '' }],
    startDate: '',
    endDate: '',
  };
  isStep2Visible = false;

  includeService() {
    this.isStep2Visible = true; // Mostrar o segundo step
  }

  nextStep() {
    // Lógica para avançar para o próximo passo do formulário
    console.log('Próximo passo');
  }

  goBack() {
    this.isStep2Visible = false; // Voltar ao primeiro step
  }

  cancel() {
    // Lógica para cancelar e voltar à tela inicial
    console.log('Cancelando...');
  }

  addBeneficiary() {
    this.newService.beneficiaries.push({ name: '', example: '' });
  }

  removeBeneficiary(index: number) {
    this.newService.beneficiaries.splice(index, 1);
  }

  parametrizeService() {
    // Lógica para parametrizar o serviço
  }

  alterService() {
    // Lógica para alterar o serviço
  }

  deactivateService() {
    // Lógica para inativar o serviço
  }
}
