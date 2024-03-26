import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/auth/auth.service';
import { EnterpriseModel } from 'src/app/enterprise/enterprise.model';
import { EnterpriseService } from 'src/app/enterprise/enterprise.service';
import { Principal } from 'src/app/user/user.model';
import { RegisterReveneuNationalModel, ReveneuModel } from '../models/revenue.model';
import { RevenueService } from '../services/revenue.service';
import { StatisticService } from '../services/statistic.service';

declare var $: any;

declare interface DataTable {
  headerRow: string[];
  footerRow: string[];
  dataRows: string[][];
}

@Component({
  selector: 'app-list-revenue',
  templateUrl: './list-revenue.component.html',
  styleUrls: ['./list-revenue.component.css'],
})
export class ListRevenueComponent implements OnInit {
  public dataTable: DataTable;
  // public revenues: ReveneuModel[] = [];
  public revenues: any;
  public revenuesList: any;
  public enterprises: EnterpriseModel[] = [];

  principal: Principal;

  constructor(
    private revenueService: RevenueService,
    private statisticService: StatisticService,
    private enterpriseService: EnterpriseService,
    private toastrService: ToastrService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.dataTable = {
      headerRow: [
        '#',
        'Data de aprovação',
        'NUIT',
        'Nome',
        'Alvará',
        'Nome comercial',
        'Acção',
      ],
      footerRow: [
        '#',
        'Data de aprovação ',
        'NUIT',
        'Nome',
        'Alvará',
        'Nome comercial',
        'Acção',
      ],
      dataRows: [],
    };

    //   this.revenueService.getAllRevenue().subscribe(
    //     (response: ReveneuModel[]) => {
    //       this.revenues = response;
    //       console.log(this.revenues);
    //     },
    //     (error: HttpErrorResponse) => {
    //       alert(error.message);
    //     }
    // );

    this.principal = this.authService.getPrincipal();

    if (this.principal.roleCode === 203) {
      this.enterpriseService
        .findEnterprisesByRepresentative(this.principal.username)
        .subscribe((response) => {
          this.enterprises = response;
        });
      // this.revenueService.findRevenueByGroup(null).subscribe((response) => {
      //   this.revenues = response;
      // });

      // this.revenueService.getAllRevenue().subscribe(
      //   (response: any[]) => {
      //     this.revenues = response;
      //     //Listar Por Variavel
      //     // revenuesList
      //     console.log(this.revenues);
      //   },
      //   (error: HttpErrorResponse) => {
      //     alert(error.message);
      //   }
      // );

      this.statisticService.findRevenueByNuit(this.principal.username).subscribe(
        (response: any[]) => {
          this.revenues = response;
          //Listar Por Variavel
          // revenuesList
          console.log(this.revenues);
        },
        (error: HttpErrorResponse) => {
          alert(error.message);
        }
      );


    } else {
      if (this.principal.accessLevel == 'PROVINCIAL') {
        this.enterpriseService
          .findEnterprisesByProvince(this.principal.provinceId)
          .subscribe((response) => {
            this.enterprises = response;
          });
        this.revenueService
          .findRevenueByGroup(this.principal.provinceId)
          .subscribe((response) => {
            this.revenues = response;
          });
      } else {
        this.enterpriseService.findAllEnterprises({}).subscribe((response) => {
          this.enterprises = response;
        });
        this.revenueService.getAllRevenue().subscribe(
          (response: any[]) => {
            this.revenues = response;
            //Listar Por Variavel
            // revenuesList
            console.log(this.revenues);
          },
          (error: HttpErrorResponse) => {
            alert(error.message);
          }
        );
      }
    }
  }

  inactiverevenue() {
    this.toastrService.info(
      'Informação de Recita de pagamento inativado com sucesso'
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
