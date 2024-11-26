import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';
import {
  EnrolmentRequestModel,
  SupplierDocumentModel,
  SupplierModel,
} from 'src/app/suppliers/supplier.model';
import { SupplierService } from 'src/app/suppliers/supplier.service';

@Component({
  selector: 'app-supplier-dashboard',
  templateUrl: './supplier-dashboard.component.html',
})
export class SupplierDashboardComponent implements OnInit {
  supplier: SupplierModel;
  documents: SupplierDocumentModel[] = [];
  principal: AuthenticationResponse;
  enrollments: EnrolmentRequestModel[] = [];

  constructor(
    private authService: AuthService,
    private supplierService: SupplierService
  ) {
    this.supplier = {} as SupplierModel;
  }

  ngOnInit() {
    // this.authService.getPrincipal().subscribe((data) => {
    //   this.principal = data;
    // });
    this.principal = this.authService.getPrincipal();
    if (this.principal != null) {
      this.supplierService
        .findSupplier(this.principal.username)
        .subscribe((response) => {
          this.supplier = response;
        });

      this.supplierService
        .findSupplierDocuments(this.principal.username)
        .subscribe((response) => {
          this.documents = response;
        });

      this.supplierService
        .findEnrolmentRequests(this.principal.username)
        .subscribe((data) => {
          this.enrollments = data;
          console.log(data);
        });
    }
  }
}
