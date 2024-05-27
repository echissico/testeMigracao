import { invalid } from '@angular/compiler/src/render3/view/util';
import { Injectable } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';
import { NuitService } from 'src/app/statistical-information/services/nuit.service';
import { PasswordCheckStrength } from 'src/app/user/user.model';

@Injectable({
  providedIn: 'root',
})
export class ValidationService {

  constructor(
    private nuitService: NuitService,

  ) {}


  invalidNuit(control: FormControl): { [s: string]: boolean } {

    // this.nuitService.getNuit(128654798);

    if (control.value) {
      const regex = new RegExp('^[0-9]{9}$');
      const nuit = control.value.trim();
      if (!regex.test(nuit)) {
        return { invalidNuit: true };
      }
    }
    return null;
  }

  invalidMail(){
  }

  relatedDate(control: FormControl): { [s: string]: boolean } {
    const issueDate = control.parent?.get('issueDate');
    const expirationDate = control.parent?.get('expirationDate');

    if (issueDate?.value && expirationDate.value) {
      const startDate = new Date(issueDate.value);
      const endDate = new Date(expirationDate.value);

      if (endDate.getTime() <= startDate.getTime()) {
        return { relatedDate: true };
      }
    }
    return null;
  }

  nullValue(control: FormControl): { [s: string]: boolean } {
    if (control.value === null || control.value === '') {
      return { required: true };
    }
    return null;
  }

  showValidationMessage(form: FormGroup, field: string) {
    return !form.get(field).valid && form.get(field).touched;
  }

  getErrorMessage(form: FormGroup, field: string) {
    if (form.get(field).errors) {

      let message = 'Valor inválido';

      if (form.get(field).errors['required']) {
        return 'Campo obrigatório';
      }

      if (form.get(field).errors['email']) {
        return 'Email inválido';
      }

      if (form.get(field).errors['invalidNuit']) {
        return 'NUIT Inválido';
      }

      if (form.get(field).errors['relatedDate']) {
        return 'A data de validade não pode ser igual ou inferior a data de emissão';
      }

      if (form.get(field).errors['pattern']) {
        return 'Senha Fraca';
      }

      if(form.get(field).errors['confirmedValidator']){
        return 'Senha diferente da nova senha';
      }

      return message;
    }
    return null;
  }

  checkSplittable(str: string, token: any){
        return (str || '').split(token).length > 1;
  }

  confirmPasswordValidator(password1, password2: string): { [s: string]: boolean } {
    return password1 === password2
      ? null
      : { PasswordNoMatch: true };
  }


}
