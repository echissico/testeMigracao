import { OrganizationUnitModel } from './../../admin/commom/organization_unit/organization_unit.model';
import { PaymentService } from './../../admin/payment/payment.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PaymentReportService } from 'src/app/reportService/payment-report.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ServiceRateModel } from 'src/app/admin/rates/rate.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { RateService } from 'src/app/admin/rates/rates.service';
import { AuthService } from 'src/app/security/auth.service';
import { OrganizationUnitService } from 'src/app/admin/commom/organization_unit/organization-unit.service';


@Component({
  selector: 'app-payment-report',
  templateUrl: './payment-report.component.html',
  styleUrls: ['./payment-report.component.css']
})
export class PaymentReportComponent implements OnInit {
  paymentsStatus = [
    {
      "code": "PENDING",
      "description": "PENDENTE",
    },
    {
      "code": "PROCESSED",
      "description": "PAGO",
    }
  ];


  selectedDownloadMethod: string = 'pdf'; // PDF como padrão
  isFormValid: boolean = false;
  organics: OrganizationUnitModel[] = [];

  Rates: any[] = [];
  form: FormGroup;
  reportUrl: string | null = null; // URL do relatório
  tiposServico: ServiceRateModel[];
  showRequestReport: boolean = false

  constructor(
    private dataService: PaymentReportService,
    private formBuilder: FormBuilder,
    private changes: ChangeDetectorRef,
    private paymentService: PaymentService,
    private util :UtilsService,
    private rateService : RateService,
    private authservice: AuthService,
    private orgazationUnitService: OrganizationUnitService,
  ) {}

  ngOnInit(): void {

    this.form = this.formBuilder.group({
      paymentStatus: [null, Validators.required],
      startDate: [null, Validators.required],
      endDate: [null, Validators.required],
      organizationCode: [null, Validators.required],
      serviceCode: [null, Validators.required],
      reportType: ['', Validators.required],
    });

    this.form.valueChanges.subscribe(() => {
      this.validateForm(); // Chame a validação sempre que o valor do formulário mudar
    });

    this.loadTiposServico();
    this.loadOrganics();

  }


  loadOrganics(): void {
    this.orgazationUnitService.getOrganizationUnit().subscribe(
      response => {
      this.organics = response;
      this.changes.detectChanges();
      },
      error => {
        console.log(error);

      }
    );
  }

  loadTiposServico(): void {
    this.rateService.getRateServices(this.authservice.getPrincipal()?.organicCode).subscribe(
      (response)=>{
        this.tiposServico = response;
        console.log('Organicas:', response);

        if (this.tiposServico.length > 0) {
          this.form.get('tipoServico')?.setValue(this.tiposServico[0].id);
        }
        this.changes.detectChanges();
      }
    )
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
    this.showRequestReport = false
  }

  generateReport() {
    if (this.isFormValid) {
      const reportData = this.form.value;
      //reportData.reportType = this.selectedDownloadMethod; // Adiciona o tipo de relatório ao modelo

      this.showRequestReport = true
      console.log(this.selectedDownloadMethod)
      this.paymentService.generateReport(reportData).subscribe(
        (response: Blob) => {
          this.showRequestReport = false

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
          this.util.checkFilter('Relatório gerado com sucesso!')
        },
        (error) => {
          console.error('Erro ao gerar o relatório:', error);
          this.util.showError('Erro ao gerar o relatório:')
          this.showRequestReport = false
        }
      );
    } else {
      console.error('O formulário não é válido.');
      this.showRequestReport = false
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
