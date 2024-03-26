import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.service';
import { Principal } from 'src/app/user/user.model';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';


@Component({
  selector: 'app-enterprise-occupancy-level-report',
  templateUrl: './enterprise-occupancy-level-report.component.html',
  styleUrls: ['./enterprise-occupancy-level-report.component.css']
})
export class EnterpriseOccupancyLevelReportComponent implements OnInit {

  principal: Principal;

  showReport: boolean = false;
  showDownload: boolean = false;
  day: Date = new Date();

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();
  }

  

  showGenerateReporte(){
    this.showReport = true;
    this.showDownload = true;
  }

  public downloadReportPDF(): void {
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
