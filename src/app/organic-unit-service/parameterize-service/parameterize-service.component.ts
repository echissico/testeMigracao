import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { OrganicUnitServiceModel, ParameterizeModel } from '../organic-unit-servece.model';
import { OrganicUnitService } from '../organic-unit-service.service';
import { AuthService } from 'src/app/auth/auth.service';
import { OrganicUnitModel, Principal } from 'src/app/user/user.model';

@Component({
  selector: 'app-parameterize-service',
  templateUrl: './parameterize-service.component.html',
  styleUrls: ['./parameterize-service.component.css']
})
export class ParameterizeServiceComponent {

  organicUnitServices: OrganicUnitServiceModel[] = [];
  organicUnitServiceElement = {} as OrganicUnitServiceModel
  principal = {} as Principal;
  parameterize = {} as ParameterizeModel;
  idOrganicUnitService: number = null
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

    this.organicUnitService.getByOrganicUnitService(this.principal?.organicUnit?.code).subscribe((response) => {
      this.organicUnitServices = response;
      console.log(response);
      
    });

  }

  onSubmit() {
   
  }

  addService(){
    this.organicUnitServiceElement.id = this.idOrganicUnitService
    this.parameterize.organicUnitService = this.organicUnitServiceElement
    console.log(this.parameterize);
  
    this.organicUnitService.create(this.parameterize).subscribe(
      (response) => {
      console.log(response);
      this.toastrService.success("Serviço adicionado com sucesso")
      this.router.navigate(['admin/service/listar-parametrizar'])
    },
    (error)=>{
      console.log(error);
      this.toastrService.error("Serviço não adicionado")
    });
  }

  setTime(){
    console.log(this.time);
   if(this.time=="Indeterminado"){
    this.parameterize.endDate=null
    this.parameterize.startDate=null
    console.log(this.parameterize);
   }
  }


  formatCurrency_TaxableValue(event) {
    var uy = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'MZN' }).format(event.target.value);
    this.tax = event.target.value;
    this.amountString = uy;
  }

  

}
