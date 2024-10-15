import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Stepper from 'bs-stepper';
import { AuthService } from 'src/app/security/auth.service';
import {
  SigninRequestPayload,
  SignupRequestPayload,
} from 'src/app/security/security.model';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { ProvinceModel } from 'src/app/tenders/tender.model';
import { UserRoles } from '../user.model';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
})
export class AddUserComponent implements OnInit {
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
    private utils: UtilsService,
    private territoryService: TerritoryService
  ) {
    this.signupRequestPayload = {} as SignupRequestPayload;
    this.isAdmin = authService.isAdmin();
    if (!this.isAdmin) {
      this.selected = 'ECONOMIC_AGENT';
    }
  }

  ngOnInit(): void {
    this.stepper = new Stepper(document.querySelector('#addUserStepper'), {
      linear: false,
      animation: true,
    });
    this.territoryService.findAllProvinces().subscribe((response) => {
      this.provinces = response;
    });
    this.signupForm = new FormGroup({
      provinceId: new FormControl(null, Validators.required),
      name: new FormControl(null, Validators.required),
      username: new FormControl(null, Validators.minLength(9)),
      phone: new FormControl(null, Validators.minLength(9)),
      email: new FormControl(null, [Validators.email, Validators.required]),
      role: new FormControl(
        { value: this.selected, disabled: !this.isAdmin },
        Validators.required
      ),
    });
  }

  next() {
    this.signupRequestPayload.name = this.signupForm.get('name').value;
    this.signupRequestPayload.username = this.signupForm.get('username').value;
    this.signupRequestPayload.phone = this.signupForm.get('phone').value;
    this.signupRequestPayload.provinceId =
      this.signupForm.get('provinceId').value;
    this.signupRequestPayload.email = this.signupForm.get('email').value;
    this.signupRequestPayload.role = this.signupForm.get('role').value;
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

    this.authService.signup(this.signupRequestPayload).subscribe({
      next: (data) => {
        this.utils.giveFeedack('Utilizador registado com sucesso');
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
