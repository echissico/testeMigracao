import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/auth/auth.service';
import { OrganicUnitServiceModel, ParameterizeModel } from 'src/app/organic-unit-service/organic-unit-servece.model';
import { OrganicUnitService } from 'src/app/organic-unit-service/organic-unit-service.service';
import { Principal } from 'src/app/user/user.model';

@Component({
  selector: 'app-add-payment',
  templateUrl: './add-payment.component.html',
  styleUrls: ['./add-payment.component.css']
})
export class AddPaymentComponent {


  organicUnitServices: OrganicUnitServiceModel[] = [];
  organicUnitServiceElement = {} as OrganicUnitServiceModel
  principal = {} as Principal;
  parameterize = {} as ParameterizeModel;
  parameterizes: ParameterizeModel[] = [];
  public idOrganicUnitService: number = null
  time: string = null
  tax: any;
  amountString: string = null

  constructor(
    private router: Router,
    private toastrService: ToastrService,
    private organicUnitService: OrganicUnitService,
    private authService: AuthService
    
  ) { }

  ngOnInit() {
    this.principal = this.authService.getPrincipal();

    this.organicUnitService.getByConforme("APPROVED").subscribe((response) => {
      this.parameterizes = response;
      console.log(response);
    });

  }

  getService(service: any){
    console.log(service.target.value);

    if(Number(service?.target?.value)){
      let  p = this.parameterizes.filter(p=>p.id=service.target.value) 
      this.amountString =p[0]?.amount+""
      console.log(p);
    }else{
      this.amountString = null
    }
    
    
  }

}
