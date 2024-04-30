import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { ValidationService } from 'src/app/shared/services/validation.service';
import { NuitService } from 'src/app/statistical-information/services/nuit.service';
import { UserService } from '../user.service';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
})
export class AddUserComponent implements OnInit {
  userForm: FormGroup;
  provinces: Observable<TerritoryModel[]>;
  roles: Observable<CodeDescriptionModel[]>;
  accessLevels: Observable<string[]>;
  subscription: Subscription;

  public nuits = {} as any;
  showNuit: any;
  showNuitSurnane: any;

  constructor(
    private userService: UserService,
    private router: Router,
    private toastsService: ToastrService,
    private territoryService: TerritoryService,
    private nuitService: NuitService,
    private validationService: ValidationService
  ) {}

  ngOnInit(): void {
    this.provinces = this.territoryService.getProvinces();
    this.roles = this.userService.getRoles();
    this.accessLevels = this.userService.getAccessLevels();

    this.userForm = new FormGroup({
      username: new FormControl(null, [Validators.required, this.validationService.invalidNuit, ]),
      surname: new FormControl(null, [Validators.required ]),
      name: new FormControl(this.nuits.entityName, Validators.required),
      email: new FormControl(null, [Validators.required, Validators.email]),
      phone: new FormControl(null),
      userType: new FormControl('null', Validators.required),
      roleCode: new FormControl(null, Validators.required),
      accessLevel: new FormControl(null, Validators.required),
      provinceId: new FormControl({ value: null, disabled: true }),
    });

    this.subscription = this.userForm.get('accessLevel').valueChanges.pipe(tap((accessLevel: string) => {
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
    this.userService
      .addUser({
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
          this.toastsService.success('Conta criada com sucesso');
          //this.router.navigate(['/']);
        },
        error: (error) => {},
      });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  onNuitChange(event) {

    const regex = new RegExp('^[0-9]{9}$');
    const nuit = event.target.value.trim();
    if (regex.test(nuit)) {
      this.nuitService.getNuit(nuit).subscribe(
         (res) => {
         this.nuits = res;
        //   this.userForm.get('name').setValue(this.nuits.entityName);

        if(this.nuits.normalizedName == null){
          // this.showNuit = this.nuits.names;
          this.showNuit = this.nuits.names
          this.showNuitSurnane = this.nuits.surname;
          this.userForm.get('name').setValue(this.showNuit);
          this.userForm.get('surname').setValue(this.showNuitSurnane);
        }

        if(this.nuits.names == null){
          this.showNuit = this.nuits.normalizedName;
          this.showNuitSurnane = this.nuits.surname;
          this.userForm.get('name').setValue(this.showNuit);
          this.userForm.get('surname').setValue(this.showNuitSurnane);
        }

          console.log(res)
        },
        (error) => console.log(error)
      );
    }
  }


  teste(){
    console.log( this.userForm.value.userType);

  }

}
