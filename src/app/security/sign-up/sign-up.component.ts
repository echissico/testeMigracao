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
  signupForm: FormGroup;
  file: File;
  base64Output: string;
  provinces: ProvinceModel[] = [];
  stepper: Stepper;
  selectedProvince = {} as ProvinceModel;
  isCollectivePerson = true;
  isSingularPerson = true;

  constructor(
    private authService: AuthService,
    private utils: UtilsService,
    private territoryService: TerritoryService,
    private dgiService: DgiService
  ) {
    this.signupRequestPayload = {} as SignupRequestPayload;
  }

  ngOnInit(): void {
    this.stepper = new Stepper(document.querySelector('#userAccountStepper'), {
      linear: false,
      animation: true,
    });
    this.territoryService.findAllProvinces().subscribe((response) => {
      this.provinces = response;
    });
    this.signupForm = new FormGroup({
      name: new FormControl(null, Validators.required),
      username: new FormControl(null, Validators.required),
      dgiPhone: new FormControl(null),
      dgiEmail: new FormControl(null),
      phone: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.required, Validators.email]),
      identificationDocument: new FormControl(null, Validators.required),
      companyCredentials: new FormControl(null),
      repName: new FormControl(null, Validators.required),
      repNuit: new FormControl(null, Validators.required),
      repUsername: new FormControl(null, Validators.required),
      repDgiPhone: new FormControl(null),
      repDgiEmail: new FormControl(null),
      repPhone: new FormControl(null, Validators.required),
      repEmail: new FormControl(null, [Validators.required, Validators.email]),
    });
  }

  setFile(e) {
    this.file = (e.target as HTMLInputElement).files[0];
    this.convertFile(this.file).subscribe((base64) => {
      this.signupRequestPayload[e.target.name] = base64;
    });
  }

  convertFile(file: File): Observable<string> {
    const result = new ReplaySubject<string>(1);
    const reader = new FileReader();
    reader.readAsBinaryString(file);
    reader.onload = (event) =>
      result.next(btoa(event.target.result.toString()));
    return result;
  }

  next() {
    this.signupRequestPayload.name = this.signupForm.get('name').value;
    this.signupRequestPayload.username = this.signupForm.get('username').value;
    this.signupRequestPayload.email = this.signupForm.get('email').value;
    this.signupRequestPayload.phone = this.signupForm.get('phone').value;
    this.signupRequestPayload.province = this.dgiPerson.province;
    this.signupRequestPayload.role = 'ECONOMIC_AGENT';

    this.signupRequestPayload.repNuit = this.getRepDetails(
      this.signupRequestPayload.username,
      'repNuit'
    );
    this.signupRequestPayload.repName = this.getRepDetails(
      this.signupRequestPayload.username,
      'repName'
    );
    this.signupRequestPayload.repUsername = this.getRepDetails(
      this.signupRequestPayload.username,
      'repUsername'
    );
    this.signupRequestPayload.repEmail = this.getRepDetails(
      this.signupRequestPayload.username,
      'repEmail'
    );
    this.signupRequestPayload.repPhone = this.getRepDetails(
      this.signupRequestPayload.username,
      'repPhone'
    );
    this.signupRequestPayload.repProvince = this.repDgiPerson.province;
    this.resetRep(this.signupRequestPayload.username);
    this.stepper.next();
  }

  getRepDetails(nuit: string, field: string) {
    return nuit && (nuit.startsWith('1') || nuit.startsWith('3'))
      ? 'N/A'
      : this.signupForm.get(field).value;
  }

  resetRep(nuit: string) {
    if (nuit && (nuit.startsWith('1') || nuit.startsWith('3'))) {
      this.signupForm.get('repNuit').setValue('N/A');
      this.signupForm.get('repName').setValue('N/A');
      this.signupForm.get('repEmail').setValue('pcp@pcp.com');
      this.signupForm.get('repPhone').setValue('N/A');
      this.signupForm.get('repUsername').setValue('N/A');
    }
  }

  previous() {
    this.stepper.previous();
  }

  setProvince(e) {
    if (e) {
      this.selectedProvince = e;
    }
  }

  createLink(base64String, fileName) {
    const source = `data:application/pdf;base64,${base64String}`;
    const link = document.createElement('a');
    link.href = source;
    link.download = `${fileName}`;
    link.click();
  }

  downloadPdf(base64String, fileName) {
    this.createLink(base64String, fileName);
  }

  findDgiPerson(e) {
    if (e.length == 9) {
      this.dgiService.findDgiPerson(e).subscribe({
        next: (data) => {
          this.dgiPerson = data;
          this.signupForm.get('name').setValue(this.dgiPerson.name);
          this.signupForm.get('dgiEmail').setValue(this.dgiPerson.email);
          this.signupForm.get('dgiPhone').setValue(this.dgiPerson.phone);
          
          if (e.startsWith('1') || e.startsWith('3')) {
            this.isCollectivePerson = false;
            this.isSingularPerson = true;
          } else {
            this.isCollectivePerson = true;
            this.isSingularPerson = false;
          }
        },
        error: (error) => {
          this.dgiPerson = {} as DgiPersonModel;
          this.signupForm.get('name').reset();
          this.signupForm.get('dgiEmail').reset();
          this.signupForm.get('dgiPhone').reset();
          this.isCollectivePerson = true;
        },
      });
    }
  }

  findRepDgiPerson(e) {
    if (e.length == 9) {
      this.dgiService.findDgiPerson(e).subscribe({
        next: (data) => {
          this.repDgiPerson = data;
          this.signupForm.get('repName').setValue(this.repDgiPerson.name);
          this.signupForm.get('repDgiEmail').setValue(this.repDgiPerson.email);
          this.signupForm.get('repDgiPhone').setValue(this.repDgiPerson.phone);
        },
        error: (error) => {
          this.repDgiPerson = {} as DgiPersonModel;
          this.signupForm.get('repName').reset();
          this.signupForm.get('repDgiEmail').reset();
          this.signupForm.get('repDgiPhone').reset();
        },
      });
    }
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

  signup() {
    // this.signupRequestPayload.document = this.base64Output;

    console.log(this.signupRequestPayload);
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
    });
  }
}
