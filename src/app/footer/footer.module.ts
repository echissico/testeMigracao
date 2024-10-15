import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterWidgetComponent } from './footer-widget/footer-widget.component';
import { FooterComponent } from './footer.component';
import { AppRoutingModule } from '../app-routing.module';



@NgModule({
  declarations: [FooterWidgetComponent, FooterComponent],
  imports: [
    CommonModule,
    AppRoutingModule
  ],
  exports: [
    FooterComponent
  ]
})
export class FooterModule { }
