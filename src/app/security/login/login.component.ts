import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { AuthService } from '../auth.service';
import {
  AuthenticationResponse,
  SigninRequestPayload,
} from '../security.model';

@Component({
  selector: 'pcp-login',
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  //isLoggedIn: boolean;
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
    this.authService.isAuthenticated.subscribe((response) => {
      if (response) {
        this.router.navigate(['admin']);
      }
    });

    this.signinForm = new FormGroup({
      username: new FormControl('', Validators.minLength(9)),
      password: new FormControl('', Validators.minLength(6)),
    });
  }

  signin() {
    this.signinRequestPayload.username = this.signinForm.get('username').value;
    this.signinRequestPayload.password = this.signinForm.get('password').value;
    this.authService.login(this.signinRequestPayload).subscribe({
      next: (data) => {
        this.utils.giveFeedack('Utilizador logado com sucesso');
        this.signinForm.reset();
        this.authService.onSuccessfulLogin(data);
        this.router.navigate(['/admin']);
      },
      error: (error) => {
        this.signinForm.get('password').reset();
        //console.log(error.error['prettyMessage']);
        this.utils.showError('NUIT ou senha inválido');
      },
    });
  }

  validateFiels(): boolean {
    return (
      this.signinForm.get('username').valid &&
      this.signinForm.get('password').valid
    );
  }
}
