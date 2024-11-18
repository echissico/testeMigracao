import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Stepper from 'bs-stepper';
import { UtilsService } from 'src/app/shared/services/utils.service';
import {
  ItemFamilyModel,
  ItemGroupModel,
  ItemModel,
  ItemProposalModel,
  ItemSubgroupModel,
  MetaItemModel,
} from '../catalog.model';
import { CatalogService } from '../catalog.service';

@Component({
  selector: 'app-request-item-inclusion',
  templateUrl: './request-item-inclusion.component.html',
})
export class RequestItemInclusionComponent implements OnInit {
  proposal: ItemProposalModel;
  proposalForm: FormGroup;
  families: ItemFamilyModel[] = [];
  groups: ItemGroupModel[] = [];
  subgroups: ItemSubgroupModel[] = [];
  metaitems: MetaItemModel[] = [];
  items: ItemModel[] = [];
  stepper: Stepper;
  selectedItem = {} as ItemModel;

  constructor(
    private catalogService: CatalogService,
    private utils: UtilsService
  ) {
    this.proposal = {} as ItemProposalModel;
  }

  ngOnInit(): void {
    this.stepper = new Stepper(document.querySelector('#itemProposalStepper'), {
      linear: false,
      animation: true,
    });
    this.catalogService.findAllGroups().subscribe((response) => {
      this.groups = response;
    });

    this.proposalForm = new FormGroup({
      referenceItemCode: new FormControl(null, Validators.required),
      referenceMetaItemCode: new FormControl(null, Validators.required),
      proposedItem: new FormControl(null, Validators.required),
      acquisitionUnit: new FormControl(null, Validators.required),
      technicalSpecification: new FormControl(null, Validators.required),
      contact: new FormControl(null, Validators.required),
    });
  }

  changeFamily(e) {
    this.groups = [];
    if (e) {
      this.catalogService.findGroupsByFamily(e).subscribe((response) => {
        this.groups = response;
      });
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

  onSelectItem(e) {
    if (e) {
      this.selectedItem = e;
    }
  }
  next() {
    this.proposal.referenceItemCode =
      this.proposalForm.get('referenceItemCode').value;
    this.proposal.referenceMetaItemCode = this.proposalForm.get(
      'referenceMetaItemCode'
    ).value;
    this.proposal.proposedItem = this.proposalForm.get('proposedItem').value;
    this.proposal.acquisitionUnit =
      this.proposalForm.get('acquisitionUnit').value;
    this.proposal.technicalSpecification = this.proposalForm.get(
      'technicalSpecification'
    ).value;
    this.proposal.contact = this.proposalForm.get('contact').value;
    this.stepper.next();
  }

  previous() {
    this.stepper.previous();
  }

  onSubmit() {
    this.catalogService.createProposal(this.proposal).subscribe({
      next: (data) => {
        this.utils.giveFeedack('Proposta submetida com sucesso');
        this.proposalForm.reset();
        this.selectedItem = {} as ItemModel;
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
