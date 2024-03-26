import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { SharedModule } from '../shared/shared.module';

import { LicenseListComponent } from './license-list/license-list.component';
import { LicenseRequestComponent } from './license-request/license-request.component';
import { TouristLicensingRoutingModule } from './tourist-licensing-routing.module';
import { PreRegisterTouristLicensingComponent } from './pre-register-tourist-licensing/pre-register-tourist-licensing.component';

@NgModule({
  declarations: [
    LicenseListComponent,
    LicenseRequestComponent,
    PreRegisterTouristLicensingComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TouristLicensingRoutingModule,
    FormsModule,
    SharedModule,
  ],
})
export class TouristLicensigModule {}
