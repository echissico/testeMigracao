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



  // Método que é chamado ao digitar no campo de entrada
  // Método que é chamado ao clicar no botão de busca
  search() {
    const moztiz: any = { numberPlate: this.numberPlate };

    if (this.numberPlate) {
      this.paymentService.generateCertificate(moztiz).subscribe(
        (response) => {

          console.log(response.byteLength,"RESPOSTA")






          // Criação do arquivo Blob com o conteúdo do PDF
          const report: Blob = new Blob([response], { type: 'application/pdf' });



          // Criação do link de download
          const downloadLink = document.createElement('a');
          downloadLink.href = window.URL.createObjectURL(report);
          downloadLink.download = 'certificado.pdf'; // Nome do arquivo baixado
          downloadLink.click();

          // Liberação do URL temporário após o download
          window.URL.revokeObjectURL(downloadLink.href);
        },
        (error) => {
          console.error('Erro ao gerar recibo', error);
          this.util.showError('Matrícula não encontrada');

        }
      );
    }
  }

  clear() {
    this.numberPlate = ''; // Limpa o campo de busca
    this.results = []; // Opcional: limpa os resultados
  }
}
