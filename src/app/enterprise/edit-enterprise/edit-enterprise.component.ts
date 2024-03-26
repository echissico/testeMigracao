import { AfterViewInit, Component, OnInit, SimpleChanges } from '@angular/core';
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
} from '../enterprise.model';
import { EnterpriseService } from '../enterprise.service';
import { AuthService } from 'src/app/auth/auth.service';
import { Principal } from 'src/app/user/user.model';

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
  selector: 'app-edit-enterprise',
  templateUrl: './edit-enterprise.component.html',
})
export class EditEnterpriseComponent implements OnInit {
  enterpriseForm: FormGroup;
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
  rooms: EnterpriseRoomModel[] = [];
  documents: EnterpriseDocumentModel[] = [];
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


  public nuitsmaneger = {} as any;
  public nuitsrepresentative = {} as any;

  constructor(
    private route: ActivatedRoute,
    private enterpriseService: EnterpriseService,
    private territoryService: TerritoryService,
    private lookupService: LookupService,
    private toastrService: ToastrService,
    private nuitService: NuitService,
    private router: Router,
    private validationService: ValidationService,
    private authService: AuthService
  ) {

    this.principal = this.authService.getPrincipal();

    if (this.principal.roleCode === 201) {
      this.enterpriseForm = new FormGroup({
        id: new FormControl(null),
        nuit: new FormControl(null),
        commercialName: new FormControl(null),
        licenseNumber: new FormControl(null),
        nameEstablishment: new FormControl(null),
        nuel: new FormControl(null),
        cae: new FormControl(null, Validators.pattern('[a-zA-Z0-9]*')),
        licenseHolder: new FormControl(null),
        issueDate: new FormControl (null),
        expirationDate: new FormControl(null, this.validationService.relatedDate),
        shareCapital: new FormControl(null, Validators.min(0)),
        investedValue: new FormControl(null, Validators.min(0)),
        explorationActivity: new FormControl(null),
        explorerGroup: new FormControl(null),
        operationalSituation: new FormControl(null),
        operationalSituationStatus: new FormControl(null),
        typeId: new FormControl(null),
        categoryId: new FormControl(null),
        classificationId: new FormControl(null),
  
        // location
        provinceId: new FormControl(null),
        districtId: new FormControl(null),
        administrativePostId: new FormControl(null),
        latitude: new FormControl(null),
        longitude: new FormControl(null),
        address: new FormControl(null),
        mailbox: new FormControl(null),
        cep: new FormControl(null),
        phone: new FormControl(null),
        email: new FormControl(null),
        website: new FormControl(null),
        operatorPhone: new FormControl(null),
        operatorEmail: new FormControl(null),
        operatorWebsite: new FormControl(null),
  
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
    } else {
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
        nameEstablishment: new FormControl(null),
        nuel: new FormControl(null),
        cae: new FormControl(null, Validators.pattern('[a-zA-Z0-9]*')),
        licenseHolder: new FormControl(null),
        issueDate: new FormControl (null),
        expirationDate: new FormControl(null, this.validationService.relatedDate),
        shareCapital: new FormControl(null, Validators.min(0)),
        investedValue: new FormControl(null, Validators.min(0)),
        explorationActivity: new FormControl(null),
        explorerGroup: new FormControl(null),
        operationalSituation: new FormControl(null),
        operationalSituationStatus: new FormControl(null),
        typeId: new FormControl(null),
        categoryId: new FormControl(null),
        classificationId: new FormControl(null),
  
        // location
        provinceId: new FormControl(null),
        districtId: new FormControl(null),
        administrativePostId: new FormControl(null),
        latitude: new FormControl(null),
        longitude: new FormControl(null),
        address: new FormControl(null),
        mailbox: new FormControl(null),
        cep: new FormControl(null),
        phone: new FormControl(null),
        email: new FormControl(null),
        website: new FormControl(null),
        operatorPhone: new FormControl(null),
        operatorEmail: new FormControl(null),
        operatorWebsite: new FormControl(null),
  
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

    this.enterprise = {} as EnterpriseModel;
    this.manager = {} as EnterpriseRepresentativeModel;
    this.nuitsrepresentative.entityName;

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
  ngOnChanges(changes: SimpleChanges) {
    const input = $(this);

    if (input[0].files && input[0].files[0]) {
      const reader: any = new FileReader();

      reader.onload = function (e: FileReaderEvent) {
        $('#wizardPicturePreview').attr('src', e.target.result).fadeIn('slow');
      };
      reader.readAsDataURL(input[0].files[0]);
    }
  }

  handleTypeChange(e) {
    if (e.target.value) {
      this.categories = this.lookupService.getEnterpriseCategories(
        e.target.value
      );
      this.classifications = this.lookupService.getEnterpriseClassifications(
        e.target.value
      );
      this.careers = this.lookupService.getCareers(e.target.value);
    }
  }

  handleSituationChange(e) {
    if (e.target.value) {
      this.statuses = this.lookupService.getEnterpriseStatus(e.target.value);
    } else {
      this.statuses = [];
    }
  }

  handleCareerChange(e) {
    if (e.target.value) {
      this.careers = this.lookupService.getCareers(e.target.value);
      this.careers = this.lookupService.getCareersClassification(e.target.value);
    }
  }

  handleProvinceChange(e) {
    if (e.target.value) {
      this.districts = this.territoryService.getDistricts(e.target.value);
    }
  }

  handleDistrictChange(e) {
    if (e.target.value) {
      this.administrativePosts = this.territoryService.getAdministrativePosts(
        e.target.value
      );
    }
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

  setCountryName(e) {
    this.countryName = e.target.selectedOptions[0].text;
  }

  setWorkerCountryName(e) {
    this.workerCountryName = e.target.selectedOptions[0].text;
  }

  setCareerDescription(e) {
    this.careerDescription = e.target.selectedOptions[0].text;
    this.careersClassifications = this.lookupService.getCareersClassification(e.target.value);
  }

  setCareerClassificationsDescription(e) {
    this.careerClassificationsDescription = e.target.selectedOptions[0].text;
  }

  setRoomTypeDescription(e) {
    this.roomTypeDescription = e.target.selectedOptions[0].text;
  }

  setBankName(e) {
    this.bankName = e.target.selectedOptions[0].text;
  }

  onRemoveRep(index: any) {
    this.representatives.splice(index, 1);
  }

  onRemoveWorker(index: any) {
    this.workers.splice(index, 1);
  }

  onRemoveRoom(index: any) {
    this.rooms.splice(index, 1);
  }

  onRemoveBank(index: any) {
    this.banks.splice(index, 1);
  }

  onRemoveDoc(index: any) {
    this.documents.splice(index, 1);
  }

  getSumWorkers() {
    let sum: number = 0;
    this.workers.forEach((a=> sum += a.numberOfWorkers + a.numberOfWorkersSeasonal));
    return sum;
  }

  // getSumWorkersSeasonal() {
  //   let sum: number = 0;
  //   this.workers.forEach((a=> sum += a.numberOfWorkersSeasonal));
  //   return sum;
  // }

  onAddWorker() {
    this.workers.push({
      countryId: this.enterpriseForm.get('workersInfo.workerCountryId').value,
      careerId: this.enterpriseForm.get('workersInfo.workerCareerId').value,
      careerClassificationId: this.enterpriseForm.get('workersInfo.careerClassificationId').value,
      gender: this.enterpriseForm.get('workersInfo.workerGender').value,
      numberOfWorkers: this.enterpriseForm.get('workersInfo.numberOfWorkers').value,
      numberOfWorkersSeasonal: this.enterpriseForm.get('workersInfo.numberOfWorkersSeasonal').value,
      countryName: this.workerCountryName,
      careerDescription: this.careerDescription,
      careerClassificationDescription: this.careerClassificationsDescription,
    });

    this.enterpriseForm.get('workersInfo').reset();
    this.workerCountryName = '';
    this.careerDescription = '';
    this.careerClassificationsDescription = '';
  }

  getSumRoom() {
    let sum: number = 0;
    this.rooms.forEach((a=> sum += a.numberOfRooms));
    if(sum < 10 && this.enterpriseForm.get('categoryId').value == 255 || this.enterpriseForm.get('categoryId').value == 256){
      this.minRoomHotel = true;
    }else{
      this.minRoomHotel = false;
    }
    return sum;
  }

  onAddRoom() {
    this.rooms.push({
      roomTypeId: this.enterpriseForm.get('roomsInfo.roomTypeId').value,
      numberOfRooms: this.enterpriseForm.get('roomsInfo.numberOfRooms').value,
      roomTypeDescription: this.roomTypeDescription,
    });
    //this.totalRoom = this.enterpriseForm.get('roomsInfo.numberOfRooms').value.reduce(function(x, y) { return x + y; }, 0);

    this.enterpriseForm.get('roomsInfo').reset();
    this.roomTypeDescription = '';
  }

  onAddReps() {
    const isInTheList = this.representatives.find((e) => {
      if (e.nuit === this.enterpriseForm.get('repInfo.repNuit').value) {
        return true;
      }
      return false;
    });

    if (isInTheList) {
      this.toastrService.warning('Representante com NUIT já foi adicionado');
    } else {
      this.representatives.push({
        nuit: this.enterpriseForm.get('repInfo.repNuit').value,
        name: this.showNuitRepresentative,
        phone: this.enterpriseForm.get('repInfo.repPhone').value,
        email: this.enterpriseForm.get('repInfo.repEmail').value,
        countryId: this.enterpriseForm.get('repInfo.repCountryId').value,
        representativeType: 'REPRESENTATIVE',
        countryName: this.countryName,
        userId:
          this.enterpriseForm.get('repInfo.isUser').value == null ? null : 0,
      });

      this.enterpriseForm.get('repInfo').reset();
    }
  }

  handleBankCountryChange(e) {
    this.isForeign = e.target.selectedOptions[0].text !== 'Moçambique';
    this.bankCountryName = e.target.selectedOptions[0].text;
  }

  onAddBank() {
    const isInTheList = this.banks.find((e) => {
      if (
        e.bankName ===
       // this.enterpriseForm.get('bankingInfo.accountNumber').value
        this.bankCountryName
      ) {
        return true;
      }
      return false;
    });

    if (isInTheList) {
      this.toastrService.warning('Banco já foi adicionado adicionado');
    } else {
      this.banks.push({
        countryId: this.enterpriseForm.get('bankingInfo.bankCountryId').value,
        bankId: this.enterpriseForm.get('bankingInfo.bankId').value,
        foreignBank: this.enterpriseForm.get('bankingInfo.foreignBank').value,
        // accountNumber: this.enterpriseForm.get('bankingInfo.accountNumber')
        //   .value,
        bankName: this.bankName,
        countryName: this.bankCountryName,
      });

      this.enterpriseForm.get('bankingInfo').reset();
      this.bankCountryName = '';
      this.bankName = '';
    }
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

  onAddDocument() {
    const isInTheList = this.documents.find((e) => {
      if (e.type === this.enterpriseForm.get('docInfo.documentType').value) {
        return true;
      }
      return false;
    });

    if (isInTheList) {
      this.toastrService.warning('Documento já foi adicionado');
    } else {
      if (this.file.size > 2000000) {
        this.toastrService.error("O tamanho do ficheiro é superior a 2Mb");
        
      }else{
        this.documents.push({
          type: this.enterpriseForm.get('docInfo.documentType').value,
          fileName: this.file.name,
          content: this.base64Output,
        });

        this.enterpriseForm.get('docInfo').reset();
        this.base64Output = '';
      }
    }
  }

  onCancel() {
    this.router.navigate([`admin/enterprises/list-enterprises`]);
  }

  goToSubmit() {
    this.router.navigate([`admin/enterprises/view-enterprise/${this.uuid}`]);
  }

  onNuitRepresentativeChange(event) {

    const regex = new RegExp('^[0-9]{9}$');
    const nuit = event.target.value.trim();
    if (regex.test(nuit)) {
      this.nuitService.getNuit(nuit).subscribe(
        (res) => {
          this.nuitsrepresentative = res;
          
          if(this.nuitsrepresentative.normalizedName == null){
            // this.showNuit = this.nuits.names;
            this.showNuitRepresentative = this.nuitsrepresentative.names + " " + this.nuitsrepresentative.surname;
            this.enterpriseForm.get('repName').setValue(this.showNuitRepresentative);
          }

          if(this.nuitsrepresentative.names == null){
            this.showNuitRepresentative = this.nuitsrepresentative.normalizedName;
            this.enterpriseForm.get('repName').setValue(this.showNuitRepresentative);
          }

         // this.enterpriseForm.get('repName').setValue(this.nuitsrepresentative.entityName);
          console.log(res)
        },
        (error) => console.log(error)
      );
    } 
  }

  onNuitChange(event) {

    const regex = new RegExp('^[0-9]{9}$');
    const nuit = event.target.value.trim();
    if (regex.test(nuit)) {
      this.nuitService.getNuit(nuit).subscribe(
        (res) => {
          this.nuitsmaneger = res;
          
          if(this.nuitsmaneger.normalizedName == null){
            // this.showNuit = this.nuits.names;
            this.showNuit = this.nuitsmaneger.names + " " + this.nuitsmaneger.surname;
            this.enterpriseForm.get('managerName').setValue(this.showNuit);
          }

          if(this.nuitsmaneger.names == null){
            this.showNuit = this.nuitsmaneger.normalizedName;
            this.enterpriseForm.get('managerName').setValue(this.showNuit);
          }

          
          console.log(res)
        },
        (error) => console.log(error)
      );
    }
  }


  // onNuitChange(event) {
  //   const regex = new RegExp('^[0-9]{9}$');
  //   const nuit = event.target.value.trim();
  // if (regex.test(nuit)) {
  //     this.nuitService.getNuit(nuit).subscribe(
  //       (res) => {
  //         this.nuitsmaneger = res;
          
  //         if(this.nuitsmaneger.normalizedName == null){
  //           // this.showNuit = this.nuits.names;
  //           this.showNuitmaneger = this.nuitsmaneger.names + " " + this.nuitsmaneger.surname;
  //           this.enterpriseForm.get('managerName').setValue(this.showNuitmaneger);
  //         }

  //         if(this.nuitsmaneger.names == null){
  //           this.showNuitmaneger = this.nuitsmaneger.normalizedName;
  //           this.enterpriseForm.get('managerName').setValue(this.showNuitmaneger);
  //         }

          
  //         console.log(res)
  //       },
  //       (error) => console.log(error)
  //     );
  //   }

  // }

  onSubmit() {
    this.enterprise = Object.assign(this.enterprise, this.enterpriseForm.value);
    if (this.enterprise.operationalSituation === '') {
      this.enterprise.operationalSituation = null;
      this.enterprise.operationalSituationStatus = null;
    }
    this.enterprise.rooms = this.rooms;
    this.enterprise.workers = this.workers;
    if (!this.manager?.id) {
      this.representatives.push({
        nuit: this.enterpriseForm.get('managerNuit').value,
        name: this.enterpriseForm.get('managerName').value,
        phone: this.enterpriseForm.get('managerPhone').value,
        email: this.enterpriseForm.get('managerEmail').value,
        countryId: this.enterpriseForm.get('managerCountryId').value,
        representativeType: 'MANAGER',
      });
    }
    this.enterprise.representatives = this.representatives;
    this.enterprise.banks = this.banks;
    this.enterpriseService.updateEnterprise(this.enterprise).subscribe({
      next: (data) => {
        // this.userForm.reset();
        this.toastrService.success('Empreendimento actualizado com sucesso');
        this.router.navigate([
          `admin/enterprises/view-enterprise/${this.uuid}`,
        ]);
      },
      error: (error) => {},
    });
  }
}
