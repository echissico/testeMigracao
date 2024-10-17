import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule, ErrorHandler, LOCALE_ID } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { AuthInterceptor } from './security/interceptors/auth-interceptor';
import { GlobalErrorHandler } from './security/global-error-handler';
import { ErrorHandlerInterceptor } from './security/error-handler-interceptor';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterModule } from './footer/footer.module';
import { HeaderModule } from './header/header.module';
import { HomeModule } from './home/home.module';
import { TendersModule } from './tenders/tenders.module';
import { ContractsModule } from './contracts/contracts.module';
import { CatalogModule } from './catalog/catalog.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { SharedModule } from './shared/shared.module';
import { PagesModule } from './pages/pages.module';
import { SecurityModule } from './security/security.module';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ContractingPlanModule } from './contracting-plan/contracting-plan.module';
import { ReferencePricesModule } from './reference-prices/reference-prices.module';
import { NetworkInterceptor } from './shared/interceptors/network.interceptor';
import { PcpAdminModule } from './pcp-admin/pcp-admin.module';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { EffectiveModule } from './effective/effective.module';
import { CitizenLayoutComponent } from './layouts/citizen-layout/citizen-layout.component';
import { CitizenServicesPageComponent } from './citizen-pages/citizen-services-page/citizen-services-page.component';
import { CitizenServicesListComponent } from './citizen-pages/citizen-services-list/citizen-services-list.component';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { PaymentComponent } from './citizen-pages/paymentf/payment/payment.component';
import { RegistrationMatriculaComponent } from './citizen-pages/registration/registration-matricula/registration-matricula.component';
import { RegistrationOwnerComponent } from './citizen-pages/registration/registration-owner/registration-owner.component';
import { RegistrationComponent } from './citizen-pages/registration/registration/registration.component';

@NgModule({
  declarations: [AppComponent, PublicLayoutComponent, 
    AdminLayoutComponent, CitizenLayoutComponent,
    CitizenServicesPageComponent, CitizenServicesListComponent,
    PaymentComponent,
    RegistrationComponent,
    RegistrationMatriculaComponent,
    RegistrationOwnerComponent
],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    SharedModule,
    HeaderModule,
    HomeModule,
    TendersModule,
    ContractsModule,
    EffectiveModule,
    CatalogModule,
    SuppliersModule,
    FooterModule,
    PagesModule,
    SecurityModule,
    HttpClientModule,
    FormsModule,
    ContractingPlanModule,
    ReferencePricesModule,
    FontAwesomeModule,
    PcpAdminModule,
    ReactiveFormsModule
  ],
  providers: [
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorHandlerInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: NetworkInterceptor,
      multi: true,
    },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    //{ provide: LOCALE_ID, useValue: 'pt-PT'},
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
