import { Component, OnInit } from '@angular/core';
import {
  DocumentCategoryModel,
  DocumentModel,
} from 'src/app/pcp-admin/document/document.model';
import { DocumentService } from 'src/app/pcp-admin/document/document.service';

@Component({
  selector: 'app-legislation',
  templateUrl: './legislation.component.html',
})
export class LegislationComponent implements OnInit {
  leis: DocumentModel[] = [];
  decretos: DocumentModel[] = [];
  regulamentos: DocumentModel[] = [];
  diplomas: DocumentModel[] = [];
  circulares: DocumentModel[] = [];
  acordos: DocumentModel[] = [];

  constructor(private docService: DocumentService) {}

  ngOnInit(): void {
    let category = {} as DocumentCategoryModel;
    category.name = 'Leis';
    this.docService
      .findDocumentsByCategoryName(category)
      .subscribe((response) => {
        this.leis = response;
      });

    category.name = 'Decretos';
    this.docService
      .findDocumentsByCategoryName(category)
      .subscribe((response) => {
        this.decretos = response;
      });

    category.name = 'Regulamentos';
    this.docService
      .findDocumentsByCategoryName(category)
      .subscribe((response) => {
        this.regulamentos = response;
      });

    category.name = 'Diplomas Ministeriais';
    this.docService
      .findDocumentsByCategoryName(category)
      .subscribe((response) => {
        this.diplomas = response;
      });

    category.name = 'Circulares';
    this.docService
      .findDocumentsByCategoryName(category)
      .subscribe((response) => {
        this.circulares = response;
      });

    category.name = 'Acordos de Cooperação';
    this.docService
      .findDocumentsByCategoryName(category)
      .subscribe((response) => {
        this.acordos = response;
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
}
