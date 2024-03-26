import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/auth/auth.service';
import { EnterpriseModel } from 'src/app/enterprise/enterprise.model';
import { EnterpriseService } from 'src/app/enterprise/enterprise.service';
import { Principal } from 'src/app/user/user.model';
import { GuestModel } from '../models/guest.model';
import { GuestOvernightModel } from '../models/guestovernight.model';
import { OvernightModel } from '../models/overnight.model';
import { RoomOccupancyModel, RoomTypeModel } from '../models/roomoccupancy.model';
import { StatisticService } from '../services/statistic.service';

declare var $: any;

declare interface DataTable {
  headerRow: string[];
  footerRow: string[];
  dataRows: string[][];
}

@Component({
  selector: 'app-list-general-information',
  templateUrl: './list-general-information.component.html',
  styleUrls: ['./list-general-information.component.css'],
})
export class ListGeneralInformationComponent implements OnInit {
  public dataTable: DataTable;
  public RoomOccupancys: RoomOccupancyModel[] = [];
  public roomtypes: RoomTypeModel[] = [];
  public guests: GuestModel[] = [];
  public guestsovernights: GuestOvernightModel[] = [];
  public overnights: OvernightModel[] = [];
  public enterprises: EnterpriseModel[] = [];
  public operatorNuit: any;

  principal: Principal;

  constructor(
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

    this.principal = this.authService.getPrincipal();

    if (this.principal.roleCode === 203) {
      this.enterpriseService
        .findEnterprisesByRepresentative(this.principal.username)
        .subscribe((response) => {
          this.enterprises = response;
          // this.operatorNuit = response.
          // const filteredArray = response.filter(enterprise => enterprise.nuit.match('400002797'));

          // console.log(filteredArray);
          console.log("NNN", this.enterprises)
        });


        
        

      // this.statisticService
      //   .findRoomOccupancyByGroup(null)
      //   .subscribe((response) => {
      //     this.RoomOccupancys = response;
      //   });
      this.statisticService.getRoomOccupancy().subscribe(
           (response: RoomOccupancyModel[]) => {
            //  this.RoomOccupancys = response.filter(roomOccupancys => roomOccupancys.enterprise.nuit === 400063605);
             this.RoomOccupancys = response;
             console.log(this.RoomOccupancys);
           },
           (error: HttpErrorResponse) => {
            //  alert(error.message);
            this.toastrService.success('Sem informação de quartos registados');
           }
         );

      // this.statisticService.findOvernightByGroup(null).subscribe((response) => {
      //   this.overnights = response;
      // });

      // this.statisticService.findGuestByGroup(null).subscribe((response) => {
      //   this.guests = response;
      // });

      this.statisticService.getRoomOccupancy().subscribe(
        (response: RoomOccupancyModel[]) => {
          // this.RoomOccupancys = response.filter(roomOccupancys => roomOccupancys.enterprise.nuit === 400063605);
          this.RoomOccupancys = response;
          console.log(this.RoomOccupancys, "AAA");
        },
        (error: HttpErrorResponse) => {
          //alert(error.message);
          this.toastrService.success('Sem informação de quartos registados');
        }
      );

      this.statisticService.getGuestOvernight().subscribe(
        (response: GuestOvernightModel[]) => {
          // this.guestsovernights = response.filter(roomOccupancys => roomOccupancys.enterprise.nuit === 400063605);
          this.guestsovernights = response;
          console.log(this.guestsovernights, "BBB");
        },
        (error: HttpErrorResponse) => {
          //alert(error.message);
          this.toastrService.success('Sem informação de Hospedese e Dormidas registados');
        }
      );

      

    } else {
      if (this.principal.accessLevel == 'PROVINCIAL') {
        this.enterpriseService
          .findEnterprisesByProvince(this.principal.provinceId)
          .subscribe((response) => {
            this.enterprises = response;
          });

        // this.statisticService.findRoomOccupancyByGroup(this.principal.provinceId)
        //   .subscribe((response) => {
        //     this.RoomOccupancys = response;
        // });

        // this.statisticService.findOvernightByGroup(this.principal.provinceId)
        // .subscribe((response) => {
        //   this.overnights = response;
        // });

        // this.statisticService.findGuestByGroup(this.principal.provinceId)
        // .subscribe((response) => {
        //   this.guests = response;
        // });
      } else {
        this.enterpriseService.findAllEnterprises({}).subscribe((response) => {
          this.enterprises = response;
        });
        this.statisticService.getRoomOccupancy().subscribe(
          (response: RoomOccupancyModel[]) => {
            this.RoomOccupancys = response;
            console.log(this.RoomOccupancys, "AAA");
          },
          (error: HttpErrorResponse) => {
            //alert(error.message);
            this.toastrService.success('Sem informação de quartos registados');
          }
        );

        // this.statisticService.getOvernight().subscribe(
        //   (response: OvernightModel[]) => {
        //     this.overnights = response;
        //     console.log(this.overnights);
        //   },
        //   (error: HttpErrorResponse) => {
        //     alert(error.message);
        //   }
        // );

        this.statisticService.getGuestOvernight().subscribe(
          (response: GuestOvernightModel[]) => {
            this.guestsovernights = response;
            console.log(this.guestsovernights, "BBB");
          },
          (error: HttpErrorResponse) => {
            //alert(error.message);
            this.toastrService.success('Sem informação de Hospedese e Dormidas registados');
          }
        );
      }
    }

    //  this.statisticService.getRoomOccupancy().subscribe(
    //   (response: RoomOccupancyModel[]) => {
    //     this.RoomOccupancys = response;
    //     console.log(this.RoomOccupancys);
    //   },
    //   (error: HttpErrorResponse) => {
    //     alert(error.message);
    //   }
    // );

    // this.statisticService.getOvernight().subscribe(
    //   (response: OvernightModel[]) => {
    //     this.overnights = response;
    //     console.log(this.overnights);
    //   },
    //   (error: HttpErrorResponse) => {
    //     alert(error.message);
    //   }

    // );

    // this.statisticService.getGuest().subscribe(
    //   (response: GuestModel[]) => {
    //     this.guests = response;
    //     console.log(this.guests);
    //   },
    //   (error: HttpErrorResponse) => {
    //     alert(error.message);
    //   }

    // );
  }

  inactiveroomoccupancy() {
    this.toastrService.info('Informação de Quartos inativado com sucesso');
  }

  inactiveguest() {
    this.toastrService.info('Informação de Hospedes inativado com sucesso');
  }

  inactiveovernight() {
    this.toastrService.info('Informação de Dormidas inativado com sucesso');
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
