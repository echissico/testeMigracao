import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.service';
import { Principal } from 'src/app/user/user.model';
import { OrganicUnitService } from '../organic-unit-service.service';
import { ParameterizeModel } from '../organic-unit-servece.model';
import { StatusEnum } from 'src/app/shared/models/shared.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-activate-rate',
  templateUrl: './activate-rate.component.html',
  styleUrls: ['./activate-rate.component.css']
})
export class ActivateRateComponent implements OnInit{


  principal = {} as Principal;
  parameterizes: ParameterizeModel[] = []
  parameterize = {} as ParameterizeModel

  constructor(
    private organicUnitService: OrganicUnitService,
    private authService: AuthService,
    private toastrService: ToastrService,
  ){

  }

  ngOnInit(): void {

    this.principal = this.authService.getPrincipal();

    this.organicUnitService.getAllByOrganicAndApproved(this.principal?.organicUnit?.code).subscribe((response) => {
      this.parameterizes = response
      for (let i = 0; i < this.parameterizes.length; i++) {
        if(this.parameterizes[i].conformance.length>1){
          for (let j = 0; j < this.parameterizes[i].conformance.length; j++) {
           if(this.parameterizes[i].conformance[j].status==true){
            this.parameterizes[i].conformance.push(this.parameterizes[i].conformance[j])
           }
          }
        }
      }
    });
  }


  onFindAllByOrganicAndStatus(){
    this.organicUnitService.getAllByOrganicAndStatus(this.principal?.organicUnit?.code, false).subscribe((response) => {
      this.parameterizes = response
      for (let i = 0; i < this.parameterizes.length; i++) {
        if(this.parameterizes[i].conformance.length>1){
          for (let j = 0; j < this.parameterizes[i].conformance.length; j++) {
           if(this.parameterizes[i].conformance[j].status==true){
            this.parameterizes[i].conformance.push(this.parameterizes[i].conformance[j])
           }
          }
        }
      }
    });
  }


  onActiveRate(p: ParameterizeModel){
    console.log(p);
    this.parameterize = p
  }

  onSubmit(){
    console.log(this.parameterize);
    if(this.parameterize.status=="ACTIVE"){
      this.parameterize.status = "INACTIVE"
    }else{
      this.parameterize.status = "ACTIVE"
    }

    this.organicUnitService.create(this.parameterize).subscribe(
      (response) => {
      console.log(response);
      this.toastrService.success("Taxa Actualizada com sucesso")
    },
    (error)=>{
      console.log(error);
      this.toastrService.error("Taxa Actualizada não actualizada")
    });
  }

}
