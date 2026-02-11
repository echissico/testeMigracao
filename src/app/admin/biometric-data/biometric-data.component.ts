import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-biometric-data',
  templateUrl: './biometric-data.component.html',
  styleUrls: ['./biometric-data.component.css'],
})
export class BiometricDataComponent implements OnInit {
  biometricForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.biometricForm = this.fb.group({
      // Dados Biométricos
      firstName: [''],
      lastName: [''],
      identificationType: [''],
      identificationNumber: [''],
      gender: [''],
      age: [''],
      dateOfBirth: [''],
      certificateExpiry: [''],
      licenseClass: [''],
      licenseCategory: [''],
      contact: [''],
      alternateContact: [''],
      address: [''],

      // Restrições
      vehicleRestriction: [''],
      driverRestriction: [''],

      // Foto e Impressões
      photo: [''],
      leftFingerPrint: [''],
      rightFingerPrint: [''],
      signature: [''],
    });
  }

  // Ações dos botões
  capturarFoto() {
    console.log('Capturar Foto');
  }

  capturarFingerPrint() {
    console.log('Capturar FingerPrint');
  }

  capturarAssinatura() {
    console.log('Capturar Assinatura');
  }

  salvar() {
    if (this.biometricForm.valid) {
      console.log('Dados do formulário:', this.biometricForm.value);
    } else {
      console.log('Formulário inválido!');
    }
  }

  voltar() {
    console.log('Voltar');
  }
}
