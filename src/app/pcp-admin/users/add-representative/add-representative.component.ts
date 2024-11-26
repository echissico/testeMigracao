import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Stepper from 'bs-stepper';
import { AuthService } from 'src/app/security/auth.service';
import { DgiPersonModel } from 'src/app/security/dgi.model';
import { DgiService } from 'src/app/security/dgi.service';
import {
  AuthenticationResponse,
  SigninRequestPayload,
  SignupRequestPayload,
} from 'src/app/security/security.model';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { ProvinceModel } from 'src/app/tenders/tender.model';
import { UserRoles } from '../user.model';

@Component({
  selector: 'app-add-representative',
  templateUrl: './add-representative.component.html',
  styleUrls: ['./add-representative.component.css'],
})
export class AddRepresentativeComponent implements OnInit {
  principal: AuthenticationResponse;
  repDgiPerson = {} as DgiPersonModel;
  signupRequestPayload = {} as SignupRequestPayload;
  signupForm: FormGroup;
  roles = [
    { code: 'ADMIN', name: 'Administrador' },
    { code: 'USER', name: 'Utilizador Interno' },
    { code: 'ECONOMIC_AGENT', name: 'Agente Economico' },
  ];
  isAdmin = false;
  selected = null;
  provinces: ProvinceModel[] = [];
  stepper: Stepper;
  selectedProvince = {} as ProvinceModel;

  constructor(
    private authService: AuthService,
    private dgiService: DgiService,
    private utils: UtilsService,
    private territoryService: TerritoryService
  ) {
    this.principal = this.authService.getPrincipal();
    this.signupRequestPayload = {} as SignupRequestPayload;
  }

  ngOnInit(): void {
    this.stepper = new Stepper(document.querySelector('#addUserStepper'), {
      linear: false,
      animation: true,
    });
    this.signupForm = new FormGroup({
      name: new FormControl(null, Validators.required),
      nuit: new FormControl(null, Validators.minLength(9)),
      dgiPhone: new FormControl(null),
      dgiEmail: new FormControl(null),
      username: new FormControl(null, Validators.required),
      phone: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.email, Validators.required]),
    });
  }

  findRepDgiPerson(e) {
    if (e.length == 9) {
      this.dgiService.findDgiPerson(e).subscribe({
        next: (data) => {
          this.repDgiPerson = data;
          this.signupForm.get('name').setValue(this.repDgiPerson.name);
          this.signupForm.get('dgiEmail').setValue(this.repDgiPerson.email);
          this.signupForm.get('dgiPhone').setValue(this.repDgiPerson.phone);
        },
        error: (error) => {
          this.repDgiPerson = {} as DgiPersonModel;
          this.signupForm.get('name').reset();
          this.signupForm.get('dgiEmail').reset();
          this.signupForm.get('dgiPhone').reset();
        },
      });
    }
  }

  next() {
    this.signupRequestPayload.username = this.principal.username;
    this.signupRequestPayload.repNuit = this.signupForm.get('nuit').value;
    this.signupRequestPayload.repName = this.repDgiPerson.name;
    this.signupRequestPayload.repUsername =
      this.signupForm.get('username').value;
    this.signupRequestPayload.repPhone = this.signupForm.get('phone').value;
    this.signupRequestPayload.repEmail = this.signupForm.get('email').value;
    this.signupRequestPayload.repProvince = this.repDgiPerson.province;
    this.stepper.next();
  }

  previous() {
    this.stepper.previous();
  }

  setProvince(e) {
    if (e) {
      this.selectedProvince = e;
    }
  }

  signup() {
    // if(this.isAdmin){

    // } else {
    //   this.signupRequestPayload.role = 'EXTERNAL_USER';
    // }

    this.authService.addRepresentative(this.signupRequestPayload).subscribe({
      next: (data) => {
        this.utils.giveFeedack('Representante registado com sucesso');
        this.signupForm.reset();
        this.signupRequestPayload = {} as SignupRequestPayload;
        this.selectedProvince = {} as ProvinceModel;
        this.stepper.previous();
      },
      error: (error) => {
        //console.log(error.error['prettyMessage']);
        //this.utils.showError(error.error['prettyMessage']);
      },
    });
  }

  validateFiels(): boolean {
    let basic =
      this.signupForm.get('username').valid &&
      this.signupForm.get('email').valid;
    if (this.isAdmin) {
      return basic && this.signupForm.get('role').valid;
    }
    return basic;
  }
}
