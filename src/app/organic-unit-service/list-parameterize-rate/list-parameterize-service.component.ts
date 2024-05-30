import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { OrganicUnitService } from '../organic-unit-service.service';
import { AuthService } from 'src/app/auth/auth.service';
import { ConformenceModel, ParameterizeModel } from '../organic-unit-servece.model';
import { Principal } from 'src/app/user/user.model';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-list-parameterize-service',
  templateUrl: './list-parameterize-service.component.html',
  styleUrls: ['./list-parameterize-service.component.css']
})
export class ListParameterizeServiceComponent {

  principal = {} as Principal;

  parameterizes: ParameterizeModel[] = []

  constructor(
    private router: Router,
    private toastrService: ToastrService,
    private spinner: NgxSpinnerService,
    private organicUnitService: OrganicUnitService,
    private authService: AuthService

  ) { }

  ngOnInit() {
    this.principal = this.authService.getPrincipal();
    this.organicUnitService.getAllByOrganic(this.principal?.organicUnit?.code).subscribe((response) => {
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
      console.log(response);

    });

  }

}
