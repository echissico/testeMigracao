import { Component, OnInit } from '@angular/core';
import { PaymentService } from 'src/app/admin/payment/payment.service';
import { MoztizRequestDTO } from 'src/app/admin/rates/rate.model';
import { UtilsService } from 'src/app/shared/services/utils.service';

@Component({
  selector: 'app-certificate-plate-number',
  templateUrl: './certificate-plate-number.component.html',
  styleUrls: ['./certificate-plate-number.component.css']
})
export class CertificatePlateNumberComponent implements OnInit {
  public moz: any; // Public
  moztiz: any;


  constructor(
    private paymentService: PaymentService,
  private util :UtilsService) {}

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  numberPlate: string = '';
  results: string[] = [];

  // Simulação de dados para busca
  private data: string[] = [
    'Angular',
    'React',
    'Vue',
    'Svelte',
    'Ember',
    'Backbone',
    'jQuery',
    'Django',
    'Flask',
    'Ruby on Rails'
  ];

  // Método que é chamado ao digitar no campo de entrada
  // Método que é chamado ao clicar no botão de busca
  search() {


    const moztiz: any = {};
    console.log(this.numberPlate)
    this.moztiz.numberPlate = this.numberPlate;
    console.log(this.moz);

    if(this.numberPlate){

      this.paymentService.generateCertificate(this.moztiz).subscribe(



        response => {
          console.log(response);
          const report : Blob = new Blob([response], {type: "application/pdf"})
          const url = window.URL.createObjectURL(report)
          window.open(url);

        },
        error => {
          console.error('Erro ao gerar recibo', error);
        }
      );
    }




  }
}
