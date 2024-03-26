import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PagesRoutes } from './pages.routing';

import { ContactComponent } from './contact/contact.component';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';
import { HomeComponent } from './home/home.component';
import { SharedModule } from '../shared/shared.module';
import { AuthModule } from '../auth/auth.module';
import { RegisterComponent } from './register/register.component';
import { RecoverPasswordComponent } from './recover-password/recover-password.component';
import { PreRegisterMenuComponent } from './pre-register-menu/pre-register-menu.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(PagesRoutes),
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    AuthModule,
  ],
  declarations: [
    HomeComponent,
    ContactComponent,
    TermsAndConditionsComponent,
    RegisterComponent,
    RecoverPasswordComponent,
    PreRegisterMenuComponent,
  ],
})
export class PagesModule {}
