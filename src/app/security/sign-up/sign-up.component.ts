import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { AuthService } from '../auth.service';
import { DgiPersonModel } from '../dgi.model';
import { DgiService } from '../dgi.service';
import { SignupRequestPayload } from '../security.model';
import { SignupModel } from './signup.model';
import { NuitDetails } from 'src/app/admin/commom/commom.model';
import { NuitService } from 'src/app/admin/commom/nuit.service';


@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
})
export class SignUpComponent implements OnInit {

  signupRequestPayload = {} as SignupModel;
  public signupForm!: FormGroup;
  agreedWithTerms : boolean = false;

  isCollectivePerson = true;
  isSingularPerson = true;
  nuitDetails = {} as NuitDetails;

  constructor(
    private authService: AuthService,
    private utils: UtilsService,
    private nuitService: NuitService,
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  // private initForm(){
  //   this.signupForm = new FormGroup({
  //     'username': new FormControl(null, [Validators.required,
  //       Validators.minLength(9), Validators.maxLength(9)
  //     ]),
  //     'name': new FormControl(null, [Validators.required]),
  //     'phone': new FormControl(null, [Validators.required]),
  //     'email': new FormControl(null, [Validators.required, Validators.email]),
  //     'entityType': new FormControl(null) // Adicionado para evitar o erro
  //   });
  // }

  private initForm() {
    this.signupForm = new FormGroup({
      'username': new FormControl(null, [Validators.required, Validators.minLength(9), Validators.maxLength(9)]),
      'name': new FormControl(null, [Validators.required]),
      'phone': new FormControl(null, [Validators.required]),
      'email': new FormControl(null, [Validators.required, Validators.email]),
      'entityType': new FormControl(null) // Certifique-se de que 'entityType' está presente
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

  getNuitDetails() {
    this.signupForm.controls['name'].setValue(''  );

    let nuit = this.signupForm.get('username')?.value;
    if (nuit && nuit.length === 9) {
      this.nuitService.getCitizenNuitDetails(nuit).subscribe(
        (response) => {
          this.nuitDetails = response;
          let name
          !!this.nuitDetails?.taxpayer?.firstName?name = this.nuitDetails?.taxpayer?.firstName+" "+this.nuitDetails?.taxpayer?.surname:
          !!this.nuitDetails?.taxpayer?.commercialName?name = this.nuitDetails?.taxpayer?.commercialName:
          !!this.nuitDetails?.taxpayer?.taxpayerNames?name = this.nuitDetails?.taxpayer?.taxpayerNames: null;

          this.signupForm.controls['name'].setValue(name || '' );

          // Verifica o primeiro dígito do NUIT para definir o tipo de entidade
          const entityType = Number(nuit.charAt(0)) >= 4 ? 'COLECTIVO' : 'SINGULAR';
          this.signupForm.controls['entityType'].setValue(entityType);
        },
        (error) => {
          console.error("Erro ao obter detalhes do NUIT:", error);
        }
      );
    }
  }


  // getNuitDetails(){
  //   let nuit: string = this.signupForm.get('username').value;
  //   if(nuit.length==9){
  //     this.nuitService.getCitizenNuitDetails(nuit).subscribe(
  //       (response)=>{
  //         this.nuitDetails = response;
  //         this.signupForm.controls.name.setValue(this.nuitDetails?.taxpayer?.firstName);
  //         Number(nuit.substring(0,1))>=4? this.signupForm.controls.entityType.setValue('COLECTIVO'):
  //         this.signupForm.controls.entityType.setValue('SINGULAR');
  //       }
  //     )
  //   }else{
  //     this.signupRequestPayload.username = this.signupForm.get('').value;
  //     this.signupRequestPayload.phone = this.signupForm.get('').value;
  //     this.signupRequestPayload.email = this.signupForm.get('').value;
  //   }
  // }



  validateFields(): boolean {
    return (
      this.signupForm.get('username').valid &&
      this.signupForm.get('name').valid &&
      this.signupForm.get('email').valid &&
      this.signupForm.get('phone').valid &&
      this.agreedWithTerms
    );
  }

  signup() {


    this.signupRequestPayload.username = this.signupForm.get('username').value;
    this.signupRequestPayload.phone = this.signupForm.get('phone').value;
    this.signupRequestPayload.email = this.signupForm.get('email').value;

    // this.signupRequestPayload.document = this.base64Output;
    //console.log('Form submitted');

    /*if (this.signupForm.valid) {
      console.log('Formulário enviado com sucesso', this.signupForm.value);
    } else {
      console.log('Formulário inválido');
    }*/
//console.log(this.signupForm.get('nuit'))
    //if()


    this.authService.citizenSignup(this.signupRequestPayload).subscribe({
      next: (data) => {
        this.utils.giveFeedack(
          'Conta criada com sucesso. A conta ficará activa após a validacão.'
        );
        this.signupForm.reset();
        this.signupRequestPayload = {} as SignupRequestPayload;
      },
      error: (error) => {
        // console.log(error.error['prettyMessage']);
        this.utils.showError(error.error['prettyMessage']);
        this.utils.showError(error.error);
        },
      });
    }

}
