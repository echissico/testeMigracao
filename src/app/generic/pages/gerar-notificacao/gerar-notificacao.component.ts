import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

interface Servico {
  id: number;
  descricao: string;
  valorUnitario: number;
}

interface CampoIdentificacao {
  nome: string;
  valor: string;
}

@Component({
  selector: 'app-gerar-notificacao',
  templateUrl: './gerar-notificacao.component.html',
  styleUrls: ['./gerar-notificacao.component.css'],
})
export class GerarNotificacaoComponent implements OnInit {
  notificacaoForm: FormGroup;
  servicos: Servico[] = [
    { id: 1, descricao: 'Mensalidade', valorUnitario: 500 },
    { id: 2, descricao: 'Taxa de Exame', valorUnitario: 300 },
    { id: 3, descricao: 'Material Escolar', valorUnitario: 200 },
  ];
  provincias = [
    'Maputo',
    'Gaza',
    'Inhambane',
    'Sofala',
    'Manica',
    'Tete',
    'Zambézia',
    'Nampula',
    'Niassa',
    'Cabo Delgado',
  ];
  distritos = {
    Maputo: ['Matola', 'Boane'],
    Gaza: ['Xai-Xai', 'Chókwè'],
    Inhambane: ['Maxixe', 'Vilankulo'],
  };
  distritosFiltrados: string[] = [];
  filiais = [
    'Escola Primária 25 de Junho',
    'Escola Secundária Josina Machel',
    'Instituto Industrial da Matola',
  ];
  camposIdentificacao: CampoIdentificacao[] = [
    { nome: 'Nome Completo', valor: '' },
    { nome: 'Número do Documento', valor: '' },
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.notificacaoForm = this.fb.group({
      provincia: ['', Validators.required],
      distrito: ['', Validators.required],
      instituicao: ['', Validators.required],
      servico: ['', Validators.required],
      valorUnitario: [{ value: '', disabled: true }],
      quantidade: [1, [Validators.required, Validators.min(1)]],
      totalPagar: [{ value: '', disabled: true }],
    });
  }

  ngOnInit() {}

  updateDistritos() {
    const provinciaSelecionada = this.notificacaoForm.value.provincia;
    this.distritosFiltrados = this.distritos[provinciaSelecionada] || [];
    this.notificacaoForm.patchValue({ distrito: '' });
  }

  updateValorUnitario() {
    const selectedService = this.servicos.find(
      (s) => s.id == this.notificacaoForm.value.servico
    );
    this.notificacaoForm.patchValue({
      valorUnitario: selectedService ? selectedService.valorUnitario : '',
    });
    this.calcularTotal();
  }

  calcularTotal() {
    const valorUnitario = this.notificacaoForm.value.valorUnitario || 0;
    const quantidade = this.notificacaoForm.value.quantidade || 1;
    this.notificacaoForm.patchValue({ totalPagar: valorUnitario * quantidade });
  }

  onGerarNotificacao() {
    alert('Notificação gerada com sucesso!');
  }

  onBack() {
    this.router.navigate(['/services']);
  }

  onCancel() {
    this.router.navigate(['/services']);
  }
}
