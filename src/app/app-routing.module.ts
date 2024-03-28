import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LogoutComponent } from './auth/logout/logout.component';
import { AdminLayoutComponent } from './layouts/admin/admin-layout.component';
import { AuthLayoutComponent } from './layouts/auth/auth-layout.component';

const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./pages/pages.module').then((m) => m.PagesModule),
      },
    ],
  },
  {
    path: 'admin',
    redirectTo: 'admin/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
      },
      {
        path: 'enterprises',
        loadChildren: () =>
          import('./enterprise/enterprise.module').then(
            (m) => m.EnterpriseModule
          ),
      },
      {
        path: 'license',
        loadChildren: () =>
          import('./tourist-licensing/tourist-licensing.module').then(
            (m) => m.TouristLicensigModule
          ),
      },
      {
        path: 'conformance',
        loadChildren: () =>
          import('./conformance/conformance.module').then(
            (m) => m.ConformanceModule
          ),
      },
      {
        path: 'stats',
        loadChildren: () =>
          import(
            './statistical-information/statistical-information.module'
          ).then((m) => m.StatisticalInformationModule),
      },
      {
        path: 'report',
        loadChildren: () =>
          import('./report/report.module').then((m) => m.ReportModule),
      },
      {
        path: 'settings',
        loadChildren: () =>
          import('./settings/settings.module').then((m) => m.SettingsModule),
      },

      {
        path: 'users',
        loadChildren: () =>
          import('./user/user.module').then((m) => m.UserModule),
      },
      {
        path: 'service',
        loadChildren: () =>
          import('./organic-unit-service/organic-unit-service.module').then((m) => m.OrganicUnitServiceModule),
      },
      {
        path: 'payment',
        loadChildren: () =>
          import('./payment/payment.module').then((m) => m.PaymentModule),
      },

      {
        path: 'logout',
        component: LogoutComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
