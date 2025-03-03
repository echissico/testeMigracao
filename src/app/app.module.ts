import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {
  NgModule,
  ErrorHandler,
  LOCALE_ID,
  CUSTOM_ELEMENTS_SCHEMA,
} from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { AppRoutingModule } from './app-routing.module';
import { SharedModule } from './shared/shared.module';
//import { FooterModule } from './generic/footer/footer.module';

import { AppComponent } from './app.component';
import { HeaderComponent } from './generic/header/header.component';
import { TopbarComponent } from './generic/header/top-bar/top-bar.component';
import { HomeComponent } from './generic/home/home.component';
import { PaymentSectionComponent } from './generic/body/payment-section/payment-section.component';
import { ServicesSectionComponent } from './generic/body/services-section/services-section.component';
import { LegislationSectionComponent } from './generic/body/legislation-section/legislation-section.component';
import { FooterComponent } from './generic/footer/footer.component';
import { PaymentComponent } from './generic/pages/payment/payment.component';
import { AssociateServiceComponent } from './generic/pages/associate-service/associate-service.component';

import { GenericLayoutComponent } from './layouts/generic-layout/generic-layout.component';
import { CreateAccountComponent } from './generic/pages/citzen/create-account.component';
import { LoginComponent } from './generic/pages/login/login.component';
import { LegislacaoComponent } from './generic/pages/legislation/legislation.component';
import { MenuComponent } from './generic/menu/menu.component';
import { SespeLayoutComponent } from './layouts/sespe-layout/sespe-layout.component';
import { ServiceListComponent } from './generic/pages/services/services.component';
import { ParametrizationServiceComponent } from './generic/pages/parametrization-service/parametrization-service.component';
import { GerarNotificacaoComponent } from './generic/pages/gerar-notificacao/gerar-notificacao.component';
import { NotFoundComponent } from './generic/pages/not-found/not-found.component';
import { AddServiceComponent } from './generic/pages/services/add-service.component';
import { CreateUserComponent } from './generic/pages/users/create-user.component';
import { UpdateUserComponent } from './generic/pages/users/update-user.component';
import { RecoverPasswordComponent } from './generic/pages/recover-password/recover-password.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    TopbarComponent,
    PaymentSectionComponent,
    ServicesSectionComponent,
    LegislationSectionComponent,
    FooterComponent,
    AssociateServiceComponent,
    GenericLayoutComponent,
    HomeComponent,
    CreateAccountComponent,
    LoginComponent,
    LegislationSectionComponent,
    PaymentSectionComponent,
    ServicesSectionComponent,
    LegislacaoComponent,
    CreateAccountComponent,
    MenuComponent,
    SespeLayoutComponent,
    ServiceListComponent,
    ParametrizationServiceComponent,
    GerarNotificacaoComponent,
    PaymentComponent,
    AddServiceComponent,
    CreateUserComponent,
    UpdateUserComponent,
    RecoverPasswordComponent,
    NotFoundComponent,
  ],
  exports: [],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule,
    FontAwesomeModule,
    ReactiveFormsModule,
    SharedModule,
  ],
  providers: [],

  bootstrap: [AppComponent],
})
export class AppModule {}
