import { Component, OnInit } from '@angular/core';


declare interface DataTable {
  headerRow: string[];
  footerRow: string[];
  dataRows: string[][];
}

@Component({
  selector: 'app-license-list',
  templateUrl: './license-list.component.html',
  styleUrls: ['./license-list.component.css']
})
export class LicenseListComponent implements OnInit{


  public dataTable: DataTable;

  constructor(
  ) {
   
  }

  ngOnInit(): void {
    

    this.dataTable = {
      headerRow: [
        'NUIT',
        'Nome do titular',
        'Denominação do Estabelecimento',
        'Província',
        'Estado do registo',
        'Conformidade',
        'Acção',
      ],
      footerRow: [
        'NUIT',
        'Nome do titular',
        'Denominação do Estabelecimento',
        'Data de Emissão',
        'Ano de Abertura',
        'Situação',
        'Acção',
      ],
      dataRows: [],
    };
  }

  onSubmit() {}
}

