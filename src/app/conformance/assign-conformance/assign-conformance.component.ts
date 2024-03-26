import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import { EnterpriseModel } from 'src/app/enterprise/enterprise.model';
import { EnterpriseService } from 'src/app/enterprise/enterprise.service';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { ValidationService } from 'src/app/shared/services/validation.service';

@Component({
  selector: 'app-assign-conformance',
  templateUrl: './assign-conformance.component.html',
})
export class AssignConformanceComponent implements OnInit {
  enterpriseForm: FormGroup;
  conformanceForm: FormGroup;
  situations: CodeDescriptionModel[] = [];
  statuses: CodeDescriptionModel[] = [];
  types: Observable<CodeDescriptionModel[]>;
  categories: Observable<CodeDescriptionModel[]>;
  classifications: Observable<CodeDescriptionModel[]>;
  provinces: Observable<TerritoryModel[]>;
  districts: Observable<TerritoryModel[]>;
  administrativePosts: Observable<TerritoryModel[]>;

  subscription: Subscription;

  uuid: string;
  enterprise: EnterpriseModel;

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
      nuit: new FormControl(
        { value: null, disabled: true },
        Validators.required
      ),
      commercialName: new FormControl(
        { value: null, disabled: true },
        Validators.required
      ),
      licenseNumber: new FormControl(
        { value: null, disabled: true },
        Validators.required
      ),
      nameEstablishment: new FormControl({ value: null, disabled: true }),
      licenseHolder: new FormControl({ value: null, disabled: true }),
      issueDate: new FormControl({ value: null, disabled: true }),
      expirationDate: new FormControl({ value: null, disabled: true }),
      explorerGroup: new FormControl({ value: null, disabled: true }),
      cae: new FormControl({ value: null, disabled: true }),
      nuel: new FormControl({ value: null, disabled: true }),
      investedValue: new FormControl({ value: null, disabled: true }),
      shareCapital: new FormControl({ value: null, disabled: true }),
      explorationActivity: new FormControl({ value: null, disabled: true }),
      typeId: new FormControl({ value: null, disabled: true }),
      categoryId: new FormControl({ value: null, disabled: true }),
      classificationId: new FormControl({ value: null, disabled: true }),
      operationalSituation: new FormControl({ value: null, disabled: true }),
      operationalSituationStatus: new FormControl({
        value: null,
        disabled: true,
      }),
      provinceId: new FormControl({ value: null, disabled: true }),
      districtId: new FormControl({ value: null, disabled: true }),
      administrativePostId: new FormControl({ value: null, disabled: true }),
      address: new FormControl({ value: null, disabled: true }),
      mailbox: new FormControl({ value: null, disabled: true }),
      cep: new FormControl({ value: null, disabled: true }),
      phone: new FormControl({ value: null, disabled: true }),
      email: new FormControl({ value: null, disabled: true }),
      website: new FormControl({ value: null, disabled: true }),
      latitude: new FormControl({ value: null, disabled: true }),
      longitude: new FormControl({ value: null, disabled: true }),
      operatorPhone: new FormControl({ value: null, disabled: true }),
      operatorEmail: new FormControl({ value: null, disabled: true }),
      operatorWebsite: new FormControl({ value: null, disabled: true }),

      numberOfTables: new FormControl({ value: null, disabled: true }),
      numberOfChairs: new FormControl({ value: null, disabled: true }),
      maximumConferenceRoomCapacity: new FormControl({
        value: null,
        disabled: true,
      }),
      numberOfConferenceRooms: new FormControl({ value: null, disabled: true }),
      managerName: new FormControl({ value: null, disabled: true }),
      managerNuit: new FormControl({ value: null, disabled: true }),
      managerEmail: new FormControl({ value: null, disabled: true }),
      managerPhone: new FormControl({ value: null, disabled: true }),
    });

    this.conformanceForm = new FormGroup({
      conformanceStatus: new FormControl(null, [Validators.required]),
      reason: new FormControl({ value: null, disabled: true }),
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

    this.subscription = this.conformanceForm
      .get('conformanceStatus')
      .valueChanges.pipe(
        tap((conformanceStatus: string) => {
          if (conformanceStatus === 'INCOMFORME') {
            this.conformanceForm.get('reason').enable();
            this.conformanceForm
              .get('reason')
              .setValidators(Validators.required);
          } else {
            this.conformanceForm.get('reason').clearValidators();
            this.conformanceForm.get('reason').disable();
          }
          this.conformanceForm.get('reason').updateValueAndValidity();
        })
      )
      .subscribe();
  }

  onEdit() {
    this.router.navigate([`admin/enterprises/edit-enterprise/${this.uuid}`]);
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

  onValidateForm(field: string) {
    return this.validationService.showValidationMessage(
      this.conformanceForm,
      field
    );
  }

  getFormErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.conformanceForm, field);
  }

  getSumWorkers() {
    let sum: number = 0;
    this.enterprise.workers.forEach((a=> sum += a.numberOfWorkers));
    return sum;
  }

  getSumRoom() {
    let sum: number = 0;
    this.enterprise.rooms.forEach((a=> sum += a.numberOfRooms));
    return sum;
  }

  onCancel() {
    this.router.navigate([`admin/conformance/list-conformance-eligible`]);
  }

  onSubmit() {
    this.enterpriseService
      .assignConformance({
        status: this.conformanceForm.get('conformanceStatus').value,
        reason: this.conformanceForm.get('reason').value,
        licenseNumber: this.enterprise.licenseNumber,
      })
      .subscribe({
        next: (data) => {
          this.conformanceForm.reset();
          this.toastrService.success('Conformidade atribuida com sucesso');
          this.router.navigate(['admin/conformance/list-conformance-eligible']);
        },
        error: (error) => {},
      });
  }
}
