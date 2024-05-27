import { AuthService } from 'src/app/auth/auth.service';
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
import { ProfileModel, UserModel } from '../user.model';
import { UserService } from '../user.service';
import { ProfileService } from 'src/app/shared/services/profile.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
})
export class EditUserComponent implements OnInit {
  user = {} as UserModel;
  userForm: FormGroup;
  provinces: Observable<TerritoryModel[]>;
  roles: Observable<CodeDescriptionModel[]>;
  accessLevels: Observable<string[]>;
  profiles: ProfileModel[] = []

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private toastsService: ToastrService,
    private territoryService: TerritoryService,
    private validationService: ValidationService,
    private profileService: ProfileService,
    private userService: UserService,
    private authService: AuthService,
  ) {

  }

  async ngOnInit() {
    this.onInitForm()

    this.accessLevels = this.userService.getAccessLevels();

    this.profileService.getAll().subscribe(
      (response)=>{
        this.profiles = response
        if(this.authService.getPrincipal().profile.code!="AS"){
          this.profiles =  this.profiles.filter(c=>c.code!="AS")
        }
      },
      (error)=>{this.toastsService.error(error)}
    )


    this.user.username = this.route.snapshot.params['username'];

    if (this.user?.username) {
      this.userService
        .getUserByUsername(this.user.username).subscribe(
          (response)=>{
            this.user = response
            console.log(response);

            this.onInitForm()
          },
          (error)=>{
            this.toastsService.error(error)
          }
        )
    }




  }

  onInitForm(){
    this.userForm = new FormGroup({
      email: new FormControl(this.user?.email, [Validators.required, Validators.email]),
      phone: new FormControl(this.user?.phone,Validators.required),
      profileId: new FormControl(this.user?.profile?.id, [Validators.required]),
      // accessLevel: new FormControl(null, Validators.required),
      // provinceId: new FormControl({ value: null, disabled: true }),
    });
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
    this.user.email = this.userForm.get('email').value,
    this.user.phone = this.userForm.get('phone').value,
    this.user.profile.id = this.userForm.get('profileId').value,
    console.log(this.user);
    this.userService
      .updateUser(this.user)
      .subscribe({
        next: (data) => {
          console.log("--->",data);

          this.toastsService.success('Conta actualizada com sucesso');
          this.router.navigate(['admin/users/list-users']);
        },
        error: (error) => {},
      });
  }


  onBack() {
    this.location.back();
  }

}
