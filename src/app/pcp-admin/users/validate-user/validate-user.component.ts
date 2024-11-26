import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import Stepper from 'bs-stepper';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { UserModel } from '../user.model';
import { UserService } from '../user.service';

@Component({
  selector: 'app-validate-user',
  templateUrl: './validate-user.component.html',
})
export class ValidateUserComponent implements OnInit {
  user = {} as UserModel;
  validationForm: FormGroup;
  isPersonal = false;
  isCollective = false;
  stepper: Stepper;
  isValid = false;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private utils: UtilsService
  ) {
    this.user = {} as UserModel;
  }

  ngOnInit(): void {
    this.user.username = this.route.snapshot.params['username'];

    this.stepper = new Stepper(
      document.querySelector('#userValidationStepper'),
      {
        linear: false,
        animation: true,
      }
    );

    if (this.user.username) {
      this.userService.findUser(this.user.username).subscribe((response) => {
        this.user = response;
      });
    }

    this.isPersonal = this.user.username.startsWith('1');
    this.isCollective = this.user.username.startsWith('4');
    this.validationForm = new FormGroup({
      q1: new FormControl(null, Validators.required),
      q2: new FormControl(null, Validators.required),
      q3: new FormControl(null, Validators.required),
      q4: new FormControl(null, Validators.required),
    });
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

  next() {
    this.stepper.next();
  }

  previous() {
    this.stepper.previous();
  }

  validateUser() {
    if (
      this.validationForm.get('q1').value &&
      this.validationForm.get('q2').value &&
      this.validationForm.get('q3').value &&
      this.validationForm.get('q3').value
    ) {
      this.isValid = true;
    } else {
      this.isValid = false;
    }
    if (this.isValid) {
      this.userService
        .validateUser(this.user.username)
        .subscribe((response) => {
          this.user = response;
          this.utils.giveFeedack('Utilizador validado com sucesso');
        });
    } else {
      this.userService.rejectUser(this.user.username).subscribe((response) => {
        this.user = response;
        this.utils.showError(
          'Solicitação de registo rejeitada por inconformidade'
        );
      });
    }
    this.validationForm.reset();
    this.previous();
  }
}
