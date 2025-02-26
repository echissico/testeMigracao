import { Component } from '@angular/core';

@Component({
  selector: 'app-add-service',
  templateUrl: './add-service.component.html',
  styleUrls: ['./add-service.component.css'],
})
export class AddServiceComponent {
  newService = {
    name: '',
    type: 'Taxa',
    paymentDeadline: 1,
    unitValue: null,
    predefined: false,
    beneficiaries: [{ name: '', example: '' }],
    startDate: '',
    endDate: '',
  };

  addBeneficiary() {
    if (this.newService.beneficiaries.length < 3) {
      this.newService.beneficiaries.push({ name: '', example: '' });
    }
  }

  removeBeneficiary(index: number) {
    this.newService.beneficiaries.splice(index, 1);
  }

  nextStep() {
    // Lógica para passar para o próximo passo
  }

  goBack() {
    // Lógica para voltar ao passo anterior
  }

  cancel() {
    // Lógica para cancelar a inclusão
  }
}
