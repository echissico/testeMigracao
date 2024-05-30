import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import { EnterpriseModel } from 'src/app/enterprise/enterprise.model';
import { EnterpriseService } from 'src/app/enterprise/enterprise.service';
import { ParameterizeModel } from 'src/app/organic-unit-service/organic-unit-servece.model';
import { OrganicUnitService } from 'src/app/organic-unit-service/organic-unit-service.service';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { ValidationService } from 'src/app/shared/services/validation.service';
import { Principal } from 'src/app/user/user.model';

@Component({
  selector: 'app-assign-conformance',
  templateUrl: './assign-conformance.component.html',
})
export class AssignConformanceComponent implements OnInit {

  id: string;
  principal = {} as Principal;
  parameterize = {} as ParameterizeModel;
  conformanceType = ''



  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastrService: ToastrService,
    private organicUnitService: OrganicUnitService,
    private authService: AuthService,
  ) {}

  async ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('uuid');
    if(this.id){
      this.organicUnitService.getById(Number(this.id)).subscribe(
        (response)=>{
          this.parameterize = response
          console.log(response);

        }
      )
    }
  }

  onSubmit() {
    this.organicUnitService.create( this.parameterize).subscribe(
      (response)=>{
        if(response){
          this.toastrService.success("Operação realizada com sucesso")
          this.router.navigate(['admin/conformance/list-conformance'])
        }
      },
      (error)=>{
        this.toastrService.error("erro")
        console.log(error);

      }
    )

  }

}
