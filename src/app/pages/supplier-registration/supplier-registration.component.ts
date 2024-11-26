import { Component, OnInit } from '@angular/core';
import {
  DocumentCategoryModel,
  DocumentModel,
} from 'src/app/pcp-admin/document/document.model';
import { DocumentService } from 'src/app/pcp-admin/document/document.service';

@Component({
  selector: 'pcp-supplier-registration',
  templateUrl: './supplier-registration.component.html',
})
export class SupplierRegistrationComponent implements OnInit {
  docs: DocumentModel[] = [];

  constructor(private docService: DocumentService) {}

  ngOnInit(): void {
    let category = {} as DocumentCategoryModel;
    category.name = 'Cadastro Único';
    this.docService
      .findDocumentsByCategoryName(category)
      .subscribe((response) => {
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
}
