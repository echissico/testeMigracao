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
import { TerritoryModel } from 'src/app/shared/models/shared.model';

declare var $: any;

declare interface DataTable {
  headerRow: string[];
  footerRow: string[];
  dataRows: string[][];
}

@Component({
  selector: 'app-list-settings',
  templateUrl: './list-settings.component.html',
  styleUrls: ['./list-settings.component.css'],
})
export class ListSettingsComponent implements OnInit {
  public dataTable: DataTable;
  public territoryModels: TerritoryModel[];
  public enterpriseTypeModels: EnterpriseTypeModel[];
  public enterpriseCategoryModels: EnterpriseCategoryModel[];
  public enterpriseClassificationModels: EnterpriseClassificationModel[];
  public roomTypeModels: RoomTypeModel[];
  public serviceTypeModels: ServiceTypeModel[];
  public careerModels: CareerModel[];

  constructor(
    private settingsService: SettingsService,
    private territoryService: TerritoryService
  ) {}

  ngOnInit() {
    /* this.dataTable = {
        headerRow: [ '#', 'Data de aprovação', 'NUIT', 'Nome', 'Alvará', 'Nome comercial', 'Acção' ],
        footerRow: [ '#', 'Data de aprovação ', 'NUIT', 'Nome', 'Alvará', 'Nome comercial', 'Acção' ],
        dataRows: [
            ['1','26/11/2021', '123456789', 'Hotel Polana', '0000', 'Hotel Polana',''],
            ['2','26/11/2021', '123456789', 'Radisson Blu Hotel & Residence', '0000', 'Radisson Blu Hotel & Residence', 'btn-round'],
            ['3','26/11/2021', '123456789', 'Bahia Mar Boutique Hotel', '0000', 'Bahia Mar Boutique Hotel', 'btn-simple'],
            ['4','29/11/2021','123456789', 'Vilanculos Beach Lodge and Restaurant', '0000', 'Vilanculos Beach Lodge and Restaurant', 'btn-round'],
            ['5','29/11/2021', '123456789', 'Beira Terrace Hotel', '0000', 'Beira Terrace Hotel', '']
            ['6','Brielle Williamson','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['7','Caesar Vance','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['8','Cedric Kelly','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['9','Charde Marshall','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['10','Colleen Hurst','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['11','Dai Rios', 'Andrew Mike', 'Develop', '2013', '99,225',''],
            ['12','Doris Wilder', 'John Doe', 'Design', '2012', '89,241', 'btn-round'],
            ['13','Fiona Green', 'Alex Mike', 'Design', '2010', '92,144', 'btn-simple'],
            ['14','Garrett Winters','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['15','Gavin Cortez', 'Paul Dickens', 'Communication', '2015', '69,201', ''],
            ['16','Gavin Joyce','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['17','Gloria Little','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['18','Haley Kennedy','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['19','Herrod Chandler','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['20','Hope Fuentes','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['21','Howard Hatfield', 'Andrew Mike', 'Develop', '2013', '99,225',''],
            ['22','Jena Gaines', 'John Doe', 'Design', '2012', '89,241', 'btn-round'],
            ['23','Jenette Caldwell', 'Alex Mike', 'Design', '2010', '92,144', 'btn-simple'],
            ['24','Jennifer Chang','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['25','Martena Mccray', 'Paul Dickens', 'Communication', '2015', '69,201', ''],
            ['26','Michael Silva','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['27','Michelle House','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['28','Paul Byrd','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['29','Prescott Bartlett','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['30','Quinn Flynn','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['31','Rhona Davidson', 'Andrew Mike', 'Develop', '2013', '99,225',''],
            ['32','Shou Itou', 'John Doe', 'Design', '2012', '89,241', 'btn-round'],
            ['33','Sonya Frost', 'Alex Mike', 'Design', '2010', '92,144', 'btn-simple'],
            ['34','Suki Burks','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['35','Tatyana Fitzpatrick', 'Paul Dickens', 'Communication', '2015', '69,201', ''],
            ['36','Tiger Nixon','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['37','Timothy Mooney','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['38','Unity Butler','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['39','Vivian Harrell','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round'],
            ['40','Yuri Berry','Mike Monday', 'Marketing', '2013', '49,990', 'btn-round']
        ]
     };*/

    this.territoryService.getProvinces().subscribe(
      (response: TerritoryModel[]) => {
        this.territoryModels = response;
        console.log(this.territoryModels);
      },
      (error: HttpErrorResponse) => {
        alert(error.message);
      }
    );

    this.settingsService.findEnterpriseTypes().subscribe(
      (response: EnterpriseTypeModel[]) => {
        this.enterpriseTypeModels = response;
        console.log(this.enterpriseTypeModels);
      },
      (error: HttpErrorResponse) => {
        alert(error.message);
      }
    );

    this.settingsService.findEnterpriseCategories().subscribe(
      (response: EnterpriseCategoryModel[]) => {
        this.enterpriseCategoryModels = response;
        console.log(this.enterpriseCategoryModels);
      },
      (error: HttpErrorResponse) => {
        alert(error.message);
      }
    );

    this.settingsService.findEnterpriseClassifications().subscribe(
      (response: EnterpriseClassificationModel[]) => {
        this.enterpriseClassificationModels = response;
        console.log(this.enterpriseClassificationModels);
      },
      (error: HttpErrorResponse) => {
        alert(error.message);
      }
    );

    this.settingsService.findRoomTypes().subscribe(
      (response: RoomTypeModel[]) => {
        this.roomTypeModels = response;
        console.log(this.roomTypeModels);
      },
      (error: HttpErrorResponse) => {
        alert(error.message);
      }
    );

    // this.settingsService.findServiceTypes().subscribe(
    //   (response: ServiceTypeModel[]) => {
    //     this.serviceTypeModels = response;
    //     console.log(this.serviceTypeModels);
    //   },
    //   (error: HttpErrorResponse) => {
    //     alert(error.message);
    //   }
    // );

    this.settingsService.findCareers().subscribe(
      (response: CareerModel[]) => {
        this.careerModels = response;
        console.log(this.careerModels);
      },
      (error: HttpErrorResponse) => {
        alert(error.message);
      }
    );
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
