import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { AuthService } from '../auth.service';
import { SigninRequestPayload } from '../security.model';

@Component({
  selector: 'app-login-citizen',
  templateUrl: './login-citizen.component.html',
  styleUrls: ['./login-citizen.component.css']
})
export class LoginCitizenComponent implements OnInit {

  signinForm: FormGroup;
  signinRequestPayload: SigninRequestPayload;

  constructor(
    private authService: AuthService,
    private utils: UtilsService,
    private router: Router
  ) {
    this.signinRequestPayload = {} as SigninRequestPayload;
  }

  ngOnInit(): void {
    this.signinForm = new FormGroup({
      driverLicenseNumber: new FormControl('', Validators.minLength(8)),
      birthdate: new FormControl('', Validators.minLength(6)),
    });
  }

  signin() {

    this.signinRequestPayload.username = this.signinForm.get('driverLicenseNumber').value;
    this.signinRequestPayload.password = this.signinForm.get('birthdate').value;
    console.log(this.signinRequestPayload, "user");
    this.authService.login(this.signinRequestPayload).subscribe({
      next: (data) => {
          this.utils.giveFeedack('Utilizador logado com sucesso');
          this.signinForm.reset();
          this.authService.setPrincipal(data);
          data?.organicCode?.trim() ? this.router.navigate(['/admin']) : this.router.navigate(['/cidadao']);
      },
      error: (error) => {
        // this.signinForm.get('password').reset();
        console.log(error.error['prettyMessage']);
        // this.utils.showError('NUIT ou senha inválido');
      },
    });
  }

  validateFiels(): boolean {
    return (
      this.signinForm.get('driverLicenseNumber').valid &&
      this.signinForm.get('birthdate').valid
    );
  }

}
