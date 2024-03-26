import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { ValidationService } from 'src/app/shared/services/validation.service';
import { EnterpriseModel } from '../enterprise.model';
import { EnterpriseService } from '../enterprise.service';

@Component({
  selector: 'app-view-enterprise',
  templateUrl: './view-enterprise.component.html',
})
export class ViewEnterpriseComponent implements OnInit {
  enterpriseForm: FormGroup;
  situations: CodeDescriptionModel[] = [];
  statuses: CodeDescriptionModel[] = [];
  types: Observable<CodeDescriptionModel[]>;
  categories: Observable<CodeDescriptionModel[]>;
  classifications: Observable<CodeDescriptionModel[]>;
  provinces: Observable<TerritoryModel[]>;
  districts: Observable<TerritoryModel[]>;
  administrativePosts: Observable<TerritoryModel[]>;

  uuid: string;
  enterprise: EnterpriseModel;
  isSubmitted = false;

  minRoomHotel = false;

  constructor(
    private route: ActivatedRoute,
    private enterpriseService: EnterpriseService,
    private territoryService: TerritoryService,
    private lookupService: LookupService,
    private router: Router,
    private toastrService: ToastrService,
    private validationService: ValidationService
  ) {
    this.enterprise = {} as EnterpriseModel;
    this.enterpriseForm = new FormGroup({
      id: new FormControl(null),
      nuit: new FormControl(null, Validators.required),
      commercialName: new FormControl(null, Validators.required),
      licenseNumber: new FormControl(null, Validators.required),
      // licenseHolder: new FormControl(null, Validators.required),
      nameEstablishment: new FormControl(null),
      issueDate: new FormControl(null, Validators.required),
      expirationDate: new FormControl(null),
      explorerGroup: new FormControl(null),
      cae: new FormControl(null),
      nuel: new FormControl(null),
      investedValue: new FormControl(null, Validators.required),
      shareCapital: new FormControl(null, Validators.required),
      explorationActivity: new FormControl(null),
      typeId: new FormControl(null, Validators.required),
      categoryId: new FormControl(null, Validators.required),
      classificationId: new FormControl(null),
      operationalSituation: new FormControl(null, Validators.required),
      operationalSituationStatus: new FormControl(null, Validators.required),
      provinceId: new FormControl(null, Validators.required),
      districtId: new FormControl(null, Validators.required),
      administrativePostId: new FormControl(null),
      address: new FormControl(null, Validators.required),
      mailbox: new FormControl(null),
      cep: new FormControl(null, Validators.required),
      phone: new FormControl(null, Validators.required),
      email: new FormControl(null),
      website: new FormControl(null),
      latitude: new FormControl(null),
      longitude: new FormControl(null),
      // operatorPhone: new FormControl(null, Validators.required),
      // operatorEmail: new FormControl(null),
      // operatorWebsite: new FormControl(null),

      numberOfTables: new FormControl(null),
      numberOfChairs: new FormControl(null),
      maximumConferenceRoomCapacity: new FormControl({
        value: null,
        disabled: true,
      }),
      numberOfConferenceRooms: new FormControl(null),
      managerName: new FormControl(null),
      managerNuit: new FormControl(null),
      managerEmail: new FormControl(null),
      managerPhone: new FormControl(null),
    });
  }

  async ngOnInit() {
    this.situations = this.lookupService.getEnterpriseSituations();
    this.types = this.lookupService.getEnterpriseTypes();
    this.provinces = this.territoryService.getProvinces();

    this.uuid = this.route.snapshot.params['uuid'];
    if (this.uuid) {
      this.enterprise = await this.enterpriseService
        .findEnterprise(this.uuid)
        .toPromise();
    }
    if (this.enterprise.typeId) {
      this.categories = this.lookupService.getEnterpriseCategories(
        this.enterprise.typeId
      );
      this.classifications = this.lookupService.getEnterpriseClassifications(
        this.enterprise.typeId
      );
    }

    if (this.enterprise.operationalSituation) {
      this.statuses = this.lookupService.getEnterpriseStatus(
        this.enterprise.operationalSituation
      );
    }

    if (this.enterprise.provinceId) {
      this.districts = this.territoryService.getDistricts(
        this.enterprise.provinceId
      );
    }

    if (this.enterprise.districtId) {
      this.administrativePosts = this.territoryService.getAdministrativePosts(
        this.enterprise.districtId
      );
    }

    this.enterpriseForm.patchValue(this.enterprise);
  }

  onEdit() {
    this.router.navigate([`admin/enterprises/edit-enterprise/${this.uuid}`]);
  }

  onCancel() {
    this.router.navigate([`admin/enterprises/list-enterprises`]);
  }

  showValidationMessage(field: string) {
    return !this.enterpriseForm.get(field).valid && this.isSubmitted;
  }
  getFormErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.enterpriseForm, field);
  }

  getSumWorkers() {
    let sum: number = 0;
    this.enterprise.workers.forEach((a=> sum += a.numberOfWorkers + a.numberOfWorkersSeasonal));
    return sum;
  }

  getSumRoom() {
    let sum: number = 0;
    this.enterprise.rooms.forEach((a=> sum += a.numberOfRooms ));

    if(sum < 10 && this.enterpriseForm.get('categoryId').value == 255 || this.enterpriseForm.get('categoryId').value == 256){
      this.minRoomHotel = true;
    }else{
      this.minRoomHotel = false;
    }
    
    return sum;
  }

  onSubmit() {
    this.isSubmitted = true;
    if (
      this.enterpriseForm.valid &&
      this.enterprise.workers.length > 0 &&
      this.enterprise.banks.length > 0 &&
      this.enterprise.documents.length > 0
      // this.minRoomHotel == true
      //&& this.enterprise.rooms.length > 0 
      //&& this.enterprise.typeId == 100
    ) {
      this.enterpriseService.submitEnterprise(this.enterprise.id).subscribe({
        next: (data) => {
          this.toastrService.success('Empreendimento submetido com sucesso');
          this.router.navigate([`admin/enterprises/list-enterprises`]);
        },
        error: (error) => {},
      });
    } else {
      this.toastrService.error(
        'Não é possível submeter o registo com dados obrigatórios em falta'
      );
    }
  }

  createLink(base64String, fileName) {
    const source = `data:application/pdf;base64,${base64String}`;
    const link = document.createElement('a');
    link.href = source;
    link.download = `${fileName}`;
    link.click();
  }

  downloadFile(base64String, fileName) {
    this.createLink(base64String, fileName);
  }
}
