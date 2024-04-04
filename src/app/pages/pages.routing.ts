import { Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';
import { RegisterComponent } from './register/register.component';
import { PreRegisterEnterprisesComponent } from '../enterprise/pre-register-enterprises/pre-register-enterprises.component';
import { RecoverPasswordComponent } from './recover-password/recover-password.component';
import { PreRegisterTouristLicensingComponent } from '../tourist-licensing/pre-register-tourist-licensing/pre-register-tourist-licensing.component';
import { PreRegisterMenuComponent } from './pre-register-menu/pre-register-menu.component';
import { AuthGuard } from '../auth/auth.guard';
import { CitizenPaymentComponent } from '../payment/citizen-payment/citizen-payment.component';

export const PagesRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: HomeComponent,
      },
      {
        path: 'termos-e-condicoes',
        component: TermsAndConditionsComponent,
      },
      {
        path: 'contacte-nos',
        component: ContactComponent,
      },
      {
        path: 'pre-registo',
        component: PreRegisterEnterprisesComponent,
        // canActivate: [AuthGuard, FirstLoginGuardService],
      },
      {
        path: 'recuperar-senha',
        component: RecoverPasswordComponent,
      },
      {
        path: 'pre-registo-licencimanento',
        component: PreRegisterTouristLicensingComponent,
      },
      {
        path: 'pre-registo-menu',
        component: PreRegisterMenuComponent,
      },
      {
        path: 'cidadao',
        component: CitizenPaymentComponent,
      },
    ],
  },
];
