import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';
import {
  EnrolmentRequestModel,
  SupplierDocumentModel,
  SupplierModel,
} from 'src/app/suppliers/supplier.model';
import { SupplierService } from 'src/app/suppliers/supplier.service';
import { UtilsService } from '../shared/services/utils.service';
import { UserFilter, UserModel, UserPage } from './users/user.model';
import { UserService } from './users/user.service';

@Component({
  selector: 'app-pcp-admin',
  templateUrl: './pcp-admin.component.html',
})
export class PcpAdminComponent implements OnInit {
  supplier: SupplierModel;
  documents: SupplierDocumentModel[] = [];
  principal: AuthenticationResponse;
  enrollments: EnrolmentRequestModel[] = [];
  users: UserModel[] = [];
  isEconomicAgent = false;
  filter = {} as UserFilter;
  page: UserPage;
  maxSize = 15;
  currentPage = 1;

  constructor(
    private authService: AuthService,
    private supplierService: SupplierService,
    private userService: UserService,
    private utils: UtilsService
  ) {
    this.supplier = {} as SupplierModel;
  }

  ngOnInit() {
    // this.authService.getPrincipal().subscribe((data) => {
    //   this.principal = data;
    // });
    this.principal = this.authService.getPrincipal();

    if (this.principal != null) {
      if (
        this.principal.role == 'ECONOMIC_AGENT' ||
        this.principal.role == 'REPRESENTATIVE'
      ) {
        this.isEconomicAgent = true;
      } else {
        this.isEconomicAgent = false;
      }

      let supplierNuit =
        this.principal.role == 'REPRESENTATIVE'
          ? this.principal.supplierNuit
          : this.principal.username;
      this.supplierService.findSupplier(supplierNuit).subscribe((response) => {
        this.supplier = response;
      });

      this.supplierService
        .findSupplierDocuments(supplierNuit)
        .subscribe((response) => {
          this.documents = response;
        });

      this.supplierService
        .findEnrolmentRequests(supplierNuit)
        .subscribe((data) => {
          this.enrollments = data;
        });

      if (!this.isEconomicAgent) {
        if (this.principal.provinceCode != '1100000000') {
          this.filter.provinceId = this.principal.provinceId;
        }

        this.filter.enabled = false;
        this.filter.validated = false;
        this.userService
          .findUsers(this.utils.cleanFilter(this.filter))
          .subscribe((response) => {
            this.users = response.content;
          });
      }
    }
  }
}
