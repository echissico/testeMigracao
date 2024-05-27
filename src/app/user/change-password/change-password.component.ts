import { invalid } from '@angular/compiler/src/render3/view/util';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthService } from 'src/app/auth/auth.service';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { ValidationService } from 'src/app/shared/services/validation.service';
import { PasswordCheckStrength, PasswordDTO, Principal, UserModel } from '../user.model';
import { UserService } from '../user.service';


@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
})
export class ChangePasswordComponent implements OnInit {

  user: UserModel;
  userForm: FormGroup;
  provinces: Observable<TerritoryModel[]>;
  roles: Observable<CodeDescriptionModel[]>;
  accessLevels: Observable<string[]>;
  subscription: Subscription;
  userResponse: any
  principal: Principal;
  passwordChange: PasswordDTO;



  constructor(
    private authService: AuthService,
    private userService: UserService,
    private validationService: ValidationService,
    private toastsService: ToastrService
  ) {}


  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();
    this.userForm = new FormGroup({
      oldPassword: new FormControl(null, Validators.required),
      password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=[^A-Z]*[A-Z])(?=[^a-z]*[a-z])(?=\D*\d).{8,}$/)]),
      passwordConfirm: new FormControl(null, [Validators.required]),
    },
    {
      validators: this.matchValidator('password', 'passwordConfirm')
    }
  );
  }

  onSubmit() {
    console.log(this.user);
    this.userService.changePassword({
        newPassword: this.userForm.get('passwordConfirm').value,
        password: this.userForm.get('oldPassword').value,
        username: this.principal.username,
    }).subscribe({
      next: (data) => {
        this.userForm.reset();
        this.toastsService.success('Senha alterada com sucesso');
      },
      error: (error) => {
        this.toastsService.error(error)
      },
    });
  }



  onValidate(field: string) {
    return this.validationService.showValidationMessage(this.userForm, field);
  }

  getErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.userForm, field);
  }

  matchValidator(controlName: string, matchingControlName: string): ValidatorFn {
    return (abstractControl: AbstractControl) => {
        const control = abstractControl.get(controlName);
        const matchingControl = abstractControl.get(matchingControlName);

        if (matchingControl!.errors && !matchingControl!.errors?.['confirmedValidator']) {
            return null;
        }

        if (control!.value !== matchingControl!.value) {
          const error = { confirmedValidator: 'Senha diferente da nova senha' };
          matchingControl!.setErrors(error);
          return error;
        } else {
          matchingControl!.setErrors(null);
          return null;
        }
    }
  }


}
