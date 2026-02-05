import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    this.signinRequestPayload = {} as SigninRequestPayload;
  }

  ngOnInit(): void {

    if(this.authService.getPrincipal()){
      this.router.navigate(['/cidadao/servicos']);
      console.log("aaaa");

      return;
    }
    this.signinForm = new FormGroup({
      driverLicenseNumber: new FormControl('', Validators.minLength(8)),
      birthdate: new FormControl('', Validators.minLength(6)),
    });
  }

  signin() {

    this.signinRequestPayload.username = this.signinForm.get('driverLicenseNumber').value;
    this.signinRequestPayload.password = this.signinForm.get('birthdate').value;
    this.authService.login(this.signinRequestPayload).subscribe({
      next: (data) => {
          this.utils.giveFeedack('Utilizador logado com sucesso');
          this.signinForm.reset();
          this.authService.setPrincipal(data);
          console.log(this.activatedRoute.snapshot.queryParamMap.get('redirectTo'), "redirect");

          const redirectTo = this.activatedRoute.snapshot.queryParamMap.get('redirectTo') || '';
          this.router.navigate(["/cidadao/"+redirectTo]);
          // data?.organicCode?.trim() ? this.router.navigateByUrl(redirectUrl || '/admin') : this.router.navigateByUrl(redirectUrl || '/cidadao');
      },
      error: (error) => {
          this.utils.showError('Erro ao efectuar login.');
      }
    });
  }

  validateFiels(): boolean {
    return (
      this.signinForm.get('driverLicenseNumber').valid &&
      this.signinForm.get('birthdate').valid
    );
  }

}
