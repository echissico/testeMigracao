import { NgModule } from '@angular/core';
import { PageHeaderComponent } from './components/page-header/page-header.component';
import { PageContentComponent } from './components/page-content/page-content.component';
import { SearchBoxComponent } from './components/search-box/search-box.component';
import { AlertModule } from './components/alert/alert.module';
import { StatusToStringPipe, StatusDisplayColorPipe, TenderStatusToStringPipe } from './pipes/pcp.pipe';
import { SpinnerComponent } from './components/spinner/spinner.component';
import { CommonModule } from '@angular/common';
import { ProgressBarComponent } from './components/progress-bar/progress-bar.component';
import { ToastrComponent } from './components/toastr/toastr.component';

@NgModule({
    declarations: [
        PageHeaderComponent,
        PageContentComponent,
        SearchBoxComponent,
        StatusToStringPipe,
        StatusDisplayColorPipe,
        TenderStatusToStringPipe,
        SpinnerComponent,
        ProgressBarComponent,
        ToastrComponent
    ],
    exports: [
        PageHeaderComponent,
        PageContentComponent,
        SearchBoxComponent,
        StatusToStringPipe,
        StatusDisplayColorPipe,
        TenderStatusToStringPipe,
        SpinnerComponent,
        ToastrComponent
    ],
    imports: [
        CommonModule,
        AlertModule
    ]
})
export class SharedModule {

}
