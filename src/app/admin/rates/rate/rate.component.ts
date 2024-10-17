import { filter } from 'rxjs/operators';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { RateService } from '../rates.service';

@Component({
  selector: 'app-rate',
  templateUrl: './rate.component.html',
  styleUrls: ['./rate.component.css']
})
export class RateComponent implements OnInit {


  @Output() selectedRateResult = new EventEmitter<any>();
  @Input() sonDelegation: string;

  rate = {} as any
  rateSelected = {} as any
  hideSelected: boolean = false
  showSelected: boolean = false

  constructor(
    private rateService: RateService
  ) { }

  ngOnInit(): void {
    this.rateService.getRateServices(this.sonDelegation).subscribe(
      (response)=>{
        this.rate= response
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
