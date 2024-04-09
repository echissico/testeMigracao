import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssignConformanceComponent } from './assign-conformance/assign-conformance.component';
import { ListConformanceComponent } from './list-conformance/list-conformance.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'list-conformance',
        component: ListConformanceComponent,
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

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ConformanceRoutingModule {}
