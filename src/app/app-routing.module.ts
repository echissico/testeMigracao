import { CertificatePlateNumberComponent } from './report/certificate-plate-number/certificate-plate-number.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
// import { ContractingPlanComponent } from './contracting-plan/contracting-plan.component';
import { TendersComponent } from './tenders/tenders.component';
import { ViewTenderComponent } from './tenders/view-tender/view-tender.component';
import { ContractsComponent } from './contracts/contracts.component';
import { CatalogComponent } from './catalog/catalog.component';
import { ReferencePricesComponent } from './reference-prices/reference-prices.component';
import { SupplierRegistrationComponent } from './pages/supplier-registration/supplier-registration.component';
import { SuppliersComponent } from './suppliers/suppliers.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LegislationComponent } from './pages/legislation/legislation.component';
import { FaqComponent } from './pages/faq/faq.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { LoginComponent } from './security/login/login.component';
import { RequestItemInclusionComponent } from './catalog/request-item-inclusion/request-item-inclusion.component';
import { PreventedSuppliersComponent } from './suppliers/prevented-suppliers/prevented-suppliers.component';
import { SignUpComponent } from './security/sign-up/sign-up.component';
import { DirectAwardComponent } from './tenders/direct-award/direct-award.component';
import { UsersComponent } from './pcp-admin/users/users.component';
import { AddUserComponent } from './pcp-admin/users/add-user/add-user.component';
import { ChangePasswordComponent } from './pcp-admin/users/change-password/change-password.component';
import { LogoutComponent } from './security/logout/logout.component';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { ValidateUserComponent } from './pcp-admin/users/validate-user/validate-user.component';
import { RegisterPriceComponent } from './reference-prices/register-price/register-price.component';
import { EditUserComponent } from './pcp-admin/users/edit-user/edit-user.component';
import { ListFaqsComponent } from './pcp-admin/faq/list-faqs/list-faqs.component';
import { AddFaqComponent } from './pcp-admin/faq/add-faq/add-faq.component';
import { EditFaqComponent } from './pcp-admin/faq/edit-faq/edit-faq.component';
import { AddRepresentativeComponent } from './pcp-admin/users/add-representative/add-representative.component';
import { ListDocumentsComponent } from './pcp-admin/document/list-documents/list-documents.component';
import { AddDocumentComponent } from './pcp-admin/document/add-document/add-document.component';
import { EditDocumentComponent } from './pcp-admin/document/edit-document/edit-document.component';
import { BeneficiaryReportComponent } from './effective/beneficiary-report/beneficiary-report.component';
import { CitizenLayoutComponent } from './layouts/citizen-layout/citizen-layout.component';
import { CitizenServicesPageComponent } from './citizen-pages/citizen-services-page/citizen-services-page.component';
import { WelcomeComponent } from './admin/welcome/welcome.component';
import { RegistrationComponent } from './admin/registration/registration/registration.component';
import { PaymentComponent } from './admin/payment/payment/payment.component';
import { AdminSignUpComponent } from './security/admin-sign-up/admin-sign-up.component';
import { RecoverPasswordComponent } from './security/recover-password/recover-password.component';
import { PaymentReportComponent } from './report/payment-report/payment-report.component';
import { ListPaymentComponent } from './admin/payment/list-payment/list-payment.component';
import { Scenario4Component } from './admin/registration/scenario4/scenario4.component';
import { Scenario3Component } from './admin/registration/scenario3/scenario3.component';
import { Scenario5Component } from './admin/registration/scenario5/scenario5.component';
import { RegistrationMatriculaComponent } from './admin/registration/scenario1/registration-matricula.component';
import { RegistrationOwnerComponent } from './admin/registration/scenario2/registration-owner.component';
import { RegistrationEmissionComponent } from './admin/registration/scenario6/registration-emission.component';
import { CitizenPagesReceiptIssuanceComponent } from './citizen-pages/citizen-pages-receipt-issuance/citizen-pages-receipt-issuance.component';
import { CitizenRegistrationRatesComponent } from './citizen-pages/citizen-registration-rates/citizen-registration-rates.component';
import { CheckDrivingLicenseComponent } from './admin/driving-license/check-driving-license/check-driving-license.component';
import { AdminEditUserComponent } from './security/admin-edit-user/admin-edit-user.component';
import { LoginCitizenComponent } from './security/login-citizen/login-citizen.component';
import { AuthGuard } from './security/auth.guard';
import { AddAppointmentsComponent } from './appointments/add-appointments/add-appointments.component';
import { SearchVehicleComponent } from './admin/vehicle/search-vehicle/search-vehicle.component';
import { ListAppointmentsComponent } from './appointments/list-appointments/list-appointments.component';
import { FingerprintEnrollmentComponent } from './biometric/Fingerprint/fingerprint-enrollment/fingerprint-enrollment.component';
import { ListAppointmentDrivingLicenseComponent } from './admin/appointment-driving-license/list-appointment-driving-license/list-appointment-driving-license.component';
import { BiometricDataComponent } from './admin/biometric-data/biometric-data.component';

const listAppointmentStatus = {
const fingerprintEnrollment = { path: 'impressao-digital', component: FingerprintEnrollmentComponent };

  path: 'consultar-marcacao',
  component: ListAppointmentsComponent,
};

const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    //pathMatch: 'full',
    children: [
      { path: '', component: HomeComponent, pathMatch: 'full' },
      // { path: 'plano-de-contratacao', component: ContractingPlanComponent },
      { path: 'concursos', component: TendersComponent },
      { path: 'concursos/:number', component: ViewTenderComponent },
      { path: 'ajustes-directos', component: DirectAwardComponent },
      { path: 'contratos', component: ContractsComponent },
      { path: 'consultar-bens-e-servicos', component: CatalogComponent },
      {
        path: 'solicitar-inclusao-de-novo-item',
        component: RequestItemInclusionComponent,
      },
      { path: 'precos-de-referencia', component: ReferencePricesComponent },
      { path: 'cadastro-unico', component: SupplierRegistrationComponent },
      { path: 'consultar-inscricao', component: SuppliersComponent },
      {
        path: 'fornecedores-impedidos',
        component: PreventedSuppliersComponent,
      },
      { path: 'beneficiarios-efetivos', component: BeneficiaryReportComponent },
      { path: 'servicos-disponiveis', component: AboutComponent },
      { path: 'contacte-nos', component: ContactComponent },
      { path: 'legislacao', component: LegislationComponent },
      { path: 'perguntas-frequentes', component: FaqComponent },
      { path: 'criar-conta', component: SignUpComponent },
      { path: 'login', component: LoginComponent },
      { path: 'login-utente', component: LoginCitizenComponent },
      { path: 'recuperar-senha', component: RecoverPasswordComponent },

      { path: 'logout', component: LogoutComponent },
      { path: 'logout', component: LogoutComponent },
    ],
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', component: WelcomeComponent },
      { path: 'servicos', component: RegistrationComponent },
      { path: 'cenario1', component: RegistrationMatriculaComponent },
      { path: 'cenario2', component: RegistrationEmissionComponent },
      { path: 'cenario5', component: Scenario5Component },
      { path: 'cenario4', component: Scenario4Component },
      { path: 'cenario3', component: Scenario3Component },
      { path: 'proprietario', component: RegistrationOwnerComponent },
      { path: 'pagamento', component: PaymentComponent },
      // users
      { path: 'cadastrar-utilizador', component: AdminSignUpComponent },
      { path: 'manter-utilizador', component: AdminEditUserComponent },
      { path: 'report', component: PaymentReportComponent },
      { path: 'certificate', component: CertificatePlateNumberComponent },
      { path: 'consular-pagamento', component: ListPaymentComponent },
      { path: 'registar-item', component: RequestItemInclusionComponent },
      { path: 'registar-preco-de-mercado', component: RegisterPriceComponent },
      { path: 'consultar-utilizadores', component: UsersComponent },
      {
        path: 'listar-agendamentos',
        component: ListAppointmentDrivingLicenseComponent,
      },
      {
        path: 'dados-biometricos/:licenseNumber',
        component: BiometricDataComponent,
      },
      // { path: 'cadastrar-utilizador2', component: AddUserComponent },
      { path: 'cadastrar-representante', component: AddRepresentativeComponent,},
      { path: 'trocar-senha', component: ChangePasswordComponent },
      { path: 'definicoes', component: EditUserComponent },
      { path: 'validar-conta/:username', component: ValidateUserComponent },
      { path: 'perguntas-frequentes', component: ListFaqsComponent },
      { path: 'adicionar-pergunta-frequente', component: AddFaqComponent },
      { path: 'editar-pergunta-frequente/:id', component: EditFaqComponent },
      { path: 'gerir-documentos', component: ListDocumentsComponent },
      { path: 'adicionar-documento', component: AddDocumentComponent },
      { path: 'editar-documento/:id', component: EditDocumentComponent },
      { path: 'carta', component: CheckDrivingLicenseComponent },
      { path: 'veiculo', component: SearchVehicleComponent },
      { path: 'logout', component: LogoutComponent },

      listAppointmentStatus,
      fingerprintEnrollment,

    ],
  },
  {
    path: 'cidadao',
    component: CitizenLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', component: CitizenServicesPageComponent },
      { path: 'servicos', component: CitizenRegistrationRatesComponent },
      { path: 'marcacao', component: AddAppointmentsComponent },
      { path: 'recibo', component: CitizenPagesReceiptIssuanceComponent },
      { path: 'trocar-senha', component: ChangePasswordComponent },
      { path: 'logout', component: LogoutComponent },
      listAppointmentStatus,
      fingerprintEnrollment,
    ],
  },
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
