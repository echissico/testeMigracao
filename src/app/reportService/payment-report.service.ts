import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RateService } from '../admin/rates/rates.service';
import { ClientService } from '../security/client.service';

@Injectable({
  providedIn: 'root'
})
export class PaymentReportService {

  private readonly report = '/request';
  private url;

  constructor(
    private http: HttpClient,
    private  clientService:ClientService,



  ) { }


  public generateReport(): Observable<any[]> {
    this.url =this.clientService.psUrl(`${this.report}/payment-report`)
    return this.http.get<any[]>(this.url)
  }

  // Método para obter as províncias
  getProvincas(): Observable<Provincia[]> {
    const provincias: Provincia[] = [
      { id: 10000077075, code: '01', description: 'MAPUTO CIDADE' },
      { id: 10000077075, code: '02', description: 'MAPUTO PROVINCIA' },
      { id: 10000077075, code: '03', description: '	Gaza' },
      { id: 10000077075, code: '04', description: 'INHAMBANE' },
      { id: 10000077075, code: '05', description: 'MANICA' },
      { id: 10000077075, code: '06', description: 'SOFALA' },
      { id: 10000077075, code: '07', description: 'ZAMBEZIA' },
      { id: 10000077075, code: '08', description: 'TETE' },
      { id: 10000077075, code: '09', description: 'NAMPULA' },
      { id: 10000077075, code: '10', description: 'NIASSA' },
      { id: 10000077075, code: '11', description: 'CABO DELGADO' },

      // Adicione mais províncias conforme necessário
    ];
    console.log('getProvincas returning:', provincias);
    return of(provincias);
  }

  // Método para obter os tipos de serviço
  getTiposServico(): Observable<TipoServico[]> {
    const tiposServico: TipoServico[] = [
      { id: 1,  code: 'Segunda Via Livrete', description: '0001' },
      { id: 2,  code: 'Automóvel Pesados Misto (PB > 3500 kg/> 9 lugares)',description: '0001' },
      { id: 3,  code: 'Motociclo (Cilindrada > 50 cm3)', description: '0002' },
      { id: 4,  code: 'Automóvel Ligeiro de Passageiro  (<= 9 lugares)', description: '0003' },
      { id: 5,  code: 'Automóvel Pesado de Passageiro (>9 lugares)', description: '0004' },
      { id: 6,  code: 'Automóvel Ligeiro de mercadorias (PB <= 3500 kg)', description: '0005' },
      { id: 7,  code: 'Automóvel Pesado de Mercadorias (PB > 3500 kg)', description: '0006' },
      { id: 8,  code: 'Máquina Agrícola', description: '0007' },
      { id: 9,  code: 'Reboque Ligeiro (PB <= 3500 kg)', description: '0008' },
      { id: 10,  code: 'Reboque Pesado (PB > 1500kg)', description: '0009' },
      { id: 11,  code: 'Máquina Industrial', description: '0010' },
      { id: 12,  code: 'Automóvel Ligeiro Misto (PB <= 3500 kg/<= 9 lugares)', description: '0011' },




      // Adicione mais tipos de serviço conforme necessário
    ];
    return of(tiposServico);
  }

  // Método para obter os estados de pagamento
  getEstadosPagamento(): Observable<EstadoPagamento[]> {
    const estadosPagamento: EstadoPagamento[] = [
      { id: 1, description: 'PROCESSED' },
      { id: 2, description: 'PENDING' },
      // Adicione mais estados de pagamento conforme necessário
    ];
    return of(estadosPagamento);
  }

  // Método para obter todos os filtros de pesquisa
  getFiltrosPesquisa(): Observable<FiltrosPesquisa> {
    return of({
      provincia: { id: 1, code: 'P1', description: 'Província 1' },
      tipoServico: { id: 1,code: '0001',description:'Serviço A' },
      estadoPagamento: { id: 1, description: 'Pago' }
    });
  }








}


// src/app/models/data.model.ts

export interface Provincia {
  id: number;
  code: string;
  description: string;
}

export interface TipoServico {
  id: number;
  code: string;
  description: string;
}

export interface EstadoPagamento {
  id: number;
  description: string;
}

export interface FiltrosPesquisa {
  provincia: Provincia;
  tipoServico: TipoServico;
  estadoPagamento: EstadoPagamento;
}
