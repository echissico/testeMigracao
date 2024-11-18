import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Stepper from 'bs-stepper';
import { AuthService } from 'src/app/security/auth.service';
import {
  AuthenticationResponse,
  SigninRequestPayload,
  SignupRequestPayload,
} from 'src/app/security/security.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { UserService } from '../user.service';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css'],
})
export class EditUserComponent implements OnInit {
  signinRequestPayload: SigninRequestPayload;
  userForm: FormGroup;
  principal: AuthenticationResponse;
  stepper: Stepper;
  userData: SignupRequestPayload;

  constructor(
    private authService: AuthService,
    private utils: UtilsService,
    private userService: UserService
  ) {
    this.signinRequestPayload = {} as SigninRequestPayload;
  }

  ngOnInit(): void {
    this.stepper = new Stepper(document.querySelector('#editUserStepper'), {
      linear: false,
      animation: true,
    });
    this.principal = this.authService.getPrincipal();

    this.userForm = new FormGroup({
      name: new FormControl(this.principal.name, Validators.required),
      username: new FormControl(
        {
          value: this.principal.username,
          disabled: true,
        },
        Validators.minLength(9)
      ),
      phone: new FormControl(this.principal.phone, Validators.minLength(9)),
      email: new FormControl(this.principal.email, [
        Validators.email,
        Validators.required,
      ]),
    });
  }

  next() {
    this.userData = {} as SignupRequestPayload;
    this.userData.name = this.userForm.get('name').value;
    this.userData.username = this.userForm.get('username').value;
    this.userData.phone = this.userForm.get('phone').value;
    this.userData.email = this.userForm.get('email').value;
    this.stepper.next();
  }

  previous() {
    this.stepper.previous();
  }

  updateUser() {
    this.userService.updateUser(this.userData).subscribe((data) => {
      this.utils.giveFeedack('Conta actualizada com sucesso');
    });
  }
}
