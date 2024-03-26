import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, OnChanges } from '@angular/core';
import { FormControl, NgForm, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { EnterpriseModel, EnterpriseRoomModel } from 'src/app/enterprise/enterprise.model';
import { EnterpriseService } from 'src/app/enterprise/enterprise.service';
import { CodeDescriptionModel, TerritoryModel } from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { Principal } from 'src/app/user/user.model';
import { GuestModel, RegisterGuestModel } from '../models/guest.model';
import { GuestForeignModel, GuestOvernightModel, RegisterGuestOvernightModel, RegisterguestforeignModel } from '../models/guestovernight.model';
import { NuitModel } from '../models/nuit.model';
import {
  OvernightModel,
  RegisterOvernightModel,
} from '../models/overnight.model';
import {
  RegisterRoomOccupancyModel,
  RoomOccupancyModel,
  RoomTypeModel,
} from '../models/roomoccupancy.model';
import { NuitService } from '../services/nuit.service';
import { StatisticService } from '../services/statistic.service';
// import * as $ from 'jquery';

declare var swal: any;
declare var $: any;

interface FileReaderEventTarget extends EventTarget {
  result: string;
}
interface FileReaderEvent extends Event {
  target: FileReaderEventTarget;
  getMessage(): string;
}

@Component({
  selector: 'app-register-general-information',
  templateUrl: './register-general-information.component.html',
})
export class RegisterGeneralInformationComponent implements OnInit {
  focus;
  focus1;
  focus2;

  statisticalForm: FormGroup;
  public nuits: NuitModel[];
  // public enterprises: EnterpriseModel[] = [];

  enterprises: EnterpriseModel[];

  public RegisterRoomOccupancys: RegisterRoomOccupancyModel[] = [];
  public RoomOccupancys: RoomOccupancyModel[] = [];
  public guests: GuestModel[] = [];
  public RegisterGuests: RegisterGuestModel[] = [];
  public Overnighs: OvernightModel[] = [];
  public RegisterOvernight: RegisterOvernightModel[] = [];
       guestovernights: GuestOvernightModel[] = [];
  public registerguestovernights: RegisterGuestOvernightModel[] = [];
  public guestForeign: GuestForeignModel[] = []; 
  public guestForeigns: GuestForeignModel[] =[]; 
  public Registerguestforeign:RegisterguestforeignModel [] =[]; 


  countries: Observable<TerritoryModel[]>;
  types: CodeDescriptionModel[] = [];
  // roomTypes: Observable<CodeDescriptionModel[]>;
  // rooms: Observable<EnterpriseRoomModel[]>;
  rooms: any;

  teste: any
   
  isForeign = false;

  identerprises: number;
  public roomTypeModel: RoomTypeModel;
  date: Date = new Date();
  

  principal: Principal;

  RegisterRoomOccupancyss: RegisterRoomOccupancyModel;

  roomName = '';

  countryName = '';

  dateSent;
  dateReceived;
  todaysdate;

  constructor(
    private NuitService: NuitService,
    private statisticService: StatisticService,
    private enterpriseService: EnterpriseService,
    private toastrService: ToastrService,
    private authService: AuthService,
    private lookupService: LookupService,
    private router: Router,
    private territoryService: TerritoryService,
  ) {}

  // public getNuitInfo(): void {
  //     this.nuitService.getNuit().subscribe(
  //       (response: NuitModel[]) => {
  //         this.nuits = response;
  //         console.log(this.nuits);
  //       },
  //       (error: HttpErrorResponse) => {
  //         alert(error.message);
  //       }
  //     );
  //   }

  ngOnInit() {
    //this.getNuitInfo();
    // this.getAllEnterpriseModel();
    // this.getAllCountries();

    this.types = this.lookupService.getRevenueType();

    this.todaysdate=new Date().getFullYear()+'-'+('0' + (new Date().getMonth() + 1)).slice(-2);
    console.log(this.todaysdate)

    this.countries = this.territoryService.getCountries();

    //  this.rooms = this.lookupService.getRoomTypes();
    // this.rooms = this.lookupService.getRoomTypes();

    this.principal = this.authService.getPrincipal();

    // this.date = new Date;
   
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
            this.enterprises = response;
          });
      } else {
        this.enterpriseService.findAllEnterprises({}).subscribe((response) => {
          this.enterprises = response;
        });
      }
    }

    this.statisticalForm = new FormGroup({
      enterpriseId: new FormControl(this.identerprises, Validators.required),
      month: new FormControl(null, Validators.required),
      day: new FormControl(null, Validators.required),
      roomTypeId: new FormControl(null, Validators.required),
      occupancyLevel: new FormControl(null, Validators.required),
      pricePerRoom: new FormControl(null, Validators.required),
      occupiedBeds: new FormControl(null, Validators.required),
      countryOfOriginId: new FormControl(null, Validators.required),
      residentGuests: new FormControl(null, Validators.required),
      nonResidentGuests: new FormControl(null, Validators.required),
      residentOvernights: new FormControl(null, Validators.required),
      nonResidentOvernights: new FormControl(null, Validators.required),
      type_identification: new FormControl(null,Validators.required),
      idIdentification: new FormControl(null,Validators.required),
      meansOftransport: new FormControl(null,Validators.required),
      // countryId: new FormControl(null,Validators.required),
     
    });

    // this.statisticalForm = new FormGroup({
    //   enterpriseId: new FormControl(this.identerprises, Validators.required),
    //   month: new FormControl(null, Validators.required),
    //   roomTypeId: new FormControl(null, Validators.required),
    //   occupancyLevel: new FormControl(null, Validators.required),
    //   pricePerRoom: new FormControl(null, Validators.required),
    //   occupiedBeds: new FormControl(null, Validators.required),
    //   countryOfOriginId: new FormControl(null, Validators.required),
    //   residentGuests: new FormControl(null, Validators.required),
    //   nonResidentGuests: new FormControl(null, Validators.required),
    //   residentOvernights: new FormControl(null, Validators.required),
    //   nonResidentOvernights: new FormControl(null, Validators.required),
    // });
  }

  changeNuit(e) {
    console.log(e.target.value);
    this.enterpriseService.findEnterprise(e.target.value) .subscribe((response) => {
      this.identerprises = response.id;
      this.rooms = response.rooms;
    });
    console.log(this.rooms);
  }
  searchByEnterprise(){
    
  }

  changeRoom(e) {
    this.roomName = e.target.selectedOptions[0].text;
  }

  changeCountry(e) {
    this.isForeign = e.target.selectedOptions[0].text !== 'Moçambique';
    
  }

  getSumOccupancyLevel() {
    let sum: number = 0;
    this.RegisterRoomOccupancys.forEach((a=> sum += a.occupancyLevel));
    return sum;
  }

  getSumPricePerRoom() {
    let sum: number = 0;
    this.RegisterRoomOccupancys.forEach((a=> sum += a.pricePerRoom));
    return sum;
  }

  getSumoccupiedBeds() {
    let sum: number = 0;
    this.RegisterRoomOccupancys.forEach((a=> sum += a.occupiedBeds));
    return sum;
  }

  changeDate(){
    this.dateSent=new Date(this.dateSent).getFullYear()+'-'+('0' + new Date(this.dateSent).getMonth()).slice(-2)+'-'+('0' + new Date().getDate()).slice(-2);
     
    console.log(this.dateSent)
    this.dateReceived=this.dateSent
    
    
  }


  showaddRoomOccupancy() {
    if (
      this.statisticalForm.get('roomTypeId').value &&
      this.statisticalForm.get('occupancyLevel').value &&
      this.statisticalForm.get('pricePerRoom').value &&
      this.statisticalForm.get('occupiedBeds').value
    ) {
      this.RegisterRoomOccupancys.push({
        enterpriseId: this.identerprises,
        month: this.statisticalForm.get('month').value,
        day: this.statisticalForm.get('day').value,
        roomTypeId: this.statisticalForm.get('roomTypeId').value,
        occupancyLevel: this.statisticalForm.get('occupancyLevel').value,
        pricePerRoom: this.statisticalForm.get('pricePerRoom').value,
        occupiedBeds: this.statisticalForm.get('occupiedBeds').value,

        // roomType: this.statisticalForm.get('roomTypeId').value,
      });

      this.statisticalForm.get('roomTypeId').setValue(null);
      this.statisticalForm.get('occupancyLevel').setValue(null);
      this.statisticalForm.get('pricePerRoom').setValue(null);
      this.statisticalForm.get('occupiedBeds').setValue(null);
    }
  }


  getSumResidentGuests() {
    let sum: number = 0;
    this.registerguestovernights.forEach((a=> sum += a.residentGuests));
    return sum;
  }

  getSumNonResidentGuests() {
    let sum: number = 0;
    this.registerguestovernights.forEach((a=> sum += a.nonResidentGuests));
    return sum;
  }

  getSumResidentOvernights() {
    let sum: number = 0;
    this.registerguestovernights.forEach((a=> sum += a.residentOvernights));
    return sum;
  }

  getSumNonResidentOvernights() {
    let sum: number = 0;
    this.registerguestovernights.forEach((a=> sum += a.nonResidentOvernights));
    return sum;
  }

  getSumGuestforeign() {
    let sum: number = 0;
    this.registerguestovernights.forEach((a=> sum += a.nonResidentGuests));
    return sum;
  }



 showaddGuestforeign() {
  console.log("1");
  if (
     this.statisticalForm.get('type_identification').value &&
      this.statisticalForm.get('idIdentification').value &&
      this.statisticalForm.get('countryOfOriginId').value
      
  ) {
    console.log("2");
    this.Registerguestforeign.push({
      type_identification: this.statisticalForm.get('type_identification').value,
      idIdentification: this.statisticalForm.get('idIdentification').value,
      meansOftransport: this.statisticalForm.get('meansOftransport').value,
      countryId: this.statisticalForm.get('countryOfOriginId').value,
      enterpriseId: this.identerprises,
      month: this.statisticalForm.get('month').value,
      day: this.statisticalForm.get('day').value,

    });
   
    this.statisticalForm.get('type_identification').setValue(null);
    this.statisticalForm.get('idIdentification').setValue(null);
    this.statisticalForm.get('countryId').setValue(null);
    }   
    console.log("3");
 }
   
  showaddGuestOvernight() {
    if (
      this.statisticalForm.get('countryOfOriginId').value &&
      this.statisticalForm.get('residentGuests').value &&
      this.statisticalForm.get('nonResidentGuests').value &&
      this.statisticalForm.get('residentOvernights').value &&
      this.statisticalForm.get('nonResidentOvernights').value
    ) {
      this.registerguestovernights.push({
        enterpriseId: this.identerprises,
        month: this.statisticalForm.get('month').value,
        day: this.statisticalForm.get('day').value,
        countryOfOriginId: this.statisticalForm.get('countryOfOriginId').value,
        residentGuests: this.statisticalForm.get('residentGuests').value,
        nonResidentGuests: this.statisticalForm.get('nonResidentGuests').value,
        residentOvernights: this.statisticalForm.get('residentOvernights').value,
        nonResidentOvernights: this.statisticalForm.get('nonResidentOvernights').value,
      });


      this.statisticalForm.get('countryOfOriginId').setValue(null);
      this.statisticalForm.get('residentGuests').setValue(null);
      this.statisticalForm.get('nonResidentGuests').setValue(null);
      this.statisticalForm.get('residentOvernights').setValue(null);
      this.statisticalForm.get('nonResidentOvernights').setValue(null);
    }
  }

  onRemoveRoomOccupancy(index: any) {
    this.RegisterRoomOccupancys.splice(index, 1);
  }

  onRemoveGuestOvernight(index: any) {
    this.registerguestovernights.splice(index, 1);
  }


  onRemoveGuestforeign(index: any) {
    this.Registerguestforeign.splice(index, 1);
  }
  onCancel(){
    this.router.navigate([`admin/enterprises/list-enterprises`]);
    //this.statisticalForm.reset();
  }
   
  CountryChange(e){
    this.isForeign = e.target.selectedOptions[0].text !== 'Moçambique';
   
  }
  



  onSubmit() {
    console.log(this.RegisterRoomOccupancys);
    this.RegisterRoomOccupancyss = Object.assign(
      this.RegisterRoomOccupancys,
      // this.Registerguestforeign,
      this.statisticalForm.value
    );
    this.statisticService.addStatsInformation({
      roomOccupancy:this.RegisterRoomOccupancys,
      guestOvernight: this.registerguestovernights,
      guestForeign:this.Registerguestforeign,
     }
      
     ).subscribe(
      (data) => {
           this.statisticalForm.reset();
           this.RegisterRoomOccupancys = [];
           this.Registerguestforeign = [];
           this.registerguestovernights = []
           this.toastrService.success(
             'Informação referentes aos quartos, hospedes e dormidas registada com sucesso'
           );
         },
         (error) =>
           this.toastrService.success(
             'Informação referentes aos quartos, hospedes e dormidas não registado -- ERROR'
           )

           
       );

       this.RegisterRoomOccupancys.splice;
       this.registerguestovernights.splice;
       this.Registerguestforeign.splice;
  }
}
