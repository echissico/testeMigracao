import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import {
  CareerModel,
  EnterpriseCategoryModel,
  EnterpriseClassificationModel,
  EnterpriseTypeModel,
  RoomTypeModel,
  ServiceTypeModel,
} from '../settings.model';
import { SettingsService } from '../settings.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { CodeDescriptionModel, TerritoryModel } from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { Observable } from 'rxjs';

declare var $: any;

declare interface DataTable {
  headerRow: string[];
  footerRow: string[];
  dataRows: string[][];
}
@Component({
  selector: 'app-enterprise-classification',
  templateUrl: './enterprise-classification.component.html',
  styleUrls: ['./enterprise-classification.component.css'],
})
export class EnterpriseClassificationComponent implements OnInit {
  public dataTable: DataTable;
  classifications: Observable<CodeDescriptionModel[]>;

  constructor(
    private lookupService: LookupService,
    private territoryService: TerritoryService
  ) {}

  ngOnInit() {
    this.classifications = this.lookupService.getAllEnterpriseClassifications();

  }

  ngAfterViewInit() {
    $('#revenueService').DataTable({
      pagingType: 'full_numbers',
      lengthMenu: [
        [10, 25, 50, -1],
        [10, 25, 50, 'All'],
      ],
      responsive: true,
      language: {
        search: '_INPUT_',
        searchPlaceholder: 'Procurar Receita',
      },
    });

    var table = $('#drevenueService').DataTable();

    // Edit record
    table.on('click', '.edit', function () {
      let $tr = $(this).closest('tr');

      var data = table.row($tr).data();
      alert(
        'You press on Row: ' +
          data[0] +
          ' ' +
          data[1] +
          ' ' +
          data[2] +
          "'s row."
      );
    });

    // Delete a record
    table.on('click', '.remover', function (e) {
      let $tr = $(this).closest('tr');
      table.row($tr).remove().draw();
      e.preventDefault();
    });

    //Like record
    table.on('click', '.like', function () {
      alert('You clicked on Like button');
    });
  }
}
