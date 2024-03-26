import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  focus = false;
  focus1 = false;

  loginForm: FormGroup;

  constructor(
    private authService: AuthService, 
    private router: Router, 
    private spinner: NgxSpinnerService
    ) {}

  ngOnInit(): void {

    this.loginForm = new FormGroup({
      username: new FormControl(null, [ Validators.required,this.invalidNuit.bind(this),]),
      password: new FormControl(null, Validators.required),
    });
    this.spinner.show();

  }

  onSubmit() {
    this.authService
      .login({
        username: this.loginForm.get('username').value,
        password: this.loginForm.get('password').value,
      })
      .subscribe({
        next: (data) => {
          this.loginForm.reset();
          this.authService.updateLocalStorage(data);

          // this.router.navigate(['admin/dashboard']); 

          // if (data.roleCode == 203) {
          //   this.router.navigate([`admin/enterprises/list-enterprises`]);
          // } else {
          //   this.router.navigate(['admin/dashboard']);
          // }
          console.log(data);
          if (data.passwordAge != null) {
            if (data.roleCode == 203) {
                this.router.navigate([`admin/enterprises/list-enterprises`]);
              } else {
                this.router.navigate(['admin/dashboard']);
              }
          } else {
            // this.router.navigate([`admin/users/user-profile/${data.username}`]);
            this.router.navigate([`admin/users/change-password/${data.username}`]);
            
            
            // this.router.navigate(['admin/dashboard']);
          }
        },
        error: (error) => {
          this.loginForm.get('password').reset();
        },
      });
  }

  invalidNuit(control: FormControl): { [s: string]: boolean } {
    if (control.value) {
      const regex = new RegExp('^[0-9]{9}$');
      const nuit = control.value.trim();
      if (!regex.test(nuit)) {
        return { invalidNuit: true };
      }
    }
    return null;
  }

  readyToValidate(field: string) {
    return (
      !this.loginForm.get(field).valid && this.loginForm.get(field).touched
    );
  }

  getErrorMessage(field: string) {
    return this.loginForm.get(field).errors['invalidNuit']
      ? 'NUIT Inválido'
      : 'Campo obrigatório';
  }
}
