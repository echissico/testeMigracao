import { filter } from 'rxjs/operators';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { RateService } from '../rates.service';
import { PagerService } from 'src/app/shared/pager/pager.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rate',
  templateUrl: './rate.component.html',
  styleUrls: ['./rate.component.css']
})
export class RateComponent implements OnInit, OnChanges {


  @Output() selectedRateResult = new EventEmitter<any>();
  @Input() sonDelegation: string;

  searchFilter: string = ''
  rate = {} as any
  rateSelected = {} as any
  hideSelected: boolean = false
  showSelected: boolean = false

  constructor(
    private rateService: RateService,
    public pagerService: PagerService,
    private router: Router
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    this.ngOnInit()
  }

  ngOnInit(): void {
    //console.log(this.sonDelegation)
    this.rateService.getRateServices(this.sonDelegation).subscribe(
      (response)=>{
        this.rate = response;
      }
    )

  }

  onSelectRate($event: any){
    const id = $event.target.value;
    const isChecked = $event.target.checked;
    this.rateSelected = this.rate.filter(r=>r.id == id)
    this.showSelected = true
  }

  onUncheckRate(){
    this.rateSelected = {} as any
    this.showSelected = false
  }

  rateResult() {
      this.selectedRateResult.emit(this.rateSelected);
  }


}
