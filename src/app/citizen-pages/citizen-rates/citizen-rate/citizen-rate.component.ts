import { filter } from 'rxjs/operators';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CitizenRateService } from '../citizen-rates.service';
import { PagerService } from 'src/app/shared/pager/pager.service';
import { Router } from '@angular/router';
import { CitizenRateModel, CitizenServiceRateModel } from '../citizen-rate.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { ToastrService } from 'src/app/shared/components/toastr/toastr.service';
import { AuthService } from 'src/app/security/auth.service';
import { FormsModule } from '@angular/forms';
import { CodeEmitterService } from '../../services/code-emitter.service';


@Component({
  selector: 'app-citizen-rate',
  templateUrl: './citizen-rate.component.html',
  styleUrls: ['./citizen-rate.component.css']
})
export class CitizenRateComponent implements OnInit {


  @Output() selectedRateResult = new EventEmitter<any>();

  delegationCode: string;

  searchFilter: string = ''
  rates: CitizenRateModel [] = []
  rateSelected: CitizenRateModel [] = []
  rate = {} as CitizenRateModel
  hideSelected: boolean = false
  showSelected: boolean = false

  constructor(
    private rateService: CitizenRateService,
    public pagerService: PagerService,
    private utils: UtilsService,
    private authService: AuthService,
    private router: Router,
    private codeEmitterService: CodeEmitterService
  ) { }

  ngOnInit(): void {

    this.codeEmitterService.changeHideDelegationOption(false);
    this.codeEmitterService.currentCode.subscribe(
      code => {
        this.delegationCode = code;

        console.log(this.delegationCode);
        if(this.delegationCode.length > 0){
          this.rateService.getRateServices(this.delegationCode).subscribe(
            (response)=>{
              this.rates = response.sort((a, b) => (a.description > b.description ? 1 : -1))
              this.rates = this.rates.filter(r=>r.code!="0020" && r.code!="0019" && r.code!= "0018" && r.code!= "0022" && r.code!= "0023" &&
                r.code!= "0024" && r.code!= "0025" && r.code!= "0026" && r.code!= "0027" && r.code!= "0028")
              this.codeEmitterService.changeCode('');
              this.utils.checkResponse(response,"")
            },
            (error)=>{
              console.log(error);
              this.utils.showError(error)
            }
          )
        }
      }
    );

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
    this.codeEmitterService.changeHideDelegationOption(true);

    //for Tipo de Deslocação on scenario 4
    let rateScenario4 = {} as CitizenServiceRateModel
    Object.assign(rateScenario4, this.rate);
    this.rateService.setRate(rateScenario4);

    this.selectedRateResult.emit(this.rate);
  }

  close(){
    this.rateService.removeRate()
    this.rateSelected = {} as any
    this.showSelected = false
  }


}
