import { Component, OnInit } from '@angular/core';
import { AdminSignupModel } from './admin-signup.model';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NuitDetails } from 'src/app/admin/commom/commom.model';
import { NuitService } from 'src/app/admin/commom/nuit.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { AuthService } from '../auth.service';
import { CitizenService } from 'src/app/citizen-pages/citizen-services-list/citizen.service';

@Component({
  selector: 'app-admin-sign-up',
  templateUrl: './admin-sign-up.component.html',
  styleUrls: ['./admin-sign-up.component.css']
})
export class AdminSignUpComponent implements OnInit {

  signupForm!: FormGroup;
  accessLevels: number[] = [1, 2, 3];
  signupRequestPayload = {} as AdminSignupModel;
  nuitDetails = {} as NuitDetails;
  delegationsList: any[] = [];
  profilesList: any[] = [];

  constructor(
    private authService: AuthService,
    private utils: UtilsService,
    private nuitService: NuitService,
    private citizenService: CitizenService
  ) { }

  ngOnInit(): void {
    this.initForm();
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

  private initForm() {
    this.signupForm = new FormGroup({
      'username': new FormControl(null, [Validators.required, Validators.minLength(9), Validators.maxLength(9)]),
      'name': new FormControl(null, [Validators.required]),
      'phone': new FormControl(null, [Validators.required]),
      'email': new FormControl(null, [Validators.required, Validators.email]),
      'unitCode': new FormControl(null, [Validators.required]),
      'accessProfileCode': new FormControl(null, [Validators.required]), // Certifique-se de que 'entityType' está presente,
      'accessLevelCode': new FormControl(null), // Certifique-se de que 'entityType' está presente
      // entityType: new FormControl(null, Validators.required),
    });
  }

  signup() {

    this.signupRequestPayload.username = this.signupForm.get('username').value;
    this.signupRequestPayload.phone = this.signupForm.get('phone').value;
    this.signupRequestPayload.email = this.signupForm.get('email').value;
    this.signupRequestPayload.unitCode =  this.signupForm.get('unitCode').value;
    this.signupRequestPayload.accessLevelCode =  this.signupForm.get('accessLevelCode').value;
    this.signupRequestPayload.accessProfileCode = this.signupForm.get('accessProfileCode').value;
    console.log(this.signupRequestPayload)

    this.authService.adminSignup(this.signupRequestPayload).subscribe({
      next: (data) => {
        this.utils.giveFeedack(
          'Conta criada com sucesso. A conta ficará activa após a validacão.'
        );
        this.signupForm.reset();
        this.signupRequestPayload = {} as AdminSignupModel;
      },
      });
  }


  public allowOnlyNumbers(event) {
    return (event.charCode >= 48 && event.charCode <= 57)
  }

  getNuitDetails() {
    const nuit = this.signupForm.get('username').value;

    if (nuit && nuit.length === 9) {
        this.nuitService.getCitizenNuitDetails(nuit).subscribe(
            (response) => {
                this.nuitDetails = response;
                this.signupForm.controls.name.setValue(this.nuitDetails?.taxpayer?.firstName);
                // Definir o tipo de entidade
                if (Number(nuit.substring(0, 1)) >= 4) {
                    // this.signupForm.controls.entityType.setValue('COLECTIVO');
                    this.signupForm.controls.name.setValue(this.nuitDetails?.taxpayer?.taxpayerNames);
                } else {
                    // this.signupForm.controls.entityType.setValue('SINGULAR');
                }
                // Desabilitar o campo NUIT após 9 dígitos
                this.signupForm.controls.username.disable();
            },
            (error) => {
                console.error('Erro ao obter detalhes do NUIT:', error);
                this.utils.showError('Erro ao obter detalhes do NUIT');
            }
        );
    } else if (nuit) {
        // this.utils.showError('O NUIT deve ter exatamente 9 dígitos');
        return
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

}
