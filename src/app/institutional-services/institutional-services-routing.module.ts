import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddInstitutionalServicesComponent } from './add-institutional-services/add-institutional-services.component';
import { ListInstitutionalServicesComponent } from './list-institutional-services/list-institutional-services.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'add-institutional-services',
        component: AddInstitutionalServicesComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'list-institutional-service',
        component: ListInstitutionalServicesComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InstitutionalServicesRoutingModule { }
