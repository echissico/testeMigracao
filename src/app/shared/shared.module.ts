import { NgModule } from '@angular/core';
import { PageHeaderComponent } from './components/page-header/page-header.component';
import { PageContentComponent } from './components/page-content/page-content.component';
import { SearchBoxComponent } from './components/search-box/search-box.component';
import { AlertModule } from './components/alert/alert.module';
import { CommonModule } from '@angular/common';
import { ProgressBarComponent } from './components/progress-bar/progress-bar.component';
import { ToastrComponent } from './components/toastr/toastr.component';

@NgModule({
  declarations: [
    PageHeaderComponent,
    PageContentComponent,
    SearchBoxComponent,
    ProgressBarComponent,
    ToastrComponent,
  ],
  exports: [
    PageHeaderComponent,
    PageContentComponent,
    SearchBoxComponent,
    ToastrComponent,
  ],
  imports: [CommonModule, AlertModule],
})
export class SharedModule {}
