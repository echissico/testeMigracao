import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientService } from './client.service';
import { LoginComponent } from './login/login.component';
import { SharedModule } from '../shared/shared.module';
import { SignUpComponent } from './sign-up/sign-up.component';
import { AppRoutingModule } from '../app-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { AlertModule } from '../shared/components/alert';
import { LogoutComponent } from './logout/logout.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { AdminSignUpComponent } from './admin-sign-up/admin-sign-up.component';
import { RecoverPasswordComponent } from './recover-password/recover-password.component';
import { AdminEditUserComponent } from './admin-edit-user/admin-edit-user.component';
import { LoginCitizenComponent } from './login-citizen/login-citizen.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';

@NgModule({
  declarations: [LoginComponent, SignUpComponent, LogoutComponent, AdminSignUpComponent, RecoverPasswordComponent, AdminEditUserComponent, LoginCitizenComponent, LoginAdminComponent],
  imports: [
    CommonModule,
    SharedModule,
    AppRoutingModule,
    ReactiveFormsModule,
    AlertModule,
    NgSelectModule,
  ],
  providers: [ClientService],
  exports: [LoginComponent],
})
export class SecurityModule {}
