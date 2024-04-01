import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { FixedPluginComponent } from './components/fixedplugin/fixedplugin.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PagefooterComponent } from './components/pagefooter/pagefooter.component';
import { PagerControlsComponent } from './pager/pager-controls/pager-controls.component';
import { FilterPipe } from './components/pipes/Filter.pipe';
import { EnumToStringPipe } from './components/pipes/mrnet.pipe';

@NgModule({
  declarations: [
    FixedPluginComponent,
    FooterComponent,
    NavbarComponent,
    PagefooterComponent,
    EnumToStringPipe,
    PagerControlsComponent,
    FilterPipe
  ],
  imports: [CommonModule, RouterModule],
  exports: [
    FixedPluginComponent,
    FooterComponent,
    NavbarComponent,
    PagefooterComponent,
    EnumToStringPipe,
    PagerControlsComponent,
    FilterPipe
  ],
})
export class SharedModule {}
