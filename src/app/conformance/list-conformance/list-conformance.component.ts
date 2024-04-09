import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/auth/auth.service';
import { ParameterizeModel } from 'src/app/organic-unit-service/organic-unit-servece.model';
import { OrganicUnitService } from 'src/app/organic-unit-service/organic-unit-service.service';
import { PagerService } from 'src/app/shared/pager/pager.service';
import { Principal } from 'src/app/user/user.model';

@Component({
  selector: 'app-list-conformance',
  templateUrl: './list-conformance.component.html',
  styleUrls: ['./list-conformance.component.css']
})
export class ListConformanceComponent {

  principal = {} as Principal;
  nuit: number = null
  searchFilter: string = ""
  showResult: boolean = false
  showSearchButton: boolean = false;
  startDate: Date
  endDate: Date
  parameterizeServices: ParameterizeModel[] = []

  constructor(
    private router: Router,
    public pagerService: PagerService,
    private toastrService: ToastrService,
    private authService: AuthService,
    private organicUnitService: OrganicUnitService,
  ) {
  }

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal()
    this.pagerService.pagedItems = []
    this.organicUnitService.getConformancePending(this.principal?.organicUnit?.code).subscribe(
      (response)=>{
        this.parameterizeServices = response
        this.pagerService.setItems(response)
        console.log(this.pagerService?.allItems);
      }
    )
  }

  onSubmit() {
  }

  readyToSearch(s: any){
    console.log(s?.target.value);
    if(this.endDate || this.startDate  || this.nuit){

            if(this.startDate>this.endDate && (this.endDate!=null || this.endDate!=undefined)){
                this.toastrService.error("A data fim não pode ser inferior a data ínicio");
                 this.showSearchButton=false
            }else{
              this.showSearchButton = true
            }

    }else{
      this.showSearchButton = false
    }
  }

}
