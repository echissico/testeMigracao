import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import Stepper from 'bs-stepper';
import { Observable, ReplaySubject } from 'rxjs';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import {
  EnrolmentRequestDocumentModel,
  EnrolmentRequestModel,
  IndustryModel,
  SupplierEnrolmentModel,
  SupplierModel,
} from '../supplier.model';
import { SupplierService } from '../supplier.service';

@Component({
  selector: 'app-enrolment-update-request',
  templateUrl: './enrolment-update-request.component.html',
  styleUrls: ['./enrolment-update-request.component.css'],
})
export class EnrolmentUpdateRequestComponent implements OnInit {
  private stepper: Stepper;
  principal: AuthenticationResponse;
  enrollments: SupplierEnrolmentModel[] = [];
  selectedEnrollment: SupplierEnrolmentModel;
  supplier: SupplierModel;
  documents: EnrolmentRequestDocumentModel[] = [];
  enrollmentsForm: FormGroup;
  enrollmentRequest: EnrolmentRequestModel;
  file: File;

  constructor(
    fb: FormBuilder,
    private supplierService: SupplierService,
    private authService: AuthService,
    private utils: UtilsService,
    private router: Router
  ) {
    this.principal = authService.getPrincipal();
    this.supplier = {} as SupplierModel;
    this.enrollmentRequest = {} as EnrolmentRequestModel;

    this.enrollmentsForm = new FormGroup({
      selectedEnrollmentIndex: new FormControl(null, Validators.required),
      selectedAction: new FormControl(null, Validators.required),
    });
  }

  ngOnInit() {
    this.stepper = new Stepper(document.querySelector('#stepper2'), {
      linear: true,
      animation: true,
    });

    this.supplierService
      .findSupplier(this.principal.username)
      .subscribe((data) => {
        this.supplier = data;
      });

    this.supplierService
      .findFinalizedEnrollments(this.principal.username)
      .subscribe((data) => {
        this.enrollments = data;
      });
  }

  goToStep2() {
    this.selectedEnrollment = {} as SupplierEnrolmentModel;
    this.selectedEnrollment =
      this.enrollments[
        this.enrollmentsForm.get('selectedEnrollmentIndex').value
      ];
    this.stepper.next();
  }

  goToStep3() {
    this.documents = [];
    if (this.enrollmentsForm.get('selectedAction').value === 'DOCS') {
      this.supplierService
        .findDisabledDocuments(this.principal.username)
        .subscribe((data) => {
          data.forEach((element) => {
            const doc: EnrolmentRequestDocumentModel =
              {} as EnrolmentRequestDocumentModel;
            doc.documentType = element.documentType;
            this.documents.push(doc);
          });
        });
    } else {
      const doc: EnrolmentRequestDocumentModel =
        {} as EnrolmentRequestDocumentModel;
      doc.documentType =
        'CERTIDAO_REGISTO_INSCRICAO_ACTIVIDADE_PROFISSIONAL_ALVARA';
      this.documents.push(doc);
    }

    this.stepper.next();
  }

  previous() {
    this.stepper.previous();
  }

  onSubmit() {
    return false;
  }

  uploadFile(e, index: any) {
    this.file = (e.target as HTMLInputElement).files[0];
    this.convertFile(this.file).subscribe((base64) => {
      this.documents[index].content = base64;
      this.documents[index].fileName = this.file.name;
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

  submit() {
    let message =
      'O número de documentos carregados não corresponde ao número de documentos exigidos para inscrição';

    if (this.documents.length == 0) {
      throw new Error(message);
    }

    this.documents.forEach((doc) => {
      if (!doc.content) {
        throw new Error(message);
      }
    });

    this.enrollmentRequest.supplierNuit = this.selectedEnrollment.supplierNuit;
    this.enrollmentRequest.personType = this.selectedEnrollment.personType;
    this.enrollmentRequest.documents = this.documents;
    this.supplierService
      .submitEnrollmentUpdateRequest(this.enrollmentRequest, [])
      .subscribe((data) => {
        this.utils.giveFeedack('Operação realizada com sucesso');
        this.router.navigate(['/admin/painel-fornecedor']);
      });
  }
}
