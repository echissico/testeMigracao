import { PaymentService } from './../../admin/payment/payment.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { EstadoPagamento, PaymentReportService, Provincia, TipoServico } from 'src/app/reportService/payment-report.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RateModel } from 'src/app/admin/rates/rate.model';
import { AlertService } from 'src/app/shared/components/alert';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { RateService } from 'src/app/admin/rates/rates.service';
import { AuthService } from 'src/app/security/auth.service';


@Component({
  selector: 'app-payment-report',
  templateUrl: './payment-report.component.html',
  styleUrls: ['./payment-report.component.css']
})
export class PaymentReportComponent implements OnInit {
  selectedDownloadMethod: string = 'pdf'; // PDF como padrão
  isFormValid: boolean = false;
  provincias: Provincia[] = [];
  tiposServico: TipoServico[] = [];
  estadosPagamento: EstadoPagamento[] = [];
  Rates: any[] = [];
  form: FormGroup;
  reportUrl: string | null = null; // URL do relatório

  constructor(
    private dataService: PaymentReportService,
    private formBuilder: FormBuilder,
    private changes: ChangeDetectorRef,
    private paymentService: PaymentService,
    private util :UtilsService,
    private rateService : RateService,
    private authservice: AuthService,
  ) {}

  ngOnInit(): void {
   // console.log('ngOnInit chamado');

   //this.getRates();
    this.form = this.formBuilder.group({
      province: ['', Validators.required],
      //tipoServico: ['', Validators.required],
      code: ['', Validators.required],
      status: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      selectedDownloadMethod: ['', Validators.required],
    });
    this.form.valueChanges.subscribe(() => {

      this.validateForm(); // Chame a validação sempre que o valor do formulário mudar
    });

    this.loadProvincas();

    this.loadTiposServico();
    this.loadEstadosPagamento();
  }

  loadProvincas(): void {
    this.dataService.getProvincas().subscribe(data => {
      console.log('Províncias:', data);
      this.provincias = data;
      if (this.provincias.length > 0) {
        this.form.get('province')?.setValue(this.provincias[0].id);
      }
      this.changes.detectChanges();
    });
  }

  loadTiposServico(): void {
    this.rateService.getRateServices(this.authservice.getPrincipal()?.organicCode).subscribe(
      (data)=>{
        this.tiposServico = data;

        if (this.tiposServico.length > 0) {
          this.form.get('tipoServico')?.setValue(this.tiposServico[0].id);
        }
        this.changes.detectChanges();
      }
    )
  }

  loadEstadosPagamento(): void {
    this.dataService.getEstadosPagamento().subscribe(data => {
      console.log('Estados de Pagamento:', data);
      this.estadosPagamento = data;
      if (this.estadosPagamento.length > 0) {
        this.form.get('state')?.setValue(this.estadosPagamento[0].id);
      }
      this.changes.detectChanges();
    });
  }

  validateForm(): void {
    this.isFormValid = this.form.valid && this.selectedDownloadMethod !== null; // Adiciona a validação do método de download
  }

  onSubmit() {
    console.log("teste")
    if (this.isFormValid) {
      const valoresSelecionados = this.form.value;
      console.log('Valores selecionados:', valoresSelecionados);
      this.generateReport();
    }
  }

  clearFilters() {
    this.form.reset(); // Limpa o formulário
    this.selectedDownloadMethod = 'pdf'; // Reinicia o método de download para o padrão
    this.validateForm(); // Valida após limpar
    this.reportUrl = null; // Limpa a URL do relatório
  }

  generateReport() {
    if (this.isFormValid) {
      const reportData = this.form.value;
      //reportData.reportType = this.selectedDownloadMethod; // Adiciona o tipo de relatório ao modelo

      console.log(this.selectedDownloadMethod)
      this.paymentService.generateReport(reportData).subscribe(
        (response: Blob) => {

          if(response.size==0){
            this.util.showError('Erro ao gerar o relatório Verifique os parametros introduzidos:');
          }

          console.log(response)
          const url = window.URL.createObjectURL(response);
          this.renderInIframe(url); // Renderiza o PDF em um iframe (opcional)
          this.reportUrl = url; // Armazena a URL do relatório

          // Inicia o download do arquivo
          const link = document.createElement('a');
          link.href = url;
          link.download = `relatorio.${this.selectedDownloadMethod}`; // Define a extensão correta
          link.click(); // Simula o clique para iniciar o download
        },
        (error) => {
          console.error('Erro ao gerar o relatório:', error);
          this.util.giveFeedack('Erro ao gerar o relatório:')
        }
      );
    } else {
      console.error('O formulário não é válido.');
    }
  }

  getRates(){

    this.paymentService.findAllRates().subscribe(

      (response: Blob) => {
        const url = window.URL.createObjectURL(response);

        console.log(response,"Rates")

       // this.Rates=response;

      },
      (error) => {
        console.error('Erro ao gerar o relatório:', error);
      }
    );
  }


  private renderInIframe(url: string) {
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none'; // Ocultar o iframe
    iframe.src = url;
    document.body.appendChild(iframe);
  }

  downloadReport() {
    if (this.reportUrl) {
      const link = document.createElement('a');
      link.href = this.reportUrl;
      link.download = `relatorio.${this.selectedDownloadMethod}`; // Baixar com a extensão correta
      link.click();
    } else {
      console.error('Nenhum relatório gerado para download.');
    }
  }


// generateReport() {
//   if (this.isFormValid) {
//     const reportData = this.form.value;
//     //reportData.reportType = this.selectedDownloadMethod; // Adiciona o tipo de relatório ao modelo

//     console.log(this.selectedDownloadMethod)
//     this.paymentService.generateReport(reportData).subscribe(

//   } else {
//     console.error('O formulário não é válido.');
//   }
// }


}
