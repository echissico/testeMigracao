import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssignConformanceComponent } from './assign-conformance/assign-conformance.component';
import { ListConformanceEligibleComponent } from './list-conformance-eligible/list-conformance-eligible.component';
import { ListConformancesComponent } from './list-conformances/list-conformances.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'list-conformance-eligible',
        component: ListConformanceEligibleComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'assign-conformance/:uuid',
        component: AssignConformanceComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'list-conformances',
        component: ListConformancesComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ConformanceRoutingModule {}
