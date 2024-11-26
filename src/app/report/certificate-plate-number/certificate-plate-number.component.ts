import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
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
  numberPlate: string = '';
  results: string[] = [];
  public safeUrl: any;
  showPdf: boolean = false;
  showPreview: boolean = false;
  loading: boolean = false
  docType: number = null;
  docNumber: string;

  constructor(
    private paymentService: PaymentService,
    private sanitizer: DomSanitizer,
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


  public search(){

    let moztiz = {} as MoztizRequestDTO;

    if(this.docType==null && this.docNumber==null){this.util.warning("Todos os campos são obrigatórios"); return}

    if(this.docType==1){ moztiz.numberPlate = this.docNumber }
    if(this.docType==2){ moztiz.chassi = this.docNumber }

    console.log(moztiz);

    this.loading = true

      this.paymentService.generateCertificate(moztiz).subscribe(
        file => {
          const report: Blob = new Blob([file], { type: 'application/pdf' });

          const reader = new FileReader();
          reader.readAsDataURL(report);
          let pdf =  new Promise(resolve => {
            reader.onloadend = () => {
              resolve(reader.result);
            };
          });

        let p
        pdf.then(value => {
          console.log(value,"--");
          let link: string = value+""
          this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(link);

          if(link.length>35){
            this.showPdf = true
            this.loading = false
          }else{
            this.showPdf = false
            this.loading = false
            this.util.showError("Não encontrado")
          }

        }).catch(err => {
          console.log(err);
          this.loading = false
        });
      },
      (error) => {
        this.showPdf = false
        this.loading = false
        console.log('Erro ao gerar documento', error);
      }
    );
  }


  onChangeField(){
    this.showPdf = false
  }

  clean(){
    this.docNumber = null
    this.docType = null
  }


}
