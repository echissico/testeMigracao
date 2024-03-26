import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { Principal } from 'src/app/user/user.model';
import { EnterpriseModel } from '../enterprise.model';
import { EnterpriseService } from '../enterprise.service';

declare interface DataTable {
  headerRow: string[];
  footerRow: string[];
  dataRows: string[][];
}

@Component({
  selector: 'app-list-enterprises',
  templateUrl: './list-enterprises.component.html',
})
export class ListEnterprisesComponent implements OnInit {
  enterprises: EnterpriseModel[] = [];
  enterpriseForm: FormGroup;
  enterprise: EnterpriseModel;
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
    this.principal = this.authService.getPrincipal();

    if (this.principal.roleCode === 203) {
      this.enterpriseService
        .findEnterprisesByRepresentative(this.principal.username)
        .subscribe((response) => {
          this.enterprises = response;
        });
    } else {
      this.types = this.lookupService.getEnterpriseTypes();
      if (this.principal.accessLevel == 'PROVINCIAL') {
        this.enterpriseService
          .findEnterprisesByProvince(this.principal.provinceId)
          .subscribe((response) => {
            this.enterprises = response;
          });
      } else {
        this.enterpriseService.findAllEnterprises({}).subscribe((response) => {
          this.enterprises = response;
        });
        this.provinces = this.territoryService.getProvinces();
      }
    }

    this.dataTable = {
      headerRow: [
        'NUIT',
        'Nome do titular',
        'Denominação do Estabelecimento',
        'Alvará',
        'Província',
        'Estado do registo',
        'Conformidade',
        'Acção',
      ],
      footerRow: [
        'NUIT',
        'Nome do titular',
        'Denominação do Estabelecimento',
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
