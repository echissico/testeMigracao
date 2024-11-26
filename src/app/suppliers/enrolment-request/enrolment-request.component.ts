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
import { UserModel } from 'src/app/pcp-admin/users/user.model';
import { UserService } from 'src/app/pcp-admin/users/user.service';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import {
  CAESectionModel,
  EnrolmentRequestDocumentModel,
  EnrolmentRequestModel,
  IndustryModel,
  SupplierDocumentModel,
  SupplierEnrolmentModel,
  SupplierModel,
} from '../supplier.model';
import { SupplierService } from '../supplier.service';

@Component({
  selector: 'app-enrolment-request',
  templateUrl: './enrolment-request.component.html',
  styleUrls: ['./enrolment-request.component.css'],
})
export class EnrolmentRequestComponent implements OnInit {
  principal: AuthenticationResponse;
  enrolRequestForm: FormGroup;
  requestType = '';
  enrolRequest: EnrolmentRequestModel;
  supplier: SupplierModel;
  documents: EnrolmentRequestDocumentModel[] = [];
  existingEnrolment: EnrolmentRequestModel;
  industryIds: number[] = [];
  stepper: Stepper;
  isEnrolled = false;
  industries: IndustryModel[];
  allIndustries: IndustryModel[];
  caeSections: CAESectionModel[];
  supplierIndustries: IndustryModel[] = [];
  selectedIndustries: IndustryModel[] = [];
  filter = {} as IndustryModel;
  file: File;
  enrollments: SupplierEnrolmentModel[] = [];
  selectedEnrollment = {} as SupplierEnrolmentModel;
  supplierDocuments: SupplierDocumentModel[] = [];
  personType = '';
  isFormValid = false;
  supplierNuit = '';
  supplierName = '';
  mainAccount = {} as UserModel;
  searchedForIndustries = false;

  personTypes = [
    { code: 'COLLECTIVE_PERSON', name: 'Empresa Colectiva' },
    {
      code: 'COLLECTIVE_PERSON_WITH_SINGLE_NUIT',
      name: 'Empresa em nome Individual (EI)',
    },
    { code: 'SINGLE_PERSON', name: 'Consultor em Nome Individual' },
  ];

  constructor(
    fb: FormBuilder,
    private supplierService: SupplierService,
    private authService: AuthService,
    private userService: UserService,
    private utils: UtilsService,
    private router: Router
  ) {
    this.principal = this.authService.getPrincipal();
    if (this.principal.role == 'REPRESENTATIVE') {
      this.supplierNuit = this.principal.supplierNuit;
      this.userService.findUser(this.supplierNuit).subscribe((data) => {
        this.supplierName = data.fullname;
      });
    } else {
      this.supplierNuit = this.principal.username;
      this.supplierName = this.principal.name;
    }

    // Miro Mathe Enquadramento de Consultor em Nome Individual & Empresa Colectiva 

    if (this.supplierNuit.startsWith('1') || this.supplierNuit.startsWith('3')) {
      this.personTypes = [
        {
          code: 'COLLECTIVE_PERSON_WITH_SINGLE_NUIT',
          name: 'Empresa em nome Individual (EI)',
        },
        { code: 'SINGLE_PERSON', name: 'Consultor em Nome Individual' },
      ];
    } else {
      this.personTypes = [
        { code: 'COLLECTIVE_PERSON', name: 'Empresa Colectiva' },
        
      ];
    }

    this.supplier = {} as SupplierModel;
    this.enrolRequest = {} as EnrolmentRequestModel;
    this.existingEnrolment = {} as EnrolmentRequestModel;

    this.supplierService.findAllCAESections().subscribe((data) => {
      this.caeSections = data;
    });

    this.supplierService.findAllIndustries().subscribe((data) => {
      this.allIndustries = data;
    });

    this.enrolRequestForm = fb.group({
      requestType: new FormControl(null, Validators.required),
      supplierNuit: new FormControl(this.supplierNuit, Validators.required),
      personType: new FormControl(null, Validators.required),
      selectedIndustries: new FormArray([], Validators.required),
      selectedDocuments: new FormArray([]),
      searchCode: new FormControl(null),
      searchName: new FormControl(null),
      selectedEnrollmentIndex: new FormControl(null),
    });
  }

  ngOnInit() {
    this.stepper = new Stepper(
      document.querySelector('#enrollmentRquestStepper'),
      {
        linear: false,
        animation: true,
      }
    );
  }

  goToStep2() {
    this.industryIds = [];
    this.enrolRequest = {} as EnrolmentRequestModel;
    this.selectedEnrollment = {} as SupplierEnrolmentModel;
    if (this.requestType == 'SAC') {
      console.log("electedEnrollmentIndex >>"+this.enrolRequestForm.get('selectedEnrollmentIndex').value)
      this.selectedEnrollment =
        this.enrollments[
          this.enrolRequestForm.get('selectedEnrollmentIndex').value
        ];

      if (this.selectedEnrollment) {

        this.enrolRequest.personType = this.selectedEnrollment.personType;
        this.enrolRequest.requestType = this.requestType;

        console.log("enrolRequest >>"+JSON.stringify(this.enrolRequest))
        const selectedIndustries = this.enrolRequestForm.controls
          .selectedIndustries as FormArray;
          // Miro Mathe Actualizar dado no UFSA
          // this.selectedEnrollment.details.forEach((d) => {
          //   this.supplierIndustries.push(d.industry);
          //   selectedIndustries.push(new FormControl(d.industry.id));
          //   const found = this.industryIds.find((id) => id === d.industry.id);
  
          //   if (!found) {
          //     this.industryIds.push(d.industry.id);
          //   }
  
          //   const index = this.industries.findIndex((i) => i.id == d.industry.id);
          //   this.industries.splice(index, 1);
          // });
       
      }
    }
    this.stepper.next();
  }

  goToStep3() {
    this.documents = [];
    this.enrolRequest.supplierNuit = this.supplierNuit;
    if (this.requestType == 'SIC') {
      this.enrolRequest.personType =
        this.enrolRequestForm.get('personType').value;
      if (this.enrolRequest.personType) {
        this.supplierService.checkEnrollments(this.enrolRequest).subscribe({
          next: (data) => {
            this.documents = [];
            this.supplierService
              .findRequiredDocuments(
                this.enrolRequestForm.get('personType').value,
                this.enrolRequestForm.get('selectedIndustries').value
              )
              .subscribe((data) => {
                data.forEach((element) => {
                  const doc: EnrolmentRequestDocumentModel =
                    {} as EnrolmentRequestDocumentModel;
                  doc.documentType = element.documentType;
                  this.documents.push(doc);
                });
              });
            this.stepper.next();
          },
          error: (error) => {
            //console.log(error.error['prettyMessage']);
          },
        });
      }
    }
    if (this.requestType == 'SAC') {
      this.supplierService
        .checkEnrollmentRequests(this.enrolRequest)
        .subscribe({
          next: (data) => {
            let docIds = this.enrolRequestForm.get('selectedDocuments').value;
            docIds.forEach((id) => {
              let found = this.supplierDocuments.find((d) => d.id == id);
              if (found) {
                const doc: EnrolmentRequestDocumentModel =
                  {} as EnrolmentRequestDocumentModel;
                doc.documentType = found.documentType;
                doc.uploaded = true;
                this.documents.push(doc);
              }
            });

            this.supplierService
              .findRequiredDocuments(
                this.enrolRequest.personType,
                this.enrolRequestForm.get('selectedIndustries').value
              )
              .subscribe((data) => {
                data.forEach((element) => {
                  let docType = element.documentType;

                  let found = this.supplierDocuments.find(
                    (d) => d.documentType == docType
                  );
                  if (!found) {
                    let added = this.documents.find(
                      (d) => d.documentType == docType
                    );

                    if (!added) {
                      const doc: EnrolmentRequestDocumentModel =
                        {} as EnrolmentRequestDocumentModel;
                      doc.documentType = docType;
                      this.documents.push(doc);
                    }
                  }
                });
              });
            this.stepper.next();
          },
          error: (error) => {
            //console.log(error.error['prettyMessage']);
          },
        });
      // this.stepper.next();
    }
  }

  goToStep4() {
    this.selectedIndustries = [];

    this.industryIds.forEach((id) => {
      this.selectedIndustries = this.selectedIndustries.concat(
        this.allIndustries.filter((i) => i.id == id)
      );
    });

    if (this.requestType == 'SIC') {
      if (
        !this.enrolRequest.personType ||
        this.industryIds.length == 0 ||
        this.documents.length == 0
      ) {
        this.isFormValid = false;
      } else {
        this.isFormValid = true;
      }
    }
    if (this.requestType == 'SAC') {
      if (
        !this.enrolRequest.personType ||
        (this.selectedEnrollment.details.length ==
          this.selectedIndustries.length &&
          this.documents.length == 0)
      ) {
        this.isFormValid = false;
      } else {
        this.isFormValid = true;
      }
    }

    this.stepper.next();
  }

  next() {}

  previous() {
    this.stepper.previous();
  }

  uploadFile(e, index: any) {
    this.file = (e.target as HTMLInputElement).files[0];
    this.convertFile(this.file).subscribe((base64) => {
      this.documents[index].content = base64;
     this.documents[index].uploaded = true;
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

  submit() {
    this.documents.forEach((doc) => {
      if (!doc.content) {
        throw new Error(
          'O número de documentos carregados não corresponde ao número de documentos exigidos para a solicitação'
        );
      }
    });
    this.enrolRequest.documents = this.documents;

    if (this.requestType == 'SIC') {
      this.supplierService
        .submitEnrollmentRequest(this.enrolRequest, this.industryIds)
        .subscribe((data) => {
          this.utils.giveFeedack('Operação realizada com sucesso');
          this.router.navigate(['/admin']);
        });
    }

    if (this.requestType == 'SAC') {
      this.supplierService
        .submitEnrollmentUpdateRequest(this.enrolRequest, this.industryIds)
        .subscribe((data) => {
          this.utils.giveFeedack('Operação realizada com sucesso');
          this.router.navigate(['/admin']);
        });
    }
  }

  onCheckboxChange(event: any) {
    const selectedIndustries = this.enrolRequestForm.controls
      .selectedIndustries as FormArray;
    if (event.target.checked) {
      selectedIndustries.push(new FormControl(event.target.value));
      const found = this.industryIds.find(
        (id) => id == Number(event.target.value)
      );
      if (!found) {
        this.industryIds.push(Number(event.target.value));
      }
    } else {
      const index = selectedIndustries.controls.findIndex(
        (x) => x.value === event.target.value
      );
      selectedIndustries.removeAt(index);
      const pos = this.industryIds.findIndex(
        (id) => id == Number(event.target.value)
      );
      delete this.industryIds[pos];
    }
  }

  onDocumentSelect(event: any) {
    const selectedDocuments = this.enrolRequestForm.controls
      .selectedDocuments as FormArray;
    if (event.target.checked) {
      selectedDocuments.push(new FormControl(event.target.value));
    } else {
      const index = selectedDocuments.controls.findIndex(
        (x) => x.value === event.target.value
      );
      selectedDocuments.removeAt(index);
    }
  }

  onRadioSelect(event: any) {
    this.supplier = {} as SupplierModel;
    this.requestType = event.target.value;
    if (this.requestType == 'SAC') {
      this.supplierService.findSupplier(this.supplierNuit).subscribe((data) => {
        this.supplier = data;
      });
      this.supplierService
        .findFinalizedEnrollments(this.supplierNuit)
        .subscribe((data) => {
          this.enrollments = data;
        });
    } else {
      this.enrollments = [];
    }
  }

  selectEnrollment() {
    this.selectedEnrollment = {} as SupplierEnrolmentModel;
    this.selectedEnrollment =
      this.enrollments[
        this.enrolRequestForm.get('selectedEnrollmentIndex').value
      ];
    this.supplierService
      .findDisabledDocuments(this.supplierNuit)
      .subscribe((response) => {
        this.supplierDocuments = response;
      });
  }

  filterIndustry() {
    this.filter.code = this.enrolRequestForm.get('searchCode').value?.trim();
    this.filter.name = this.enrolRequestForm.get('searchName').value?.trim();
    if (this.filter.code || this.filter.name) {
      this.supplierService
        .findIndustries(this.utils.cleanFilter(this.filter))
        .subscribe((data) => {
          this.industries = data;
        });
      this.searchedForIndustries = true;
    } else {
      this.supplierService.findAllIndustries().subscribe((data) => {
        this.industries = data;
      });
      this.searchedForIndustries = false;
    }
  }
}
