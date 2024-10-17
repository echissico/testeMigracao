import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-citizen-services-list',
  templateUrl: './citizen-services-list.component.html',
  styleUrls: ['./citizen-services-list.component.css']
})
export class CitizenServicesListComponent implements OnInit {

  @Output() selectedServiceResult = new EventEmitter<any>();
  @Input() sonDelegation: string;

  showSelected: boolean = false;
  selectedService: any = {} as any;
  delegacoes: string[] = ['Clique para selecionar', 'Central', 'Maputo Cidade', 'Maputo Provincia', 'Xai-xai'];
  selectedServices: any[] = [];
  
  servicos = [
    {
      "delegacao": "Central",
      "servicos": [
        { "descricao": "Taxa de Matricula Motociclo", "valor": Math.random() * 900, "selecionado": false, "serviceForm": "form1" },
        { "descricao": "Taxa de Matricula Máquina Agrícola", "valor": Math.random() * 900, "selecionado": false, "serviceForm": "form1" },
        { "descricao": "Taxa de Matricula Máquina Industrial", "valor": Math.random() * 900, "selecionado": false, "serviceForm": "form1" }
      ],
    },
    {
      "delegacao": "Maputo Cidade",
      "servicos": [
        { "descricao": "Segunda via de livrete", "valor": Math.random() * 900, "selecionado": false, "serviceForm": "form2" },
        { "descricao": "Substituição de livrete", "valor": Math.random() * 900, "selecionado": false, "serviceForm": "form1" },
        { "descricao": "Vistoria extra de ligeiros (PB <= 3500 Kg)", "valor": Math.random() * 900, "selecionado": false, "serviceForm": "form1" }
      ],
    },
    {
      "delegacao": "Maputo Provincia",
      "servicos": [
        { "descricao": "Trespasse", "valor": Math.random() * 900, "selecionado": false, "serviceForm": "form1" },
        { "descricao": "Multa de pesado (PB > 3500 Kg)", "valor": Math.random() * 900, "selecionado": false, "serviceForm": "form1" },
        { "descricao": "Multa de ligeiro(PB <= 3500 Kg)", "valor": Math.random() * 900, "selecionado": false, "serviceForm": "form1" }
      ],
    },
  ];

  constructor(private router: Router) { }

  ngOnInit(): void { }

  // Método que filtra os serviços da delegação selecionada
  onDelegationChange(delegacao: string) {
    if (delegacao.indexOf('Clique para selecionar') < 0) {
      this.selectedServices = this.servicos.find(s => s.delegacao === delegacao)?.servicos || [];
    }
  }

  // Método para selecionar um serviço
  onSelectService(service: any, isChecked: boolean) {
    service.selecionado = isChecked;
    if (isChecked) {
      this.selectedService = service;
      this.showSelected = true;
    } else {
      this.selectedService = null;
      this.showSelected = false;
    }
  }

  onUncheckService() {
    this.selectedService = null;
    this.showSelected = false;
  }

  serviceResult() {
    // Ação ao clicar em "Continuar"serviceResult
    console.log('Serviço Selecionado:', this.selectedService);
    switch(this.selectedService.descricao){
      case 'Segunda via de livrete':
        this.router.navigate(['cidadao/matricula']);
        break;
      default:
          break;
    }
  
    this.selectedServiceResult.emit(this.selectedService);
  }

}
