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
import { ProfileModel, UserModel } from '../user.model';
import { OrganicUnitModel } from 'src/app/organic-unit-service/organic-unit-servece.model';
import { ProfileService } from 'src/app/shared/services/profile.service';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.css']
})
export class AddUserComponent implements OnInit {
  userForm: FormGroup;
  provinces: Observable<TerritoryModel[]>;
  roles: Observable<CodeDescriptionModel[]>;
  accessLevels: Observable<string[]>;
  subscription: Subscription;

  public nuits = {} as any;
  profiles: ProfileModel[] = []
  showEmployee: boolean = false
  showNuit: any;
  showNuitSurnane: any;
  showConfirm: boolean = false

  constructor(
    private router: Router,
    private toastsService: ToastrService,
    private userService: UserService,
    private profileService: ProfileService,
    private territoryService: TerritoryService,
    private validationService: ValidationService
  ) {}

  ngOnInit(): void {
    // this.provinces = this.territoryService.getProvinces();
    // this.roles = this.userService.getRoles();
    // this.accessLevels = this.userService.getAccessLevels();

    this.profileService.getAll().subscribe(
      (response)=>{
        this.profiles = response
      },
      (error)=>{this.toastsService.error(error)}
    )

   this.onInitForm()

  }

  onInitForm(){
    this.userForm = new FormGroup({
      username: new FormControl(null, [Validators.required, this.validationService.invalidNuit, ]),
      surname: new FormControl(null, [Validators.required ]),
      name: new FormControl(null, [Validators.required]),
      organicCode: new FormControl(null, [Validators.required]),
      organicDescription: new FormControl(null, [Validators.required ]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      phone: new FormControl(null,Validators.required),
      profileId: new FormControl(null, [Validators.required]),
      // accessLevel: new FormControl(null, Validators.required),
      // provinceId: new FormControl({ value: null, disabled: true }),
    });
    this.userForm.controls['name'].disable();
    this.userForm.controls['surname'].disable();
    this.userForm.controls['organicCode'].disable();
    this.userForm.controls['organicDescription'].disable();
  }

  onValidate(field: string) {
    return this.validationService.showValidationMessage(this.userForm, field);
  }

  getErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.userForm, field);
  }

  onClear() {
    this.userForm.reset()
  }

  onBack() {
    this.userForm.controls['name'].disable();
    this.userForm.controls['phone'].enable();
    this.userForm.controls['email'].enable();
    this.userForm.controls['surname'].disable();
    this.userForm.controls['username'].enable();
    this.userForm.controls['profileId'].enable();
    this.userForm.controls['organicCode'].disable();
    this.userForm.controls['organicDescription'].disable();
    this.showConfirm = false
  }

  onSubmit() {
    let organic = {}  as OrganicUnitModel
    let profile = {}  as ProfileModel
    organic.code = this.userForm.get('organicCode').value,
    profile.id = this.userForm.get('profileId').value,

    this.userService
      .addUser({
        name: this.userForm.get('name').value+" "+this.userForm.get('surname').value,
        username: this.userForm.get('username').value,
        email: this.userForm.get('email').value,
        phone: this.userForm.get('phone').value,
        organicUnit: organic,
        profile: profile
      })
      .subscribe({
        next: (data) => {
          this.onBack()
          this.userForm.reset()
          this.toastsService.success('Conta criada com sucesso');
        },
        error: (error) => {this.toastsService.error(error)},
      });
  }

  // ngOnDestroy() {
  //   this.subscription.unsubscribe();
  // }

  onNuitChange(event) {

    const regex = new RegExp('^[0-9]{9}$');
    const nuit = event.target.value.trim();
    if (regex.test(nuit)) {
      this.userService.getEmployee(nuit).subscribe(
         (res) => {
          if(res){

            let lastName, firstName = "";

            if(this.validationService.checkSplittable(res?.fullName, " ")){
              const parts = res?.fullName.split(" ");
               lastName = parts.pop()
               firstName = parts.join(" ")
            }else{
              firstName = res?.fullName
            }

            this.userForm.get('name').setValue(firstName);
            this.userForm.get('surname').setValue(lastName);
            this.userForm.get('organicCode').setValue(res.organicCode);
            this.userForm.get('organicDescription').setValue(res.organicDescription);
            this.showEmployee = true
          }else{
            this.showEmployee = false
          }

        },
        (error) => {
          console.log(error)
          this.showEmployee = false
        }
      );
    }
  }


  onConfirm(){
    this.userForm.controls['name'].disable();
    this.userForm.controls['phone'].disable();
    this.userForm.controls['email'].disable();
    this.userForm.controls['surname'].disable();
    this.userForm.controls['username'].disable();
    this.userForm.controls['profileId'].disable();
    this.userForm.controls['organicCode'].disable();
    this.userForm.controls['organicDescription'].disable();
    this.showConfirm= true
  }


}
