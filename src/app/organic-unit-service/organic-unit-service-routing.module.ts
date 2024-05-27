import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ParameterizeServiceComponent } from './parameterize-rate/parameterize-service.component';
import { ListParameterizeServiceComponent } from './list-parameterize-rate/list-parameterize-service.component';
import { ActivateRateComponent } from './activate-rate/activate-rate.component';

const routes: Routes = [
   {
    path: 'parametrizar',
    component: ParameterizeServiceComponent,
  },
  {
    path: 'listar-parametrizar',
    component: ListParameterizeServiceComponent,
  },

  {
    path: 'activar-taxa',
    component: ActivateRateComponent,
  },
  {
    path: 'inactivar-taxa',
    component: ActivateRateComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrganicUnitServiceRoutingModule { }
