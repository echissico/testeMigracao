import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LicenseListComponent } from './license-list/license-list.component';
import { LicenseRequestComponent } from './license-request/license-request.component';


const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'license-request',
        component: LicenseRequestComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'license-list',
        component: LicenseListComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TouristLicensingRoutingModule {}