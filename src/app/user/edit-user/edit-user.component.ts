import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { ValidationService } from 'src/app/shared/services/validation.service';
import { UserModel } from '../user.model';
import { UserService } from '../user.service';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
})
export class EditUserComponent implements OnInit {
  user: UserModel;
  userForm: FormGroup;
  provinces: Observable<TerritoryModel[]>;
  roles: Observable<CodeDescriptionModel[]>;
  accessLevels: Observable<string[]>;
  subscription: Subscription;

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router,
    private toastsService: ToastrService,
    private territoryService: TerritoryService,
    private validationService: ValidationService
  ) {
    this.user = {} as UserModel;
    this.userForm = new FormGroup({
      username: new FormControl({ value: null, disabled: true }, [
        Validators.required,
        this.validationService.invalidNuit,
      ]),
      name: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.required, Validators.email]),
      phone: new FormControl(null),
      roleCode: new FormControl(null, Validators.required),
      accessLevel: new FormControl(null, Validators.required),
      provinceId: new FormControl(null),
    });
  }

  async ngOnInit() {
    this.provinces = this.territoryService.getProvinces();
    this.roles = this.userService.getRoles();
    this.accessLevels = this.userService.getAccessLevels();

    this.user.username = this.route.snapshot.params['username'];

    if (this.user.username) {
      this.user = await this.userService
        .getUserByUsername(this.user.username)
        .toPromise();
    }

    this.userForm.patchValue(this.user);
    if (this.user.accessLevel === 'CENTRAL') {
      this.userForm.get('provinceId').disable();
    }

    this.subscription = this.userForm
      .get('accessLevel')
      .valueChanges.pipe(
        tap((accessLevel: string) => {
          if (accessLevel === 'PROVINCIAL') {
            this.userForm.get('provinceId').enable();
            this.userForm.get('provinceId').setValidators(Validators.required);
          } else {
            this.userForm.get('provinceId').clearValidators();
            this.userForm.get('provinceId').disable();
          }
          this.userForm.get('provinceId').updateValueAndValidity();
        })
      )
      .subscribe();
  }

  onValidate(field: string) {
    return this.validationService.showValidationMessage(this.userForm, field);
  }

  getErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.userForm, field);
  }

  onCancel() {
    this.router.navigate([`admin/users/list-users`]);
  }

  onSubmit() {
    console.log(this.userForm);
    this.userService
      .updateUser({
        name: this.userForm.get('name').value,
        username: this.userForm.get('username').value,
        email: this.userForm.get('email').value,
        phone: this.userForm.get('phone').value,
        roleCode: this.userForm.get('roleCode').value,
        accessLevel: this.userForm.get('accessLevel').value,
        provinceId: this.userForm.get('provinceId').value,
      })
      .subscribe({
        next: (data) => {
          this.userForm.reset();
          this.toastsService.success('Conta actualizada com sucesso');
          this.router.navigate(['admin/users/list-users']);
        },
        error: (error) => {},
      });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
