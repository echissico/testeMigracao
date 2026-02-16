import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { AuthService } from '../auth.service';
import { SigninRequestPayload } from '../security.model';

@Component({
  selector: 'app-login-admin',
  templateUrl: './login-admin.component.html',
  styleUrls: ['./login-admin.component.css']
})
export class LoginAdminComponent implements OnInit {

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
    this.signinForm = new FormGroup({
      profile: new FormControl(null),
      username: new FormControl('', Validators.minLength(6)),
      password: new FormControl('', Validators.minLength(6)),
    });
  }

  signin() {
    this.signinRequestPayload.username = this.signinForm.get('username').value;
    this.signinRequestPayload.password = this.signinForm.get('password').value;
    this.authService.login(this.signinRequestPayload).subscribe({
      next: (data) => {
          console.log(data, "utilizador logado");

          this.utils.giveFeedack('Utilizador logado com sucesso');
          this.signinForm.reset();
          this.authService.setPrincipal(data);
          data?.organicCode?.trim() ? this.router.navigate(['/admin']) : this.router.navigate(['/cidadao']);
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
      this.signinForm.get('profile').valid &&
      this.signinForm.get('username').valid &&
      this.signinForm.get('password').valid
    );
  }


  selectProfile() {
  }

}
