import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ValidationService } from 'src/app/shared/services/validation.service';
import { UserModel } from 'src/app/user/user.model';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-recover-password',
  templateUrl: './recover-password.component.html',
})
export class RecoverPasswordComponent implements OnInit {
  user: UserModel;
  userForm: FormGroup;
  email: any;
  phone: any;
  userModel: any;
  showPhoneNumber: boolean = false;
  showPhoneNumber1: boolean;
  showEmailInput: boolean;

  constructor(
    private userService: UserService,
    private router: Router,
    private validationService: ValidationService,
    private toastsService: ToastrService,
    private toastrService: ToastrService
  ) {
    this.user = {} as UserModel;
    this.userForm = new FormGroup({
      email: new FormControl(null, [Validators.required, Validators.email]),
     
    });
  }

  ngOnInit() {
    this.onEmailInput();
  }

  onValidate(field: string) {
    return this.validationService.showValidationMessage(this.userForm, field);
  }

  findMail(){
    this.email = this.userForm.get('email').value;
    this.userService.getUserByEmail(this.email).subscribe(
      (response) => {
        this.userModel = response;
        this.toastrService.success("Registo Encontrado com Sucesso !");
        this.onPhoneNumber();
      },
      (error) => {
        this.toastrService.error("Registo Não Encontrado! Por favor, Conctate ....")
     }
    );
       
    // this.userForm.reset();

    }

    onEmailInput(){
       this.showEmailInput = true;
    }
    
    onPhoneNumber(){
      this.showPhoneNumber = true;
      this.showEmailInput = false;
    }

   getErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.userForm, field);
  }
 


  onSubmit() {
    console.log(this.userModel);

    this.userService.resetPassword({
            email: this.userModel.email,
            phone: this.userModel.phone,
            
    }).
    
    subscribe({
         

      next: (data) => {
        this.userForm.reset();
        this.toastsService.success('A nova senha foi enviada para o seu numero de celular e  email');
        this.router.navigate(['/']);
      },
      error: (error) => {},
    });
  }
}
