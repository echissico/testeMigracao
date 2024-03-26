import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddEnterpriseComponent } from './add-enterprise/add-enterprise.component';
import { ConsultListEnterpriseComponent } from './consult-list-enterprise/consult-list-enterprise.component';
import { EditEnterpriseComponent } from './edit-enterprise/edit-enterprise.component';
import { ListEnterprisesComponent } from './list-enterprises/list-enterprises.component';
import { ViewEnterpriseComponent } from './view-enterprise/view-enterprise.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'list-enterprises',
        component: ListEnterprisesComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'view-enterprise/:uuid',
        component: ViewEnterpriseComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'edit-enterprise/:uuid',
        component: EditEnterpriseComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'add-enterprise',
        component: AddEnterpriseComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'consult-list-enterprise',
        component: ConsultListEnterpriseComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EnterpriseRoutingModule {}
