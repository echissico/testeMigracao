import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PcpAdminComponent } from './pcp-admin.component';
import { SharedModule } from '../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertModule } from '../shared/components/alert/alert.module';
import { AdminNavComponent } from './admin-nav/admin-nav.component';
import { AppRoutingModule } from '../app-routing.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { UsersComponent } from './users/users.component';
import { AddUserComponent } from './users/add-user/add-user.component';
import { ChangePasswordComponent } from './users/change-password/change-password.component';
import { SupplierDashboardComponent } from './supplier-dashboard/supplier-dashboard.component';
import { SuppliersModule } from '../suppliers/suppliers.module';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { NgSelectModule } from '@ng-select/ng-select';
import { HomeModule } from '../home/home.module';
import { ValidateUserComponent } from './users/validate-user/validate-user.component';
import { EditUserComponent } from './users/edit-user/edit-user.component';
import { ListFaqsComponent } from './faq/list-faqs/list-faqs.component';
import { AddFaqComponent } from './faq/add-faq/add-faq.component';
import { EditFaqComponent } from './faq/edit-faq/edit-faq.component';
import { AddRepresentativeComponent } from './users/add-representative/add-representative.component';
import { DocumentCategoryComponent } from './document/document-category/document-category.component';
import { AddDocumentComponent } from './document/add-document/add-document.component';
import { EditDocumentComponent } from './document/edit-document/edit-document.component';
import { ListDocumentsComponent } from './document/list-documents/list-documents.component';



@NgModule({
  declarations: [PcpAdminComponent, AdminNavComponent, UsersComponent, AddUserComponent, ChangePasswordComponent, SupplierDashboardComponent, ValidateUserComponent, EditUserComponent, ListFaqsComponent, AddFaqComponent, EditFaqComponent, AddRepresentativeComponent, DocumentCategoryComponent, AddDocumentComponent, EditDocumentComponent, ListDocumentsComponent],
  imports: [
    CommonModule,
    SharedModule,
    ReactiveFormsModule,
    AlertModule,
    AppRoutingModule,
    FontAwesomeModule,
    SuppliersModule,
    PaginationModule,
    FormsModule,
    NgSelectModule,
    HomeModule
  ]
})
export class PcpAdminModule { }
