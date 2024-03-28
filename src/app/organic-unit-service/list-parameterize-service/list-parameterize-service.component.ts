import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { OrganicUnitService } from '../organic-unit-service.service';
import { AuthService } from 'src/app/auth/auth.service';
import { ParameterizeModel } from '../organic-unit-servece.model';
import { Principal } from 'src/app/user/user.model';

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
    private organicUnitService: OrganicUnitService,
    private authService: AuthService
    
  ) { }

  ngOnInit() {
    
    this.principal = this.authService.getPrincipal();

    this.organicUnitService.getAllParameterization().subscribe((response) => {
      this.parameterizes = response
      console.log(response,"v");
      
    });

  }

}
