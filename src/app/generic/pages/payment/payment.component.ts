import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css'],
})
export class PaymentComponent implements OnInit {
  pagamentoForm: FormGroup;
  servicoSelecionado: any; // Definir o tipo de serviço conforme a sua aplicação
  unidadeBeneficiaria: string = 'Unidade Beneficiária Exemplo'; // Valor fixo para exemplo
  descricaoServico: string = 'Serviço Exemplo'; // Valor fixo para exemplo
  valorUnitario: number = 100; // Valor fixo para exemplo
  totalPagar: number = 0;
  selectedPaymentMethod: string = ''; // Método de pagamento selecionado

  // Inicializando as opções de pagamento
  formasPagamento = ['MPESA', 'e-MOLA', 'VISA'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.pagamentoForm = this.fb.group({
      referenciaPagamento: ['', Validators.required],
      numeroNotificacao: ['', Validators.required],
      dataExpiracao: ['', Validators.required],
      unidadeBeneficiaria: [
        { value: this.unidadeBeneficiaria, disabled: true },
      ],
      descricaoServico: [{ value: this.descricaoServico, disabled: true }],
      valorUnitario: [{ value: this.valorUnitario, disabled: true }],
      quantidade: [1, [Validators.required, Validators.min(1)]],
      totalPagar: [{ value: this.totalPagar, disabled: true }],
      dadosBeneficiario: ['', Validators.required],
      formaPagamento: ['', Validators.required],
    });

    // Calcular o Total a Pagar inicial
    this.calcularTotal();
  }

  // Função para calcular o total a pagar
  calcularTotal(): void {
    const quantidade = this.pagamentoForm.get('quantidade')?.value;
    this.totalPagar = this.valorUnitario * quantidade;
    this.pagamentoForm.get('totalPagar')?.setValue(this.totalPagar);
  }

  // Função para selecionar o método de pagamento
  selectPaymentMethod(method: string): void {
    this.selectedPaymentMethod = method;
    this.pagamentoForm.get('formaPagamento')?.setValue(method);
  }

  // Função para submeter o pagamento
  onSubmit(): void {
    if (this.pagamentoForm.valid) {
      console.log('Pagamento Confirmado:', this.pagamentoForm.value);
      // Aqui você pode fazer a lógica para enviar os dados para o backend
    } else {
      console.log('Formulário inválido');
    }
  }

  // Função de cancelar
  onCancel(): void {
    // Lógica para limpar ou redirecionar a tela
    console.log('Pagamento Cancelado');
  }
}
