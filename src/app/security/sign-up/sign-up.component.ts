import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Stepper from 'bs-stepper';
import { Observable, ReplaySubject } from 'rxjs';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { ProvinceModel } from 'src/app/tenders/tender.model';
import { AuthService } from '../auth.service';
import { DgiPersonModel } from '../dgi.model';
import { DgiService } from '../dgi.service';
import { SigninRequestPayload, SignupRequestPayload } from '../security.model';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
})
export class SignUpComponent implements OnInit {
  dgiPerson = {} as DgiPersonModel;
  repDgiPerson = {} as DgiPersonModel;
  signupRequestPayload = {} as SignupRequestPayload;
  public signupForm!: FormGroup;
  agreedWithTerms : boolean = false;
  file: File;
  base64Output: string;
  provinces: ProvinceModel[] = [];
  stepper: Stepper;
  selectedProvince = {} as ProvinceModel;
  isCollectivePerson = true;
  isSingularPerson = true;

  constructor(
    private dgiService: DgiService,
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(){
    this.signupForm = new FormGroup({
      'nuit': new FormControl(null, [Validators.required, 
        Validators.minLength(9), Validators.maxLength(9)
      ]),
      'name': new FormControl(null, [Validators.required]),
      'phone': new FormControl(null, [Validators.required]),
      'email': new FormControl(null, [Validators.required, Validators.email]),
    });
  }

  
  public allowOnlyNumbers(event) {
    return (event.charCode >= 48 && event.charCode <= 57)
  }


  validateNumber(event){
   // Allow only numbers
		if (event.key < '0' || event.key > '9')
		{
			// Allow Enter Delete, Backspace, Tab and Arrows
			if (event.key != 'Delete' && event.key != 'Backspace' &&
				event.key != 'ArrowLeft' && event.key != 'ArrowRight' &&
				event.key != 'Tab' && event.key != 'DownArrow' &&
				event.key != 'UpArrow' && event.key != 'Home' &&
				event.key != 'End' && event.key != 'NumLock' &&
				event.key != 'Escape' && event.key != 'Return')
			{
				event.preventDefault();
				return;
			}
		}
  }

  onChange(event: Event): void {
    this.agreedWithTerms = event.target['checked'];
  }

  validateFields(): boolean {
    return (
      this.signupForm.get('nuit').valid &&
      this.signupForm.get('name').valid &&
      this.signupForm.get('email').valid &&
      this.signupForm.get('phone').valid &&
      this.agreedWithTerms
    );
  }

  signup() {

    
    console.log(this.signupForm.value)
    // this.signupRequestPayload.document = this.base64Output;
    //console.log('Form submitted');

    /*if (this.signupForm.valid) {
      console.log('Formulário enviado com sucesso', this.signupForm.value);
    } else {
      console.log('Formulário inválido');
    }*/
//console.log(this.signupForm.get('nuit'))
    //if()


    /*console.log(this.signupRequestPayload);
    this.authService.signup(this.signupRequestPayload).subscribe({
      next: (data) => {
        this.utils.giveFeedack(
          'Conta criada com sucesso. A conta ficará activa após a validacão.'
        );
        this.signupForm.reset();
        this.signupRequestPayload = {} as SignupRequestPayload;
        this.selectedProvince = {} as ProvinceModel;
        this.stepper.previous();
      },
      error: (error) => {
        //console.log(error.error['prettyMessage']);
        //this.utils.showError(error.error['prettyMessage']);
        },
      });*/
    }
    
}
