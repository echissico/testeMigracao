import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaymentComponent } from './generic/pages/payment/payment.component';
import { GenericLayoutComponent } from './layouts/generic-layout/generic-layout.component';
import { AssociateServiceComponent } from './generic/pages/associate-service/associate-service.component';
import { HomeComponent } from './generic/home/home.component';
import { CreateAccountComponent } from './generic/pages/citzen/create-account.component';
import { LoginComponent } from './generic/pages/login/login.component';
import { LegislacaoComponent } from './generic/pages/legislation/legislation.component';
import { SespeLayoutComponent } from './layouts/sespe-layout/sespe-layout.component';
import { ServiceListComponent } from './generic/pages/services/services.component';
import { ParametrizationServiceComponent } from './generic/pages/parametrization-service/parametrization-service.component';
import { GerarNotificacaoComponent } from './generic/pages/gerar-notificacao/gerar-notificacao.component';
import { NotFoundComponent } from './generic/pages/not-found/not-found.component';
import { AddServiceComponent } from './generic/pages/services/add-service.component';
import { CreateUserComponent } from './generic/pages/users/create-user.component';
import { UpdateUserComponent } from './generic/pages/users/update-user.component';
import { RecoverPasswordComponent } from './generic/pages/recover-password/recover-password.component';

const routes: Routes = [
  {
    path: '',
    component: GenericLayoutComponent,
    //canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'home', // Redireciona para 'home' dentro do GenericLayoutComponent
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: 'create-account',
        component: CreateAccountComponent,
      },
      {
        path: 'login',
        component: LoginComponent,
      },
      {
        path: 'legislacao',
        component: LegislacaoComponent,
      },
      { path: 'app-payment', component: PaymentComponent },
      {
        path: 'gerar-notificacao',
        component: GerarNotificacaoComponent,
      },
      {
        path: 'create-user',
        component: CreateUserComponent,
      },
    ],
  },

  {
    path: 'sespe',
    component: SespeLayoutComponent,
    //canActivate: [AuthGuard],
    children: [
      {
        path: 'create-institution-branch',
        component: HomeComponent,
      },
      {
        path: 'app-create-service',
        component: ServiceListComponent,
      },
      {
        path: 'app-add-service',
        component: AddServiceComponent,
      },
      {
        path: 'parametrization-service',
        component: ParametrizationServiceComponent,
      },
      {
        path: 'associate-service',
        component: AssociateServiceComponent,
      },
      {
        path: 'app-payment',
        component: PaymentComponent,
      },
      {
        path: 'gerar-notificacao',
        component: GerarNotificacaoComponent,
      },
      {
        path: 'create-user',
        component: CreateUserComponent,
      },
      {
        path: 'update-user',
        component: UpdateUserComponent,
      },
      {
        path: 'recover-password',
        component: RecoverPasswordComponent,
      },
    ],
  },

  { path: '**', component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
