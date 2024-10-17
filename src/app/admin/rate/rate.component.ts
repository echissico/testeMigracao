import { filter } from 'rxjs/operators';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-rate',
  templateUrl: './rate.component.html',
  styleUrls: ['./rate.component.css']
})
export class RateComponent implements OnInit {


  @Output() selectedRateResult = new EventEmitter<any>();

  rate = {} as any
  rateSelected = {} as any
  hideSelected: boolean = false
  showSelected: boolean = false



  constructor() { }

  ngOnInit(): void {

    this.rate = [

      {
        "id":1,
        "description": "Emissao carta",
        "amount":"1000.00",
        "select":""
      },
      {
        "id":2,
        "description": "renovacao",
        "amount":"1000.00",
        "select":""
      },
      {
        "id":3,
        "description": "Exames 2",
        "amount":"1000.00",
        "select":""
      }
    ]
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
