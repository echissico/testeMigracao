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
import { ValidationService } from 'src/app/shared/services/validation.service';
import { UserModel } from '../user.model';
import { UserService } from '../user.service';

@Component({
  selector: 'app-inactivate-user',
  templateUrl: './inactivate-user.component.html',
})
export class InactivateUserComponent implements OnInit {
  user: UserModel;
  userForm: FormGroup;

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router,
    private validationService: ValidationService,
    private toastsService: ToastrService
  ) {
    this.user = {} as UserModel;
    this.userForm = new FormGroup({
      inactivationReason: new FormControl(null, Validators.required),
    });
  }

  async ngOnInit() {
    this.user.username = this.route.snapshot.params['username'];

    if (this.user.username) {
      this.user = await this.userService
        .getUserByUsername(this.user.username)
        .toPromise();
    }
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
    this.user.inactivationReason =
      this.userForm.get('inactivationReason').value;
    this.userService.inactivateUser(this.user).subscribe({
      next: (data) => {
        this.userForm.reset();
        this.toastsService.success('Conta inactivada com sucesso');
        this.onCancel();
      },
      error: (error) => {},
    });
  }
}
