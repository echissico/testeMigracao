import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ParameterizeServiceComponent } from './parameterize-service/parameterize-service.component';
import { ListParameterizeServiceComponent } from './list-parameterize-service/list-parameterize-service.component';

const routes: Routes = [
   {
    path: '',
    children: [
      {
        path: 'parametrizar',
        component: ParameterizeServiceComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'listar-parametrizar',
        component: ListParameterizeServiceComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrganicUnitServiceRoutingModule { }
