import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NuitDetails } from 'src/app/admin/commom/commom.model';
import { NuitService } from 'src/app/admin/commom/nuit.service';
import { CitizenService } from 'src/app/citizen-pages/citizen-services-list/citizen.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { AdminSignupModel } from '../admin-sign-up/admin-signup.model';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-admin-edit-user',
  templateUrl: './admin-edit-user.component.html',
  styleUrls: ['./admin-edit-user.component.css']
})
export class AdminEditUserComponent implements OnInit {

  signupForm!: FormGroup;
  accessLevels: number[] = [1, 2, 3];
  signupRequestPayload = {} as AdminSignupModel;
  nuitDetails = {} as NuitDetails;
  delegationsList: any[] = [];
  profilesList: any[] = [];

  constructor(
    private authService: AuthService,
    private utils: UtilsService,
    private citizenService: CitizenService
  ) { }

  ngOnInit(): void {
    this.signupForm = new FormGroup({
      'username': new FormControl(null, [Validators.required, Validators.minLength(9), Validators.maxLength(9)]),
      'name': new FormControl(null, [Validators.required]),
      'phone': new FormControl(null, [Validators.required]),
      'email': new FormControl(null, [Validators.required, Validators.email]),
      'unitCode': new FormControl(null, [Validators.required]),
      'unitCodeDesc': new FormControl(null, [Validators.required]),
      'accessProfileCode': new FormControl(null, [Validators.required]),
      'accessLevelCode': new FormControl(null),
    });
  }

  ngAfterViewInit() {
    // resolve o erro do ExpressionChangedAfterItHasBeenCheckedError
    setTimeout(() => this.onGetLookUp());
  }

  onGetLookUp(){
    this.citizenService.getINATRODelegations().subscribe(
      (response) => {
        this.delegationsList = response;
      },
    );
    this.citizenService.getProfiles().subscribe(
      (response) => {
        this.profilesList = response;
      },
    );
  }

  public allowOnlyNumbers(event) {
    return (event.charCode >= 48 && event.charCode <= 57)
  }

  getNuitDetails() {
    const nuit = this.signupForm.get('username').value;
    if (nuit && nuit.length === 9) {
       this.authService.getUserByNuit(nuit).subscribe(
        (response)=>{
          this.signupRequestPayload = response
          this.signupRequestPayload.username = nuit
          this.signupForm.controls['name'].setValue(response.fullname)
          this.signupForm.controls['email'].setValue(response.email)
          this.signupForm.controls['unitCode'].setValue(response.unitCode)
          this.signupForm.controls['phone'].setValue(response.cellPhone)
          this.signupForm.controls['unitCode'].setValue(response.organicCode)
          this.signupForm.controls['accessProfileCode'].setValue(response.accessProfileCode)
          this.signupForm.controls['accessLevelCode'].setValue(response.accessLevel)
          this.signupForm.controls.username.disable();
        }
       )
    }
  }

  validateFields(): boolean {
    return (
      // this.signupForm.get('username').valid &&
      this.signupForm.get('name').valid &&
      this.signupForm.get('email').valid &&
      this.signupForm.get('phone').valid &&
      this.signupForm.get('unitCode').valid &&
      this.signupForm.get('accessLevelCode').valid &&
      this.signupForm.get('accessProfileCode').valid
    );
  }

  onSubmit(){
    this.signupRequestPayload.accessLevel = this.signupForm.get('accessLevelCode').value;
    this.signupRequestPayload.accessProfileCode = this.signupForm.get('accessProfileCode').value;
    this.signupRequestPayload.cellPhone = this.signupForm.get('phone').value;
    this.signupRequestPayload.email = this.signupForm.get('email').value;

    this.authService.userUpdate(this.signupRequestPayload).subscribe({
      next: (data) => {
        this.utils.giveFeedack(
          'Conta Actualizada com sucesso. A conta ficará activa após a validacão.'
        );
        this.signupForm.reset();
        this.signupForm.controls.username.enable();
        this.signupRequestPayload = {} as AdminSignupModel;
      },
      });
  }

  deactivateAccount(){
    this.signupRequestPayload.active =  !this.signupRequestPayload.active
    this.authService.userUpdate(this.signupRequestPayload).subscribe({
      next: (data) => {
        this.utils.giveFeedack('Operação realizada com sucesso.')
        this.signupForm.reset();
        this.signupForm.controls.username.enable();
        this.signupRequestPayload = {} as AdminSignupModel;
      },
      });
  }
}
