import { Component, OnInit } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { AuthService } from 'src/app/auth/auth.service';
import { Principal } from 'src/app/user/user.model';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { TerritoryModel } from 'src/app/shared/models/shared.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-guests-report',
  templateUrl: './guests-report.component.html',
  styleUrls: ['./guests-report.component.css']
})
export class GuestsReportComponent implements OnInit {

  principal: Principal;

  showReport: boolean = false;
  showDownload: boolean = false;

  countries: Observable<TerritoryModel[]>;
  
  day: Date = new Date();

  constructor(
    private authService: AuthService,
    private territoryService: TerritoryService
    ) {}

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();
    this.countries = this.territoryService.getCountries();
  }

  showGenerateReporte(){
    this.showReport = true; 
    this.showDownload = true;
  }

  downloadReportPDF() {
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
