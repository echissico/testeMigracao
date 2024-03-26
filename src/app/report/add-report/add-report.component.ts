import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { AuthService } from 'src/app/auth/auth.service';
import { Principal } from 'src/app/user/user.model';
import { ReportModel } from '../report.model';
import { ReportService } from '../report.service';
import { EnterpriseService } from 'src/app/enterprise/enterprise.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { ToastrService } from 'ngx-toastr';
import { FormGroup } from '@angular/forms';
import { EnterpriseModel } from 'src/app/enterprise/enterprise.model';
import { CodeDescriptionModel, TerritoryModel } from 'src/app/shared/models/shared.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-add-report',
  templateUrl: './add-report.component.html',
  styleUrls: ['./add-report.component.css']
})
export class AddReportComponent implements OnInit {

  enterprises: EnterpriseModel[] = [];
  enterpriseForm: FormGroup;
  enterprise: EnterpriseModel;
  types: Observable<CodeDescriptionModel[]>;
  provinces: Observable<TerritoryModel[]>;

  public reportModels: ReportModel[];
  principal: Principal;

  showReport: boolean = false;
  showDownload: boolean = false;

  day: Date = new Date();

  constructor(
    private reportService: ReportService,
    private authService: AuthService,
    private enterpriseService: EnterpriseService,
    private territoryService: TerritoryService,
    private lookupService: LookupService,
    private toastrService: ToastrService
    ) {  }

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();

    if (this.principal.roleCode === 203) {
      this.enterpriseService
        .findEnterprisesByRepresentative(this.principal.username)
        .subscribe((response) => {
          this.enterprises = response;
        });
    } else {
      this.types = this.lookupService.getEnterpriseTypes();
      if (this.principal.accessLevel == 'PROVINCIAL') {
        this.enterpriseService
          .findEnterprisesByProvince(this.principal.provinceId)
          .subscribe((response) => {
            this.enterprises = response;
          });
      } else {
        this.enterpriseService.findAllEnterprises({}).subscribe((response) => {
          this.enterprises = response;
        });
        this.provinces = this.territoryService.getProvinces();
      }
    }

  }

  showGenerateReporte(){
    this.showReport = true;
    this.showDownload = true;
  }

  public generateReport(){
    this.reportService.generateReport().subscribe(
      file => {
        const report: Blob = new Blob([file], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(report);
        window.open(url);
      }
    );
  }

  public downloadReportPDF() {
    let data = document.getElementById('reports');
    html2canvas(data as any).then(canvas => {
        var imgWidth = 208;
        var pageHeight = 245;
        var imgHeight = canvas.height * imgWidth / canvas.width;
        var heightLeft = imgHeight;
        const contentDataURL = canvas.toDataURL('image/png');
        let pdfData = new jsPDF('p', 'mm', 'a4',true);
        pdfData.internal.scaleFactor = 30;
        var position = 0;

        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
         
          pdfData.addImage(contentDataURL, 'PDF', 0, position, imgWidth, imgHeight)
          pdfData.addPage();
          heightLeft -= pageHeight;
        }
        pdfData.save(`Relatorio.pdf`);
    });
  }

  

}
