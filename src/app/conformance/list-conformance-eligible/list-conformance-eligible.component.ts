import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { EnterpriseModel } from 'src/app/enterprise/enterprise.model';
import { EnterpriseService } from 'src/app/enterprise/enterprise.service';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { Principal } from 'src/app/user/user.model';

declare interface DataTable {
  headerRow: string[];
  footerRow: string[];
  dataRows: string[][];
}

@Component({
  selector: 'app-list-conformance-eligible',
  templateUrl: './list-conformance-eligible.component.html',
})
export class ListConformanceEligibleComponent implements OnInit {
  enterpriseForm: FormGroup;
  enterprise: EnterpriseModel;
  enterprises: EnterpriseModel[] = [];
  types: Observable<CodeDescriptionModel[]>;
  provinces: Observable<TerritoryModel[]>;
  principal: Principal;

  public dataTable: DataTable;

  constructor(
    private enterpriseService: EnterpriseService,
    private authService: AuthService,
    private territoryService: TerritoryService,
    private lookupService: LookupService,
    private toastrService: ToastrService
  ) {
    this.enterpriseForm = new FormGroup({
      nuit: new FormControl(null),
      licenseNumber: new FormControl(null),
      typeId: new FormControl(null),
      provinceId: new FormControl(null),
    });
  }

  ngOnInit(): void {
    this.types = this.lookupService.getEnterpriseTypes();
    this.provinces = this.territoryService.getProvinces();
    this.principal = this.authService.getPrincipal();

    if (this.principal.roleCode === 203) {
      this.enterpriseService
        .findEnterprisesByRepresentative(this.principal.username)
        .subscribe((response) => {
          this.enterprises = response;
        });
    } else {
      if (this.principal.accessLevel == 'PROVINCIAL') {
        this.enterpriseService
          .findEnterprisesByProvince(this.principal.provinceId)
          .subscribe((response) => {
            this.enterprises = response.filter(
              (ent) => ent.recordStatus === 'PENDING'
            );
          });
      } else {
        this.enterpriseService.findAllEnterprises({}).subscribe((response) => {
          this.enterprises = response.filter(
            (ent) => ent.recordStatus === 'PENDING'
          );
        });
      }
    }

    this.dataTable = {
      headerRow: [
        'NUIT',
        'Nome Comercial',
        'Alvará',
        'Provincia',
        'Estado',
        'Conformidade',
        'Acção',
      ],
      footerRow: [
        'NUIT',
        'Nome Comercial',
        'Alvará',
        'Data de Emissão',
        'Ano de Abertura',
        'Situação',
        'Acção',
      ],
      dataRows: [],
    };
  }

  onSubmit() {
    if (
      this.enterpriseForm.get('nuit').value ||
      this.enterpriseForm.get('licenseNumber').value ||
      this.enterpriseForm.get('provinceId').value ||
      this.enterpriseForm.get('typeId').value
    ) {
      this.enterpriseService
        .findEnterprises({
          nuit: this.enterpriseForm.get('nuit').value,
          licenseNumber: this.enterpriseForm.get('licenseNumber').value,
          typeId: this.enterpriseForm.get('typeId').value,
          provinceId: this.enterpriseForm.get('provinceId').value,
        })
        .subscribe({
          next: (data) => {
            this.enterprises = data;
          },
          error: (error) => {},
        });
    }
  }
}
