import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { SharedModule } from '../shared/shared.module';
import { CatalogComponent } from './catalog.component';
import { ItemComponent } from './item/item.component';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { RequestItemInclusionComponent } from './request-item-inclusion/request-item-inclusion.component';
import { RequestItemUpdateComponent } from './request-item-update/request-item-update.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { AlertModule } from '../shared/components/alert';

@NgModule({
  declarations: [
    CatalogComponent,
    ItemComponent,
    RequestItemInclusionComponent,
    RequestItemUpdateComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    NgSelectModule,
    PaginationModule,
    ReactiveFormsModule,
    AlertModule,
  ],
})
export class CatalogModule {}
