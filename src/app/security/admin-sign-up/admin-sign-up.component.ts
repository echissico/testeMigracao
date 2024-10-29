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

  accessLevels: number[] = [1, 2, 3];
  signupRequestPayload = {} as AdminSignupModel;
  public signupForm!: FormGroup;
  isCollectivePerson = true;
  isSingularPerson = true;
  nuitDetails = {} as NuitDetails;
  delegationsList: any[] = [];
  profilesList: any[] = [];
  selectedDelegationCode: string;
  selectedAccessProfileCode: string;
  selectedAccessLevelCode: string;

  constructor(
    private authService: AuthService,
    private utils: UtilsService,
    private nuitService: NuitService,
    private citizenService: CitizenService
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.citizenService.getINATRODelegations().subscribe(
      (delegations) => {
        this.delegationsList = delegations;
      },
      (error) => {
        this.utils.showError('Erro ao buscar unidades');
      }
    );
    this.citizenService.getProfiles().subscribe(
      (profiles) => {
        this.profilesList = profiles;
        console.log(this.profilesList);
      },
      (error) => {
        this.utils.showError('Erro ao buscar perfis de acesso');
      }
    );
  }
  
  // private initForm(){
  //   this.signupForm = new FormGroup({
  //     'username': new FormControl(null, [Validators.required, 
  //       Validators.minLength(9), Validators.maxLength(9)
  //     ]),
  //     'name': new FormControl('Nome de Teste', [Validators.required]),
  //     'phone': new FormControl(null, [Validators.required]),
  //     'email': new FormControl(null, [Validators.required, Validators.email]),
  //     'unitCode': new FormControl(null, /*[Validators.required]*/),
  //     'accessProfileCode': new FormControl(null, /*[Validators.required]*/),
  //     'accessLevelCode': new FormControl(null, /*[Validators.required]*/),
  //   });
  // }


  private initForm() {
    this.signupForm = new FormGroup({
      'username': new FormControl(null, [Validators.required, Validators.minLength(9), Validators.maxLength(9)]),
      'name': new FormControl(null, [Validators.required]),
      'phone': new FormControl(null, [Validators.required]),
      'email': new FormControl(null, [Validators.required, Validators.email]),
      'accessProfileCode': new FormControl(null), // Certifique-se de que 'entityType' está presente,
      'accessLevelCode': new FormControl(null) // Certifique-se de que 'entityType' está presente

    });
  }
  

  onDelegationChange(delegationCode: string) {
    this.selectedDelegationCode = delegationCode;
  }

  onAccessProfileChange(accessProfileCode: string) {
    this.selectedAccessProfileCode = accessProfileCode;
  }

  onAccessLevelChange(accessLevelCode: string) {
    this.selectedAccessLevelCode = accessLevelCode;
  }

  signup() {
    
    this.signupRequestPayload.username = this.signupForm.get('username').value;
    this.signupRequestPayload.phone = this.signupForm.get('phone').value;
    this.signupRequestPayload.email = this.signupForm.get('email').value;

    this.signupRequestPayload.unitCode = this.selectedDelegationCode;
    this.signupRequestPayload.accessLevelCode = this.selectedAccessLevelCode
    this.signupRequestPayload.accessProfileCode = this.selectedAccessProfileCode;
    console.log(this.signupRequestPayload)
    this.authService.adminSignup(this.signupRequestPayload).subscribe({
      next: (data) => {
        this.utils.giveFeedack(
          'Conta criada com sucesso. A conta ficará activa após a validacão.'
        );
        this.signupForm.reset();
        this.signupRequestPayload = {} as AdminSignupModel;
      },

      error: (error) => {
        const rawMessage = error.error['rawMessage'];
        
        // Extrai a última parte da mensagem após os últimos dois pontos
        const lastPart = rawMessage.split(':').pop().trim();
        
        this.utils.showError(error.error['prettyMessage']);
        this.utils.showError(lastPart);
    }, 
      // error: (error) => {
      //   //console.log(error.error['prettyMessage']);
      //   this.utils.showError(error.error['prettyMessage']);
      //   },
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
                    this.signupForm.controls.entityType.setValue('COLECTIVO');
                } else {
                    this.signupForm.controls.entityType.setValue('SINGULAR');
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

  //   }
  // }

  validateFields(): boolean {
    return (
      this.signupForm.get('username').valid &&
      this.signupForm.get('name').valid &&
      this.signupForm.get('email').valid &&
      this.signupForm.get('phone').valid &&
      this.selectedAccessLevelCode != null &&
      this.selectedAccessProfileCode != null &&
      this.selectedDelegationCode != null
    );
  }

}
