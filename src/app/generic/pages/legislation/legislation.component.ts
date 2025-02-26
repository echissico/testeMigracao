import { Component } from '@angular/core';

interface Legislacao {
  titulo: string;
  descricao: string;
  link: string;
}

@Component({
  selector: 'app-legislacao',
  templateUrl: './legislation.component.html',
  styleUrls: ['./legislation.component.css'],
})
export class LegislacaoComponent {
  legislacaoData: Legislacao[] = [
    {
      titulo: 'Lei de Pagamentos',
      descricao: 'Regulamentação dos pagamentos ao estado.',
      link: '#',
    },
    {
      titulo: 'Decreto de Taxas',
      descricao: 'Lista de taxas e impostos aplicáveis.',
      link: '#',
    },
    {
      titulo: 'Normas de Multas',
      descricao: 'Diretrizes sobre multas e infrações.',
      link: '#',
    },
  ];
}
