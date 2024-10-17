import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CarouselModule } from 'ngx-bootstrap/carousel';
import { ChartsModule } from 'ng2-charts';
import { NgSelectModule } from '@ng-select/ng-select';

import { HomeComponent } from './home.component';
import { SharedModule } from '../shared/shared.module';
import { SliderComponent } from './slider/slider.component';
import { HomeStatsComponent } from './stats/home-stats.component';
import { RouterModule } from '@angular/router';
import { TendersModule } from '../tenders/tenders.module';
import { PaginationModule } from 'ngx-bootstrap/pagination';
// import { ServiceBlockComponent } from './service-block/service-block.component';



@NgModule({
  declarations: [
    HomeComponent, 
    SliderComponent, 
    // HomeStatsComponent, ServiceBlockComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    CarouselModule,
    RouterModule,
    ChartsModule,
    NgSelectModule,
    TendersModule,
    PaginationModule
  ],
  exports: [
    HomeComponent,
    // HomeStatsComponent
  ]
})
export class HomeModule { }
