import { Component, OnInit } from '@angular/core';

import { SlideModel } from '../../shared/shared.model';
import { SharedService } from '../../shared/shared.service'
import { Observable } from 'rxjs';

@Component({
  selector: 'pcp-slider',
  templateUrl: './slider.component.html'
})
export class SliderComponent implements OnInit {

  slides$: Observable<SlideModel[]>;

  constructor(private sharedService: SharedService) {}

  ngOnInit(): void {
    this.slides$ = this.sharedService.findFeaturedSlides();
  }

}
