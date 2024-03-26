import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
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
import { PasswordDTO, Principal, UserModel } from '../user.model';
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

  // ngOnInit(): void {
  //   this.userForm = new FormGroup({
  //     oldPassword: new FormControl(null, Validators.required),
  //     password: new FormControl(null, Validators.required),
  //     passwordConfirm: new FormControl(null, [Validators.required]),
  //   });
  // }

  ngOnInit(): void {
    // this.user.username = this.route.snapshot.params['username'];
    this.principal = this.authService.getPrincipal();

    this.userForm = new FormGroup({
      oldPassword: new FormControl(null, Validators.required),
      password: new FormControl(null, Validators.required),
      passwordConfirm: new FormControl(null, [Validators.required]),
    });

    // console.log(this.principal.username, "AAA");
  }

  onSubmit() {
    // console.log(this.userForm);
    // this.toastsService.success('Entrou');
    // this.passwordChange.username = this.principal.username;
    // this.passwordChange.password = this.userForm.get('passwordConfirm').value;
    console.log(this.user);
    this.userService.changePassword({
        oldPassword: null,
        password: this.userForm.get('passwordConfirm').value,
        username: this.principal.username,
    }).subscribe({
      next: (data) => {
        this.userForm.reset();
        this.toastsService.success('Senha alterada com sucesso');
      },
      error: (error) => {},
    });
  }
}
