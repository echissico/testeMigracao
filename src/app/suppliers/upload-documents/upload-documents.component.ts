import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { EnrolmentRequestModel } from '../supplier.model';
import { SupplierService } from '../supplier.service';

@Component({
  selector: 'app-upload-documents',
  templateUrl: './upload-documents.component.html',
  styleUrls: ['./upload-documents.component.css'],
})
export class UploadDocumentsComponent implements OnInit {
  principal: AuthenticationResponse;
  isEnrolled = false;
  enrolRequestForm: FormGroup;
  enrolRequest: EnrolmentRequestModel;

  constructor(
    fb: FormBuilder,
    private supplierService: SupplierService,
    private authService: AuthService,
    private utils: UtilsService,
    private router: Router
  ) {
    this.enrolRequest = {} as EnrolmentRequestModel;
  }

  ngOnInit(): void {
    // this.authService.getPrincipal().subscribe((data)=>{
    //   this.principal = data;
    // });
    // this.principal = this.authService.getPrincipal();
    // this.supplierService
    //   .findEnrolmentRequest(this.principal.username)
    //   .subscribe((data) => {
    //     this.enrolRequest = data;
    //     console.log(this.enrolRequest);
    //   });
  }

  submitRequest() {
    console.log('Submitting enrolment request...');
    this.supplierService
      .submitRequest(this.enrolRequest.id)
      .subscribe((data) => {
        console.log(this.enrolRequest);
        this.utils.giveFeedack('Solicitacao submetida com sucesso');
        this.router.navigate(['/admin']);
      });
  }
}
