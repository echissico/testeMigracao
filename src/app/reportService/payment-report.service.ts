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
      { id: 10000077075, code: '10000077075', description: 'transactionReference' },
      // Adicione mais províncias conforme necessário
    ];
    console.log('getProvincas returning:', provincias);
    return of(provincias);
  }

  // Método para obter os tipos de serviço
  getTiposServico(): Observable<TipoServico[]> {
    const tiposServico: TipoServico[] = [
      { id: 1,  code: 'Taxa de Matricula Automóvel Pesado de Passageiro', description: '0001' },
      { id: 2,  code: 'Aprovação de modelo',description: '0002' },
      { id: 3,  code: 'Emissao do Livrete', description: '0003' },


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
