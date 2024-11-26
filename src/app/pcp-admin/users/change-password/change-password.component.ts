import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Stepper from 'bs-stepper';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/security/auth.service';
import {
  AuthenticationResponse,
  SigninRequestPayload,
  SignupRequestPayload,
} from 'src/app/security/security.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { UserService } from '../user.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
})
export class ChangePasswordComponent implements OnInit {
  signinRequestPayload: SigninRequestPayload;
  signupForm: FormGroup;
  principal: AuthenticationResponse;
  stepper: Stepper;
  userData: SignupRequestPayload;

  constructor(
    private authService: AuthService,
    private utils: UtilsService,
    private userService: UserService,
    private router: Router
  ) {
    this.signinRequestPayload = {} as SigninRequestPayload;
  }

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();
    this.signupForm = new FormGroup({
      password: new FormControl(null, [
        Validators.required,
        Validators.minLength(6), // Validação de comprimento mínima
      ]),
      passwordConfirm: new FormControl(null, Validators.required),
    });
  }

  changePassword() {
    if (!this.validateFiels()) {
      return; // Se a validação falhar, não continua com a mudança de senha
    }

    this.validatePasswords();


    // this.signinRequestPayload.username = this.principal.username;
    this.signinRequestPayload.password = this.signupForm.get('password').value;

    console.log('Chegou')

    console.log(this.signinRequestPayload);

    this.authService.changeUserPassword(this.principal.username, this.signupForm.get('password').value).subscribe({
      next: (data) => {
        this.utils.giveFeedack('Senha actualizada com sucesso');
        this.signupForm.reset();
        setTimeout(() => {
          this.router.navigate(['/logout']);
        }, 3000);
      },
      error: (error) => {
        // console.log(error.error['prettyMessage']);
        // this.utils.showError(error.error['prettyMessage']);
      },
    });
  }

  validatePasswords(): void {
    if (
      this.signupForm.get('password').value !=
      this.signupForm.get('passwordConfirm').value
    ) {
      throw new Error('As senhas devem ser iguais');
    }
  }

  validateFiels(): boolean {
    let basic =
      this.signupForm.get('password').valid &&
      this.signupForm.get('passwordConfirm').valid;
    // Adicione uma verificação para o comprimento da senha
    if (this.signupForm.get('password').value.length < 6) {
      this.utils.showError('A senha deve ter pelo menos 6 caracteres.');
      return false;
    }
    return basic;
  }
}
