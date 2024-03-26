import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.service';
import { Principal } from 'src/app/user/user.model';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { CodeDescriptionModel } from 'src/app/shared/models/shared.model';
import { EnterpriseBankModel } from 'src/app/enterprise/enterprise.model';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-reveneu-report',
  templateUrl: './reveneu-report.component.html',
  styleUrls: ['./reveneu-report.component.css']
})
export class ReveneuReportComponent implements OnInit {

  principal: Principal;

  types: CodeDescriptionModel[] = [];
  banks: Observable<CodeDescriptionModel[]>;

  showReport: boolean = false;
  showDownload: boolean = false;

  day: Date = new Date();

  constructor(
    private authService: AuthService,
    private lookupService: LookupService,
    ) { }

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();
    this.types = this.lookupService.getRevenueType();
    this.banks = this.lookupService.getBanks();
  }

  showGenerateReporte(){
    this.showReport = true;
    this.showDownload = true;
  }

  public downloadReportPDF() {
    let data = document.getElementById('reports');
    html2canvas(data as any).then(canvas => {
        var imgWidth = 208;
        var pageHeight = 245;
        var imgHeight = canvas.height * imgWidth / canvas.width;
        var heightLeft = imgHeight;
        const contentDataURL = canvas.toDataURL('image/png');
        let pdfData = new jsPDF('p', 'mm', 'a4');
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
