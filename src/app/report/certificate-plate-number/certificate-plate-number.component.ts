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
  moztiz = {} as MoztizRequestDTO;
  numberPlate: string = '';
  results: string[] = [];

  constructor(
    private paymentService: PaymentService,
    private util :UtilsService
  ) {}

  ngOnInit(): void {
  }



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
    console.log(this.numberPlate, "aaaa")

    this.moztiz.numberPlate = this.numberPlate;

    if(this.numberPlate){
      this.paymentService.generateCertificate(this.moztiz).subscribe(
        file => {
          const report: Blob = new Blob([file], { type: 'application/pdf' });
          const url = window.URL.createObjectURL(report);

          const a = document.createElement('a');
          a.href = url;
          a.download = 'certificado.pdf';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);
        },
        error => {
          console.error('Erro ao gerar documento', error);
        }
      );
    }
  }


}
