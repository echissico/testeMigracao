import { Component, OnInit } from '@angular/core';
import { TenderDocumentModel, TenderModel } from '../tender.model';
import { TenderService } from '../tender.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-tender',
  templateUrl: './view-tender.component.html'
})
export class ViewTenderComponent implements OnInit {

  tender: TenderModel;
  tenderDocuments: TenderDocumentModel[] = [];
  title =  'Concurso';

    constructor(private tenderService: TenderService, private route: ActivatedRoute){
        this.tender = {} as TenderModel;
    }

    ngOnInit() {
        this.tender.tenderNumber = this.route.snapshot.params['number'];
    
        if (this.tender.tenderNumber) {
          this.tenderService.findTender(this.tender.tenderNumber)
            .subscribe((response) => {
                this.tender = response
                if(this.tender.modalityCode==='AD'){
                  this.title = 'Ajuste Directo';
                }
              });

              this.tenderService.findTenderDocuments(this.tender.tenderNumber).subscribe((response) => {
                this.tenderDocuments = response;
              });

        }
      }

      createLink(base64String, fileName) {
        const source = `data:application/pdf;base64,${base64String}`;
        const link = document.createElement("a");
        link.href = source;
        link.download = `${fileName}`
        link.click();
      } 

      downloadPdf(base64String, fileName){
        this.createLink(base64String,fileName);
      }
}
