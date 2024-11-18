import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Stepper from 'bs-stepper';
import { Observable, ReplaySubject } from 'rxjs';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { DocumentCategoryComponent } from '../document-category/document-category.component';
import { DocumentCategoryModel, DocumentModel } from '../document.model';
import { DocumentService } from '../document.service';

@Component({
  selector: 'app-edit-document',
  templateUrl: './edit-document.component.html',
  styleUrls: ['./edit-document.component.css'],
})
export class EditDocumentComponent implements OnInit {
  categories: DocumentCategoryModel[] = [];
  document = {} as DocumentModel;
  documentForm: FormGroup;
  stepper: Stepper;
  selectedCategory = {} as DocumentCategoryModel;
  file: File;
  base64Output: string;

  constructor(
    private docService: DocumentService,
    private utils: UtilsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.stepper = new Stepper(document.querySelector('#addDocStepper'), {
      linear: false,
      animation: true,
    });

    this.documentForm = new FormGroup({
      name: new FormControl(null, Validators.required),
      description: new FormControl(null),
      categoryId: new FormControl(null, Validators.required),
      content: new FormControl(null),
    });

    const id = this.route.snapshot.params['id'];

    this.docService.findAllCategories().subscribe((response) => {
      this.categories = response;
    });

    this.docService.findDocument(id).subscribe({
      next: (data) => {
        this.document = data;
        // this.documentForm.patchValue(data);
        this.documentForm.get('name').setValue(data.name);
        this.documentForm.get('description').setValue(data.description);
        this.documentForm.get('categoryId').setValue(data.categoryId);
      },
      error: (error) => {},
    });
  }

  next() {
    this.document.name = this.documentForm.get('name').value;
    this.document.description = this.documentForm.get('description').value;
    this.document.categoryId = this.documentForm.get('categoryId').value;
    this.stepper.next();
  }

  previous() {
    this.stepper.previous();
  }

  handleChange(e) {
    if (e) {
      this.selectedCategory = e;
    }
  }

  setFile(e) {
    this.file = (e.target as HTMLInputElement).files[0];
    this.convertFile(this.file).subscribe((base64) => {
      this.document.content = base64;
    });
  }

  convertFile(file: File): Observable<string> {
    const result = new ReplaySubject<string>(1);
    const reader = new FileReader();
    reader.readAsBinaryString(file);
    reader.onload = (event) =>
      result.next(btoa(event.target.result.toString()));
    return result;
  }

  createLink(base64String, fileName) {
    const source = `data:application/pdf;base64,${base64String}`;
    const link = document.createElement('a');
    link.href = source;
    link.download = `${fileName}`;
    link.click();
  }

  downloadPdf(base64String) {
    this.createLink(base64String, this.document.name);
  }

  submit() {
    this.docService.updateDocument(this.document).subscribe({
      next: (data) => {
        this.utils.giveFeedack('Documento adicionado com sucesso');
        this.router.navigate(['/admin/gerir-documentos']);
      },
      error: (error) => {
        //console.log(error.error['prettyMessage']);
        //this.utils.showError(error.error['prettyMessage']);
      },
    });
  }
}
