import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccordionModule } from 'ngx-bootstrap/accordion';

import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { SharedModule } from '../shared/shared.module';
import { LegislationComponent } from './legislation/legislation.component';
import { FaqComponent } from './faq/faq.component';
import { SupplierRegistrationComponent } from './supplier-registration/supplier-registration.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertModule } from '../shared/components/alert/alert.module';
import { AppRoutingModule } from '../app-routing.module';


@NgModule({
  declarations: [
    AboutComponent, 
    ContactComponent, 
    LegislationComponent, 
    FaqComponent, 
    SupplierRegistrationComponent, 
    NotFoundComponent
  ],
  imports: [
    CommonModule,
    AppRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    AlertModule,
    AccordionModule.forRoot(),
  ]
})
export class PagesModule { }
