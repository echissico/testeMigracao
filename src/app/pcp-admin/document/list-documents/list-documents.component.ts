import { Component, OnInit } from '@angular/core';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { DocumentModel } from '../document.model';
import { DocumentService } from '../document.service';

@Component({
  selector: 'app-list-documents',
  templateUrl: './list-documents.component.html',
  styleUrls: ['./list-documents.component.css'],
})
export class ListDocumentsComponent implements OnInit {
  docs: DocumentModel[] = [];

  constructor(
    private docService: DocumentService,
    private utils: UtilsService
  ) {}

  ngOnInit(): void {
    this.searchDocuments();
  }

  searchDocuments() {
    this.docService.findAllDocuments().subscribe((response) => {
      this.utils.checkResponse(response, 'Perguntas Frequentes');
      this.docs = response;
    });
  }

  createLink(base64String, fileName) {
    const source = `data:application/pdf;base64,${base64String}`;
    const link = document.createElement('a');
    link.href = source;
    link.download = `${fileName}`;
    link.click();
  }

  downloadPdf(base64String, fileName) {
    this.createLink(base64String, fileName);
  }

  deleteDocument(id: number) {
    console.log(id);
    this.docService.deleteDocument(id).subscribe((response) => {
      this.utils.giveFeedack('Documento Removido com sucesso');
      this.searchDocuments();
    });
  }
}
