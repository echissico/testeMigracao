import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Stepper from 'bs-stepper';
import {
  AcquisitionUnitModel,
  CatalogFilter,
  ItemGroupModel,
  ItemModel,
  ItemSubgroupModel,
  MetaItemModel,
} from 'src/app/catalog/catalog.model';
import { CatalogService } from 'src/app/catalog/catalog.service';
import { AuthService } from 'src/app/security/auth.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { DistrictModel, ProvinceModel } from 'src/app/tenders/tender.model';
import { ReferencePriceProposalModel } from '../reference-price.model';
import { ReferencePriceService } from '../reference-price.service';

@Component({
  selector: 'app-register-price',
  templateUrl: './register-price.component.html',
  styleUrls: ['./register-price.component.css'],
})
export class RegisterPriceComponent implements OnInit {
  proposal: ReferencePriceProposalModel;
  proposalForm: FormGroup;
  province: ProvinceModel;
  provinces: ProvinceModel[] = [];
  districts: DistrictModel[] = [];
  groups: ItemGroupModel[] = [];
  subgroups: ItemSubgroupModel[] = [];
  metaitems: MetaItemModel[] = [];
  items: ItemModel[] = [];
  acquisitionUnits: AcquisitionUnitModel[] = [];
  selectedItem = {} as ItemModel;
  private stepper: Stepper;
  selectedProvince = {} as ProvinceModel;
  selectdDistrict = {} as DistrictModel;
  filter = {} as CatalogFilter;

  constructor(
    private authService: AuthService,
    private refPriceService: ReferencePriceService,
    private utils: UtilsService,
    private catalogService: CatalogService
  ) {
    this.proposal = {} as ReferencePriceProposalModel;
    this.province = {} as ProvinceModel;
  }

  ngOnInit(): void {
    this.stepper = new Stepper(document.querySelector('#marketPriceStepper'), {
      linear: false,
      animation: true,
    });

    this.catalogService.findAllGroups().subscribe((response) => {
      this.groups = response;
    });

    this.refPriceService.findAllProvinces().subscribe((response) => {
      this.provinces = response;
    });

    this.proposalForm = new FormGroup({
      itemCode: new FormControl(null, Validators.required),
      acquisitionUnit: new FormControl(null, Validators.required),
      provinceId: new FormControl(null),
      districtCode: new FormControl(null, Validators.required),
      referencePrice: new FormControl(null, Validators.required),
      searchCode: new FormControl(null),
      searchDesc: new FormControl(null),
    });
  }

  handleChange(e) {
    if (e) {
      this.selectedProvince = e;
      this.refPriceService.findDistricts(e).subscribe((response) => {
        this.districts = response;
      });
    }
  }

  setDistrict(e) {
    if (e) {
      this.selectdDistrict = e;
    }
  }

  changeGroup(e) {
    this.subgroups = [];
    if (e) {
      delete e.family;
      this.catalogService.findSubgroupsByGroup(e).subscribe((response) => {
        this.subgroups = response;
      });
    }
  }

  changeSubgroup(e) {
    this.metaitems = [];
    if (e) {
      delete e.group;
      this.catalogService.findMetaitemsBySubgroup(e).subscribe((response) => {
        this.metaitems = response;
      });
    }
  }

  changeMeta(e) {
    this.items = [];
    if (e) {
      delete e.subgroup;
      delete e.description;
      this.catalogService.findItemsByMeta(e).subscribe((response) => {
        this.items = response;
      });
    }
  }

  searchItems() {
    this.filter.code = this.proposalForm.get('searchCode').value;
    this.filter.description = this.proposalForm.get('searchDesc').value;
    this.catalogService
      .findItems(this.utils.cleanFilter(this.filter))
      .subscribe((response) => {
        this.utils.checkResponse(response.content, 'Item');
        this.items = response.content;
      });
  }

  onSelectItem(e) {
    this.acquisitionUnits = [];
    if (e) {
      this.selectedItem = e;
      let meta = e.metaItem;
      delete meta.subgroup;
      this.catalogService
        .findAcquisitionUnitsByMeta(meta)
        .subscribe((response) => {
          this.acquisitionUnits = response;
          console.log(this.acquisitionUnits);
        });
    }
  }

  next() {
    this.proposal.itemCode = this.proposalForm.get('itemCode').value;
    this.proposal.itemDescription = this.selectedItem.description;
    this.proposal.acquisitionUnit =
      this.proposalForm.get('acquisitionUnit').value;
    this.proposal.districtCode = this.proposalForm.get('districtCode').value;
    this.proposal.referencePrice =
      this.proposalForm.get('referencePrice').value;
    this.proposal.supplierNuit = this.authService.getPrincipal().username;

    this.stepper.next();
  }

  previous() {
    this.stepper.previous();
  }

  onSubmit() {
    this.proposal.supplierNuit = this.authService.getPrincipal().username;

    this.refPriceService.createProposal(this.proposal).subscribe({
      next: (data) => {
        this.utils.giveFeedack('Proposta submetida com sucesso');
        this.proposalForm.reset();
        this.proposal = {} as ReferencePriceProposalModel;
        this.selectedItem = {} as ItemModel;
        this.selectedProvince = {} as ProvinceModel;
        this.selectdDistrict = {} as DistrictModel;
        this.items = [];
        this.stepper.previous();
      },
      error: (error) => {
        //console.log(error.error['prettyMessage']);
        //this.utils.showError(error.error['prettyMessage']);
      },
    });
  }
}
