import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { LogoutComponent } from './logout/logout.component';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { SignUpComponent } from './sign-up/sign-up.component';

@NgModule({
  declarations: [LoginComponent, LogoutComponent, SignUpComponent],
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  exports: [LoginComponent, LogoutComponent],
})
export class AuthModule {}
