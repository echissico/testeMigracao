import { Component, OnInit, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable, ReplaySubject, Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { ValidationService } from 'src/app/shared/services/validation.service';
import { NuitService } from 'src/app/statistical-information/services/nuit.service';

import {
  EnterpriseBankModel,
  EnterpriseDocumentModel,
  EnterpriseModel,
  EnterpriseRepresentativeModel,
  EnterpriseRoomModel,
  EnterpriseWorkerModel,
} from 'src/app/enterprise/enterprise.model';

import { AuthService } from 'src/app/auth/auth.service';
import { Principal } from 'src/app/user/user.model';
import { EnterpriseService } from 'src/app/enterprise/enterprise.service';
import { RevenueService } from '../services/revenue.service';
import { RegisterReveneuForeignModel, RegisterReveneuNationalModel } from '../models/revenue.model';
import { RegisterRoomOccupancyModel, RoomOccupancyModel } from '../models/statistical-information.model';
import { GuestModel, RegisterGuestModel } from '../models/guest.model';
import { OvernightModel, RegisterOvernightModel } from '../models/overnight.model';
import { GuestForeignModel, GuestOvernightModel, RegisterGuestOvernightModel, RegisterguestforeignModel } from '../models/guestovernight.model';
import { StatisticService } from '../services/statistic.service';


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
  selector: 'app-add-statistical-information',
  templateUrl: './add-statistical-information.component.html',
  styleUrls: ['./add-statistical-information.component.css']
})
export class AddStatisticalInformationComponent implements OnInit {
  enterpriseForm: FormGroup;
  statisticalForm: FormGroup;
  revenueForm: FormGroup;
  situations: CodeDescriptionModel[] = [];
  statuses: CodeDescriptionModel[] = [];
  types: Observable<CodeDescriptionModel[]>;
  categories: Observable<CodeDescriptionModel[]>;
  classifications: Observable<CodeDescriptionModel[]>;
  careers: Observable<CodeDescriptionModel[]>;
  universitys: Observable<CodeDescriptionModel[]>;
  careersClassifications: Observable<CodeDescriptionModel[]>;
  countries: Observable<TerritoryModel[]>;
  provinces: Observable<TerritoryModel[]>;
  districts: Observable<TerritoryModel[]>;
  roomTypes: Observable<CodeDescriptionModel[]>;
  mozBanks: Observable<CodeDescriptionModel[]>;
  administrativePosts: Observable<TerritoryModel[]>;
  representatives: EnterpriseRepresentativeModel[] = [];
  workers: EnterpriseWorkerModel[] = [];
  banks: EnterpriseBankModel[] = [];
  rooms:  EnterpriseRoomModel[] = [];
  documents: EnterpriseDocumentModel[] = [];
  revenueType: CodeDescriptionModel[] = [];
  revenueNational: RegisterReveneuNationalModel[] = [];
  revenueForeign: RegisterReveneuForeignModel[] = [];
  countryName = '';
  bankCountryName = '';
  workerCountryName = '';
  careerDescription = '';
  careerClassificationsDescription = '';
  roomTypeDescription = '';
  bankName = '';
  isForeign = false;
  base64Output: string;
  file: File;

  subscription: Subscription;

  uuid: string;
  enterprise: EnterpriseModel;
  worker: EnterpriseWorkerModel;

  manager: EnterpriseRepresentativeModel;

  showNuitRepresentative: any;
   
  showNuit: any;
  showNuitmaneger: any;

  minRoomHotel = false;

  principal: Principal;

  showNationalBanktotal: boolean = false;
  showNationalForeignertotal: boolean = false;


  public nuitsmaneger = {} as any;
  public nuitsrepresentative = {} as any;

  roomName = '';


  public RegisterRoomOccupancys: RegisterRoomOccupancyModel[] = [];
  public RoomOccupancys: RoomOccupancyModel[] = [];
  public guests: GuestModel[] = [];
  public RegisterGuests: RegisterGuestModel[] = [];
  public Overnighs: OvernightModel[] = [];
  public RegisterOvernight: RegisterOvernightModel[] = [];
  public guestovernights: GuestOvernightModel[] = [];
  public registerguestovernights: RegisterGuestOvernightModel[] = [];
  public guestForeign: GuestForeignModel[] = []; 
  public guestForeigns: GuestForeignModel[] =[]; 
  public Registerguestforeign:RegisterguestforeignModel [] =[]; 



  identerprises: number;

  dateSent;
  dateReceived;
  todaysdate;

  RegisterRoomOccupancyss: RegisterRoomOccupancyModel;

  constructor(
    private route: ActivatedRoute,
    private enterpriseService: EnterpriseService,
    private territoryService: TerritoryService,
    private lookupService: LookupService,
    private toastrService: ToastrService,
    private nuitService: NuitService,
    private router: Router,
    private validationService: ValidationService,
    private authService: AuthService,
    private revenueService: RevenueService,
    private statisticService: StatisticService,
  ) {

    this.principal = this.authService.getPrincipal();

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
   
        enterpriseId: new FormControl(null, Validators.required),
      
      revenue_type: new FormControl(null),
      country_id: new FormControl(null, Validators.required),
      foreign_bank: new FormControl(null, Validators.required),
      value: new FormControl(null, Validators.required),
      foreignervalue: new FormControl(null, Validators.required),
      banks: new FormControl(null, Validators.required),
      cateringRevenue: new FormControl(null, Validators.required),
  
        workersInfo: new FormGroup({
          workerCountryId: new FormControl(null, Validators.required),
          workerCareerId: new FormControl(null, Validators.required),
          careerClassificationId: new FormControl(null, Validators.required),
          workerGender: new FormControl(null, Validators.required),
          numberOfWorkers: new FormControl(null, Validators.required),
          numberOfWorkersSeasonal: new FormControl(null, Validators.required),
        }),
  
        roomsInfo: new FormGroup({
          roomTypeId: new FormControl(null, Validators.required),
          numberOfRooms: new FormControl(null, Validators.required),
        }),
  
        numberOfTables: new FormControl(null),
        numberOfChairs: new FormControl(null),
        maximumConferenceRoomCapacity: new FormControl(null),
        numberOfConferenceRooms: new FormControl(null),
  
        managerName: new FormControl(null),
        managerNuit: new FormControl(null, this.validationService.invalidNuit),
        managerEmail: new FormControl(null),
        managerPhone: new FormControl(null),
        managerCountryId: new FormControl(null),
  
        repInfo: new FormGroup({
          repNuit: new FormControl(null, [
            Validators.required,
            this.validationService.invalidNuit,
          ]),
          repName: new FormControl(this.nuitsrepresentative.entityName, Validators.required),
          repEmail: new FormControl(null, [
            Validators.required,
            Validators.email,
          ]),
          repPhone: new FormControl(null, Validators.required),
          repCountryId: new FormControl(null, Validators.required),
          isUser: new FormControl(null),
        }),
  
        bankingInfo: new FormGroup({
          bankCountryId: new FormControl(null, Validators.required),
          bankId: new FormControl(null),
          foreignBank: new FormControl(null),
          // accountNumber: new FormControl(null, Validators.required),
        }),
  
        docInfo: new FormGroup({
          documentType: new FormControl(null, Validators.required),
          file: new FormControl(null, Validators.required),
        }),
      });
      
  

   

  }

  readURL(input) {
    if (input.files && input.files[0]) {
      var reader: any = new FileReader();

      reader.onload = (e: FileReaderEvent) => {
        $('#wizardPicturePreview').attr('src', e.target.result).fadeIn('slow');
      };
      reader.readAsDataURL(input.files[0]);
    }
  }
  onFinishWizard() {
    //here you can do something, sent the form to server via ajax and show a success message with swal
    swal('Good job!', 'You clicked the finish button!', 'success');
  }

  async ngOnInit() {

    

    setTimeout(function () {
      $('.card.card-wizard').addClass('active');
    }, 600);
    if ($('.selectpicker').length != 0) {
      $('.selectpicker').selectpicker({
        iconBase: 'nc-icon',
        tickIcon: 'nc-check-2',
      });
    }
    // Code for the Validator
    const $validator = $('.card-wizard form').validate({
      rules: {},

      highlight: function (element) {
        $(element)
          .closest('.form-group')
          .removeClass('has-success')
          .addClass('has-danger');
      },
      success: function (element) {
        $(element)
          .closest('.form-group')
          .removeClass('has-danger')
          .addClass('has-success');
      },
      errorPlacement: function (error, element) {
        $(element).append(error);
      },
    });
    // Wizard Initialization
    $('.card-wizard').bootstrapWizard({
      tabClass: 'nav nav-pills',
      nextSelector: '.btn-next',
      previousSelector: '.btn-previous',

      onNext: function (tab, navigation, index) {
        var $valid = $('.card-wizard form').valid();
        if (!$valid) {
          $validator.focusInvalid();
          return false;
        }
        return true;
      },

      onInit: function (tab: any, navigation: any, index: any) {
        // check number of tabs and fill the entire row
        let $total = navigation.find('li').length;
        let $wizard = navigation.closest('.card-wizard');

        let $first_li = navigation.find('li:first-child a').html();
        let $moving_div = $('<div class="moving-tab">' + $first_li + '</div>');
        $('.card-wizard .wizard-navigation').append($moving_div);

        $total = $wizard.find('.nav li').length;
        let $li_width = 100 / $total;

        let total_steps = $wizard.find('.nav li').length;
        let move_distance = $wizard.width() / total_steps;
        let index_temp = index;
        let vertical_level = 0;

        let mobile_device = $(document).width() < 600 && $total > 3;

        if (mobile_device) {
          move_distance = $wizard.width() / 2;
          index_temp = index % 2;
          $li_width = 50;
        }

        $wizard.find('.nav li').css('width', $li_width + '%');

        let step_width = move_distance;
        move_distance = move_distance * index_temp;

        let $current = index + 1;

        if ($current == 1 || (mobile_device == true && index % 2 == 0)) {
          move_distance -= 8;
        } else if (
          $current == total_steps ||
          (mobile_device == true && index % 2 == 1)
        ) {
          move_distance += 8;
        }

        if (mobile_device) {
          let x: any = index / 2;
          vertical_level = parseInt(x);
          vertical_level = vertical_level * 38;
        }

        $wizard.find('.moving-tab').css('width', step_width);
        $('.moving-tab').css({
          transform:
            'translate3d(' + move_distance + 'px, ' + vertical_level + 'px, 0)',
          transition: 'all 0.5s cubic-bezier(0.29, 1.42, 0.79, 1)',
        });
        $('.moving-tab').css('transition', 'transform 0s');
      },

      onTabClick: function (tab: any, navigation: any, index: any) {
        const $valid = $('.card-wizard form').valid();

        if (!$valid) {
          return false;
        } else {
          return true;
        }
      },

      onTabShow: function (tab: any, navigation: any, index: any) {
        var $total = navigation.find('li').length;
        var $current = index + 1;

        var $wizard = navigation.closest('.card-wizard');

        // If it's the last tab then hide the last button and show the finish instead
        if ($current >= $total) {
          $($wizard).find('.btn-next').hide();
          $($wizard).find('.btn-finish').show();
        } else {
          $($wizard).find('.btn-next').show();
          $($wizard).find('.btn-finish').hide();
        }

        let button_text = navigation
          .find('li:nth-child(' + $current + ') a')
          .html();

        setTimeout(function () {
          $('.moving-tab').html(button_text);
        }, 150);

        var checkbox = $('.footer-checkbox');

        if (index == 0) {
          $(checkbox).css({
            opacity: '0',
            visibility: 'hidden',
            position: 'absolute',
          });
        } else {
          $(checkbox).css({
            opacity: '1',
            visibility: 'visible',
          });
        }

        $total = $wizard.find('.nav li').length;
        let $li_width = 100 / $total;

        let total_steps = $wizard.find('.nav li').length;
        let move_distance = $wizard.width() / total_steps;
        let index_temp = index;
        let vertical_level = 0;

        let mobile_device = $(document).width() < 600 && $total > 3;

        if (mobile_device) {
          move_distance = $wizard.width() / 2;
          index_temp = index % 2;
          $li_width = 50;
        }

        $wizard.find('.nav li').css('width', $li_width + '%');

        let step_width = move_distance;
        move_distance = move_distance * index_temp;

        $current = index + 1;

        // if($current == 1 || (mobile_device == true && (index % 2 == 0) )){
        //     move_distance -= 8;
        // } else if($current == total_steps || (mobile_device == true && (index % 2 == 1))){
        //     move_distance += 8;
        // }

        if (mobile_device) {
          let x: any = index / 2;
          vertical_level = parseInt(x);
          vertical_level = vertical_level * 38;
        }

        $wizard.find('.moving-tab').css('width', step_width);
        $('.moving-tab').css({
          transform:
            'translate3d(' + move_distance + 'px, ' + vertical_level + 'px, 0)',
          transition: 'all 0.5s cubic-bezier(0.29, 1.42, 0.79, 1)',
        });
      },
    });

    // Prepare the preview for profile picture
    $('#wizard-picture').change(function () {
      const input = $(this);

      if (input[0].files && input[0].files[0]) {
        const reader: any = new FileReader();

        reader.onload = function (e: FileReaderEvent) {
          $('#wizardPicturePreview')
            .attr('src', e.target.result)
            .fadeIn('slow');
        };
        reader.readAsDataURL(input[0].files[0]);
      }
    });

    $('[data-toggle="wizard-radio"]').click(function () {
      let wizard = $(this).closest('.card-wizard');
      wizard.find('[data-toggle="wizard-radio"]').removeClass('active');
      $(this).addClass('active');
      $(wizard).find('[type="radio"]').removeAttr('checked');
      $(this).find('[type="radio"]').attr('checked', 'true');
    });

    $('[data-toggle="wizard-checkbox"]').click(function () {
      if ($(this).hasClass('active')) {
        $(this).removeClass('active');
        $(this).find('[type="checkbox"]').removeAttr('checked');
      } else {
        $(this).addClass('active');
        $(this).find('[type="checkbox"]').attr('checked', 'true');
      }
    });

    $('.set-full-height').css('height', 'auto');

    // enterprise initialization
    this.situations = this.lookupService.getEnterpriseSituations();
    this.types = this.lookupService.getEnterpriseTypes();

    this.roomTypes = this.lookupService.getRoomTypes();
    this.countries = this.territoryService.getCountries();
    this.provinces = this.territoryService.getProvinces();
    this.mozBanks = this.lookupService.getBanks();

    
    this.universitys = this.lookupService.getAllUniversity();

    this.enterprise = {} as EnterpriseModel;
    this.manager = {} as EnterpriseRepresentativeModel;
    this.nuitsrepresentative.entityName;
    this.revenueType = this.lookupService.getRevenueType();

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
      this.careers = this.lookupService.getCareers(this.enterprise.typeId);
      // this.careersClassifications = this.lookupService.getCareersClassification(this.worker.careerClassificationId);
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

    this.documents = this.enterprise.documents;
    this.rooms = this.enterprise.rooms;
    this.workers = this.enterprise.workers;

    
    this.representatives = this.enterprise.representatives.filter(
      (rep) => rep.representativeType !== 'MANAGER'
    );
    this.banks = this.enterprise.banks;

    console.log(" Quartos", this.rooms,"Bancos", this.banks)
    this.manager = this.enterprise.representatives.find(
      (rep) => rep.representativeType === 'MANAGER'
    );

    if (this.manager?.id) {
      this.enterpriseForm.get('managerNuit').setValue(this.manager.nuit);
      this.enterpriseForm.get('managerNuit').disable();
      this.enterpriseForm.get('managerName').setValue(this.manager.name);
      this.enterpriseForm.get('managerName').disable();
      this.enterpriseForm.get('managerPhone').setValue(this.manager.phone);
      this.enterpriseForm.get('managerPhone').disable();
      this.enterpriseForm.get('managerEmail').setValue(this.manager.email);
      this.enterpriseForm.get('managerEmail').disable();
      this.enterpriseForm
        .get('managerCountryId')
        .setValue(this.manager.countryId);
      this.enterpriseForm.get('managerCountryId').disable();
    }

    this.subscription = this.enterpriseForm
      .get('bankingInfo.bankCountryId')
      .valueChanges.pipe(
        tap((countryId: number) => {
          if (countryId == 121) {
            this.enterpriseForm
              .get('bankingInfo.bankId')
              .setValidators(Validators.required);
            this.enterpriseForm
              .get('bankingInfo.foreignBank')
              .clearValidators();
          } else {
            this.enterpriseForm
              .get('bankingInfo.foreignBank')
              .setValidators(Validators.required);
            this.enterpriseForm.get('bankingInfo.bankId').clearValidators();
          }
          this.enterpriseForm
            .get('bankingInfo.bankId')
            .updateValueAndValidity();
          this.enterpriseForm
            .get('bankingInfo.foreignBank')
            .updateValueAndValidity();
        })
      )
      .subscribe();
    this.enterpriseForm.patchValue(this.enterprise);
  }

  ngAfterViewInit() {
    $(window).resize(() => {
      $('.card-wizard').each(function () {
        const $wizard = $(this);
        const index = $wizard.bootstrapWizard('currentIndex');
        let $total = $wizard.find('.nav li').length;
        let $li_width = 100 / $total;

        let total_steps = $wizard.find('.nav li').length;
        let move_distance = $wizard.width() / total_steps;
        let index_temp = index;
        let vertical_level = 0;

        let mobile_device = $(document).width() < 600 && $total > 3;

        if (mobile_device) {
          move_distance = $wizard.width() / 2;
          index_temp = index % 2;
          $li_width = 50;
        }

        $wizard.find('.nav li').css('width', $li_width + '%');

        let step_width = move_distance;
        move_distance = move_distance * index_temp;

        let $current = index + 1;

        if ($current == 1 || (mobile_device == true && index % 2 == 0)) {
          move_distance -= 8;
        } else if (
          $current == total_steps ||
          (mobile_device == true && index % 2 == 1)
        ) {
          move_distance += 8;
        }

        if (mobile_device) {
          let x: any = index / 2;
          vertical_level = parseInt(x);
          vertical_level = vertical_level * 38;
        }

        $wizard.find('.moving-tab').css('width', step_width);
        $('.moving-tab').css({
          transform:
            'translate3d(' + move_distance + 'px, ' + vertical_level + 'px, 0)',
          transition: 'all 0.5s cubic-bezier(0.29, 1.42, 0.79, 1)',
        });

        $('.moving-tab').css({
          transition: 'transform 0s',
        });
      });
    });
  }

  setFile(e) {
    this.file = (e.target as HTMLInputElement).files[0];
    this.convertFile(this.file).subscribe((base64) => {
      this.base64Output = base64;
    });
  }

  convertFile(file: File): Observable<string> {
    const result = new ReplaySubject<string>(1);
    const reader = new FileReader();
    reader.readAsBinaryString(file);
    reader.onload = (event) =>
      result.next(btoa(event.target.result.toString()));
    return result;
  }

  changeDate(){
    this.dateSent=new Date(this.dateSent).getFullYear()+'-'+('0' + new Date(this.dateSent).getMonth()).slice(-2)+'-'+('0' + new Date().getDate()).slice(-2);
     
    console.log(this.dateSent)
    this.dateReceived=this.dateSent
    
    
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


  showaddRoomOccupancy() {
    if (
      this.enterpriseForm.get('roomTypeId').value &&
      this.enterpriseForm.get('occupancyLevel').value &&
      this.enterpriseForm.get('pricePerRoom').value &&
      this.enterpriseForm.get('occupiedBeds').value
    ) {
      this.RegisterRoomOccupancys.push({
        enterpriseId: this.identerprises,
        month: this.enterpriseForm.get('month').value,
        day: this.enterpriseForm.get('day').value,
        roomTypeId: this.enterpriseForm.get('roomTypeId').value,
        occupancyLevel: this.enterpriseForm.get('occupancyLevel').value,
        pricePerRoom: this.enterpriseForm.get('pricePerRoom').value,
        occupiedBeds: this.enterpriseForm.get('occupiedBeds').value,

        // roomType: this.statisticalForm.get('roomTypeId').value,
      });

      this.enterpriseForm.get('roomTypeId').setValue(null);
      this.enterpriseForm.get('occupancyLevel').setValue(null);
      this.enterpriseForm.get('pricePerRoom').setValue(null);
      this.enterpriseForm.get('occupiedBeds').setValue(null);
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
     this.enterpriseForm.get('type_identification').value &&
      this.enterpriseForm.get('idIdentification').value &&
      this.enterpriseForm.get('countryOfOriginId').value
      
  ) {
    console.log("2");
    this.Registerguestforeign.push({
      type_identification: this.enterpriseForm.get('type_identification').value,
      idIdentification: this.enterpriseForm.get('idIdentification').value,
      meansOftransport: this.enterpriseForm.get('meansOftransport').value,
      countryId: this.enterpriseForm.get('countryOfOriginId').value,
      enterpriseId: this.identerprises,
      month: this.enterpriseForm.get('month').value,
      day: this.enterpriseForm.get('day').value,

    });
   
    this.enterpriseForm.get('type_identification').setValue(null);
    this.enterpriseForm.get('idIdentification').setValue(null);
    this.enterpriseForm.get('countryId').setValue(null);
    }   
    console.log("3");
 }
   
  showaddGuestOvernight() {
    if (
      this.enterpriseForm.get('countryOfOriginId').value &&
      this.enterpriseForm.get('residentGuests').value &&
      this.enterpriseForm.get('nonResidentGuests').value &&
      this.enterpriseForm.get('residentOvernights').value &&
      this.enterpriseForm.get('nonResidentOvernights').value
    ) {
      this.registerguestovernights.push({
        enterpriseId: this.identerprises,
        month: this.enterpriseForm.get('month').value,
        day: this.enterpriseForm.get('day').value,
        countryOfOriginId: this.enterpriseForm.get('countryOfOriginId').value,
        residentGuests: this.enterpriseForm.get('residentGuests').value,
        nonResidentGuests: this.enterpriseForm.get('nonResidentGuests').value,
        residentOvernights: this.enterpriseForm.get('residentOvernights').value,
        nonResidentOvernights: this.enterpriseForm.get('nonResidentOvernights').value,
      });


      this.enterpriseForm.get('countryOfOriginId').setValue(null);
      this.enterpriseForm.get('residentGuests').setValue(null);
      this.enterpriseForm.get('nonResidentGuests').setValue(null);
      this.enterpriseForm.get('residentOvernights').setValue(null);
      this.enterpriseForm.get('nonResidentOvernights').setValue(null);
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
 
   
  CountryChange(e){
    this.isForeign = e.target.selectedOptions[0].text !== 'Moçambique';
   
  }

  onValidateForm(field: string) {
    return this.validationService.showValidationMessage(
      this.enterpriseForm,
      field
    );
  }

  getFormErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.enterpriseForm, field);
  }
 
  showAddRevenueNational() {
    if (
      this.enterpriseForm.get('revenue_type').value &&
      this.enterpriseForm.get('banks').value &&
      this.enterpriseForm.get('value').value
    ) {
      this.revenueNational.push({
        enterpriseId: this.enterpriseForm.get('enterpriseId').value,
        month: this.enterpriseForm.get('month').value,
        revenue_type: this.enterpriseForm.get('revenue_type').value,
        country_id: this.enterpriseForm.get('country_id').value,
        foreign_bank: this.enterpriseForm.get('foreign_bank').value,
        value: this.enterpriseForm.get('value').value,
        banks: this.enterpriseForm.get('banks').value,
      });

      this.showNationalBanktotal = true

      this.enterpriseForm.get('revenue_type').setValue(null);
      this.enterpriseForm.get('banks').setValue(null);
      this.enterpriseForm.get('value').setValue(null);
    }
  }

  getSumRevenueNational() {
    let sum: number = 0;
    this.revenueNational.forEach((a=> sum += a.value));
    return sum;
  }

  getSumTotalRevenue() {
    let sumNational: number = 0;
    let sumForeign: number = 0;
    let total: number = 0;
    this.revenueNational.forEach((a=> sumNational += a.value));
    this.revenueForeign.forEach((a=> sumForeign += a.foreignervalue));
    total = sumNational + sumForeign;
    return total;
  }

  onCancel() {
    this.router.navigate([`admin/stats/list-enterprise-statistical-information`]);
  }

  onSubmit() {
    console.log(this.RegisterRoomOccupancys);
    this.RegisterRoomOccupancyss = Object.assign(
      this.RegisterRoomOccupancys,
      this.Registerguestforeign,
      this.enterpriseForm.value
    );
    this.statisticService.addStatsInformation({
      roomOccupancy:this.RegisterRoomOccupancys,
      guestOvernight: this.registerguestovernights,
      guestForeign:this.Registerguestforeign,
     }
      
     ).subscribe(
      (data) => {
           this.enterpriseForm.reset();
           this.RegisterRoomOccupancys = [];
           this.Registerguestforeign = [];
           this.registerguestovernights = []
           this.toastrService.success(
             'Informação referentes aos quartos, hospedes e dormidas registada com sucesso'
           );
         },
         (error) =>
           this.toastrService.error(
             'Informação referentes aos quartos, hospedes e dormidas não registado -- ERROR'
           )

           
       );

       this.RegisterRoomOccupancys.splice;
       this.registerguestovernights.splice;
       this.Registerguestforeign.splice;

    // this.toastrService.success('Informação Estatistica registada com sucesso');
    // this.router.navigate([`admin/stats/list-enterprise-statistical-information`]);
  }
}
