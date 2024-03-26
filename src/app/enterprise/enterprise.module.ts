import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditEnterpriseComponent } from './edit-enterprise/edit-enterprise.component';
import { ViewEnterpriseComponent } from './view-enterprise/view-enterprise.component';
import { ListEnterprisesComponent } from './list-enterprises/list-enterprises.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EnterpriseRoutingModule } from './enterprise-routing.module';
import { AddEnterpriseComponent } from './add-enterprise/add-enterprise.component';
import { PreRegisterEnterprisesComponent } from './pre-register-enterprises/pre-register-enterprises.component';
import { SharedModule } from '../shared/shared.module';
import { ConsultListEnterpriseComponent } from './consult-list-enterprise/consult-list-enterprise.component';

@NgModule({
  declarations: [
    PreRegisterEnterprisesComponent,
    EditEnterpriseComponent,
    ViewEnterpriseComponent,
    ListEnterprisesComponent,
    AddEnterpriseComponent,
    ConsultListEnterpriseComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    EnterpriseRoutingModule,
    FormsModule,
    SharedModule,
  ],
})
export class EnterpriseModule {}
