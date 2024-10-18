import { filter } from 'rxjs/operators';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { RateService } from '../rates.service';
import { PagerService } from 'src/app/shared/pager/pager.service';
import { Router } from '@angular/router';
import { RateModel } from '../rate.model';

@Component({
  selector: 'app-rate',
  templateUrl: './rate.component.html',
  styleUrls: ['./rate.component.css']
})
export class RateComponent implements OnInit {


  @Output() selectedRateResult = new EventEmitter<any>();

  searchFilter: string = ''
  rates: RateModel [] = []
  rateSelected: RateModel [] = []
  rate = {} as RateModel
  hideSelected: boolean = false
  showSelected: boolean = false

  constructor(
    private rateService: RateService,
    public pagerService: PagerService,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.rateService.getRateServices('').subscribe(
      (response)=>{
        this.rates = response
      }
    )
  }

  onSelectRate($event: any){
    const id = $event.target.value;
    const isChecked = $event.target.checked;
    this.rateSelected = this.rates.filter(r=>r.id == id)
    this.showSelected = true
  }

  onUncheckRate(){
    this.rateSelected = {} as any
    this.showSelected = false
  }

  rateResult() {
    this.rate = this.rateSelected[0]
    this.selectedRateResult.emit(this.rate);
  }


}
