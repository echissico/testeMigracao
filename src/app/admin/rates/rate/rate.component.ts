import { filter } from 'rxjs/operators';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { RateService } from '../rates.service';
import { PagerService } from 'src/app/shared/pager/pager.service';
import { Router } from '@angular/router';
import { RateModel } from '../rate.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { ToastrService } from 'src/app/shared/components/toastr/toastr.service';
import { AuthService } from 'src/app/security/auth.service';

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
    private utils: UtilsService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.rateService.getRateServices(this.authService.getPrincipal().organicCode).subscribe(
      (response)=>{
        this.rates = response
        this.utils.checkResponse(response,"")
      },
      (error)=>{
        console.log(error);
        this.utils.showError(error)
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
