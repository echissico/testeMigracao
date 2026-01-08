import { filter } from 'rxjs/operators';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { RateService } from '../rates.service';
import { PagerService } from 'src/app/shared/pager/pager.service';
import { Router } from '@angular/router';
import { RateModel, ServiceRateModel } from '../rate.model';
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
  rates: ServiceRateModel [] = []
  rateSelected: ServiceRateModel [] = []
  rate = {} as ServiceRateModel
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

    localStorage.removeItem('selectedDelegationCode')

    if(this.rateService.getRate()!=null){
      this.rateSelected.push(this.rateService.getRate())
      this.showSelected = true
    }

  }

  ngAfterViewInit() {
    // resolve o erro do ExpressionChangedAfterItHasBeenCheckedError
    setTimeout(() =>
      this.rateService.getRateServices(this.authService.getPrincipal().organicCode).subscribe(
        (response)=>{
          this.rates = response.sort((a, b) => (a.description > b.description ? 1 : -1))
          this.utils.checkResponse(response,"")
        },
      )
    );
  }

  onSelectRate($event: any){
    const id = $event.target.value;
    const isChecked = $event.target.checked;
    this.rateSelected = this.rates.filter(r=>r.id == id)
    this.showSelected = true
  }

  onUncheckRate(){
    this.rateService.removeRate()
    this.rateSelected = {} as any
    this.showSelected = false
  }

  close(){
    this.rateService.removeRate()
    this.rateSelected = {} as any
    this.showSelected = false
  }

  rateResult() {
    console.log(this.rateSelected);
    this.rate = this.rateSelected[0]
    this.rateService.setRate(this.rate)
    this.selectedRateResult.emit(this.rate);
  }


}
