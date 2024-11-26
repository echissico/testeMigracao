import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PaginationModule } from 'ngx-bootstrap/pagination';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { SharedModule } from '../shared/shared.module';
import { SuppliersComponent } from './suppliers.component';
import { SupplierDetailsComponent } from './supplier-details/supplier-details.component';
import { AlertModule } from '../shared/components/alert/alert.module';
import { PreventedSuppliersComponent } from './prevented-suppliers/prevented-suppliers.component';
import { EnrolmentRequestComponent } from './enrolment-request/enrolment-request.component';
import { EnrolmentUpdateRequestComponent } from './enrolment-update-request/enrolment-update-request.component';
import { UploadDocumentsComponent } from './upload-documents/upload-documents.component';
import { AccordionModule } from 'ngx-bootstrap/accordion';

@NgModule({
  declarations: [
    SuppliersComponent,
    SupplierDetailsComponent,
    PreventedSuppliersComponent,
    EnrolmentRequestComponent,
    EnrolmentUpdateRequestComponent,
    UploadDocumentsComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    AlertModule,
    FontAwesomeModule,
    PaginationModule,
    AccordionModule.forRoot(),
  ],
  exports: [SupplierDetailsComponent],
})
export class SuppliersModule {}
