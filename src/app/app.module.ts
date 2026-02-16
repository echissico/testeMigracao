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
// import { ContractingPlanModule } from './contracting-plan/contracting-plan.module';
import { ReferencePricesModule } from './reference-prices/reference-prices.module';
import { NetworkInterceptor } from './shared/interceptors/network.interceptor';
import { PcpAdminModule } from './pcp-admin/pcp-admin.module';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { EffectiveModule } from './effective/effective.module';
import { CitizenLayoutComponent } from './layouts/citizen-layout/citizen-layout.component';
import { CitizenServicesPageComponent } from './citizen-pages/citizen-services-page/citizen-services-page.component';
import { RateComponent } from './admin/rates/rate/rate.component';
import { RegistrationComponent } from './admin/registration/registration/registration.component';
import { NuitComponent } from './admin/commom/nuit/nuit.component';
import { FilterPipe } from './shared/pipes/Filter.pipe';
import { PaymentComponent } from './admin/payment/payment/payment.component';
import { AlertModule } from './shared/components/alert/alert.module';
import { ToastrComponent } from './shared/components/toastr/toastr.component';
import { CitizenRateComponent } from './citizen-pages/citizen-rates/citizen-rate/citizen-rate.component';
import { CitizenRegistrationComponent } from './citizen-pages/citizen-registration/citizen-registration/citizen-registration.component';
import { PaymentReportComponent } from './report/payment-report/payment-report.component';
import { CertificatePlateNumberComponent } from './report/certificate-plate-number/certificate-plate-number.component';
import { ListPaymentComponent } from './admin/payment/list-payment/list-payment.component';
import { Scenario4Component } from './admin/registration/scenario4/scenario4.component';
import { Scenario3Component } from './admin/registration/scenario3/scenario3.component';
import { Scenario5Component } from './admin/registration/scenario5/scenario5.component';
import { RegistrationMatriculaComponent } from './admin/registration/scenario1/registration-matricula.component';
import { RegistrationOwnerComponent } from './admin/registration/scenario2/registration-owner.component';
import { RegistrationEmissionComponent } from './admin/registration/scenario6/registration-emission.component';
import { Scenario7Component } from './admin/registration/scenario7/scenario7.component';
import { Scenario8Component } from './admin/registration/scenario8/scenario8.component';
import { SortArrayPipe } from './shared/pipes/sort-array.pipe';
import { Scenario9Component } from './admin/registration/scenario9/scenario9.component';
import { SafePipe } from './shared/pipes/safe.pipe';
import { Scenario10Component } from './admin/registration/scenario10/scenario10.component';
import { Scenario11Component } from './admin/registration/scenario11/scenario11.component';
import { Scenario12Component } from './admin/registration/scenario12/scenario12.component';
import { CitizenPagesReceiptIssuanceComponent } from './citizen-pages/citizen-pages-receipt-issuance/citizen-pages-receipt-issuance.component';
import { Scenario15Component } from './admin/registration/scenario15/scenario15.component';
import { LocationStrategy, HashLocationStrategy } from '@angular/common';
import { Scenario14Component } from './admin/registration/scenario14/scenario14.component';
import { CitizenRegistrationRatesComponent } from './citizen-pages/citizen-registration-rates/citizen-registration-rates.component';
import { CheckDrivingLicenseComponent } from './admin/driving-license/check-driving-license/check-driving-license.component';
import { DrivingLicensePersonDetailComponent } from './admin/driving-license/check-driving-license/driving-license-person-detail/driving-license-person-detail.component';
import { DrivingStatusComponent } from './admin/driving-license/check-driving-license/driving-status/driving-status.component';
import { DocIssuedComponent } from './admin/driving-license/check-driving-license/doc-issued/doc-issued.component';
import { DriverLicenseComponent } from './admin/driving-license/check-driving-license/driver-license/driver-license.component';
import { RequestProcessStatusComponent } from './admin/driving-license/check-driving-license/request-process-status/request-process-status.component';
import { RequestForTypeComponent } from './admin/driving-license/check-driving-license/request-for-type/request-for-type.component';
import { RequestCategoryPDPComponent } from './admin/driving-license/check-driving-license/request-category-pdp/request-category-pdp.component';
import { CapitalizePipe } from './shared/pipes/capitalize.pipe';
import { HttpInterceptorService } from './shared/services/spinner-interceptor.service';
import { SearchVehicleComponent } from './admin/vehicle/search-vehicle/search-vehicle.component';
import { OwnerDetailsComponent } from './admin/vehicle/search-vehicle/owner-details/owner-details.component';
import { VehicleDetailsComponent } from './admin/vehicle/search-vehicle/vehicle-details/vehicle-details.component';
import { BuyerDetailsComponent } from './admin/vehicle/search-vehicle/buyer-details/buyer-details.component';
import { AddAppointmentsComponent } from './appointments/add-appointments/add-appointments.component';
import { PaymentProcessingComponent } from './admin/payment/payment-processing/payment-processing.component';
import { ListAppointmentsComponent } from './appointments/list-appointments/list-appointments.component';
import { FingerprintEnrollmentComponent } from './biometric/Fingerprint/fingerprint-enrollment/fingerprint-enrollment.component';
import { FacialCaptureComponent } from './biometric/facial-structure/facial-capture/facial-capture.component';
import { ListAppointmentDrivingLicenseComponent } from './admin/appointment-driving-license/list-appointment-driving-license/list-appointment-driving-license.component';
import { BiometricDataComponent } from './admin/biometric-data/biometric-data.component';


@NgModule({
  declarations: [
    AppComponent,
    PublicLayoutComponent,
    AdminLayoutComponent,
    CitizenLayoutComponent,
    CitizenServicesPageComponent,
    RateComponent,
    PaymentComponent,
    RegistrationComponent,
    RegistrationMatriculaComponent,
    RegistrationOwnerComponent,
    NuitComponent,
    CitizenRateComponent,
    CitizenRegistrationComponent,
    CertificatePlateNumberComponent,
    PaymentReportComponent,
    FilterPipe,
    SafePipe,
    CapitalizePipe,
    SortArrayPipe,
    ListPaymentComponent,
    RegistrationEmissionComponent,
    Scenario4Component,
    Scenario3Component,
    Scenario5Component,
    Scenario7Component,
    Scenario8Component,
    Scenario9Component,
    Scenario10Component,
    Scenario11Component,
    Scenario12Component,
    CitizenPagesReceiptIssuanceComponent,
    Scenario15Component,
    Scenario14Component,
    CitizenRegistrationRatesComponent,
    CheckDrivingLicenseComponent,
    SearchVehicleComponent,
    DrivingLicensePersonDetailComponent,
    DrivingStatusComponent,
    DocIssuedComponent,
    DriverLicenseComponent,
    RequestProcessStatusComponent,
    RequestForTypeComponent,
    RequestCategoryPDPComponent,
    OwnerDetailsComponent,
    BuyerDetailsComponent,
    VehicleDetailsComponent,
    AddAppointmentsComponent,
    PaymentProcessingComponent,
    ListAppointmentsComponent,
    ListAppointmentDrivingLicenseComponent,
    BiometricDataComponent
  ],
  exports: [RateComponent, NuitComponent],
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
    // ContractingPlanModule,
    ReferencePricesModule,
    FontAwesomeModule,
    PcpAdminModule,
    ReactiveFormsModule,
    AlertModule,
    BsDatepickerModule.forRoot()
  ],
  providers: [
    ToastrComponent,

    { provide: ErrorHandler, useClass: GlobalErrorHandler },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorHandlerInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpInterceptorService,
      multi: true,
    },

    {
      provide: HTTP_INTERCEPTORS,
      useClass: NetworkInterceptor,
      multi: true,
    },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    //{ provide: LOCALE_ID, useValue: 'pt-PT'},
  ],

  bootstrap: [AppComponent],
})
export class AppModule {}
