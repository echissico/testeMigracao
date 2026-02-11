import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as bootstrap from 'bootstrap';
import { MoztisDriverDTO } from '../driving-license/model-and-services/moztis-driving-license.model';
import { MoztisDriverLicenseService } from '../driving-license/model-and-services/moztis-driver-license.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-biometric-data',
  templateUrl: './biometric-data.component.html',
  styleUrls: ['./biometric-data.component.css'],
})
export class BiometricDataComponent implements OnInit {
  biometricForm!: FormGroup;
  capturedPhoto: string | null = null;
  licenseNumber!: string;
  moztisDriver!: MoztisDriverDTO;
  loading = false;
  modais: { [key: string]: bootstrap.Modal } = {};

  @ViewChild('videoFoto') videoFoto!: ElementRef<HTMLVideoElement>;

  private stream!: MediaStream;

  constructor(
    private fb: FormBuilder,
    private moztisDriverLicenseService: MoztisDriverLicenseService,
    private route: ActivatedRoute,
     private router: Router
  ) {}

ngOnInit(): void {
  this.biometricForm = this.fb.group({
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
    vehicleRestriction: [''],
    driverRestriction: [''],
    photo: [''],
    leftFingerPrint: [''],
    rightFingerPrint: [''],
    signature: [''],
  });


  this.route.params.subscribe((params) => {
    this.licenseNumber = params['licenseNumber'];

    if (this.licenseNumber) {
      this.loading = true;
      this.onSearchingDrivingLicense();
    }
  });
}



onSearchingDrivingLicense(): void {
  if (!this.licenseNumber) return;

  this.loading = true;

  this.moztisDriverLicenseService
    .findByDriverLicenseNumber(this.licenseNumber, '07')
    .subscribe({
      next: (response) => {
        this.moztisDriver = response;
        console.log('Moztis Driver Data:', this.moztisDriver);
        this.setData();
        this.loading = false;
      },
      error: (error) => {
        console.error(error);
        this.loading = false;
      },
    });
}

  setData() {
    const driver = this.moztisDriver;
    const request = driver.requestForTheType?.[0];

    this.biometricForm.patchValue({
      firstName: driver.fullName ?? '',
      lastName: driver.surname ?? '',
      identificationType: driver.docType ?? '',
      identificationNumber: driver.docNumber ?? '',
      gender: driver.gender ?? '',
      age: driver.age ?? '',
      dateOfBirth: this.formatDate(driver.birthDate),
      contact: driver.phone ?? '',
      address: [
        driver.streetOrBlock ? `Rua: ${driver.streetOrBlock}` : null,
        driver.houseNumber ? `Casa: ${driver.houseNumber}` : null,
        driver.neighborhood ? `Bairro: ${driver.neighborhood}` : null,
        driver.city ? `Cidade: ${driver.city}` : null,
      ]
        .filter(Boolean)
        .join(', '),
      driverRestriction: driver.suspension?.driverRestrictions ?? '',
      vehicleRestriction: request?.vehicleRestrictions ?? '',
      licenseClass: request?.driverLicenseClass ?? '',
      certificateExpiry: this.formatDate(request?.expirationDate),
    });
    this.disableFilledFields();
  }

  disableFilledFields() {
  Object.keys(this.biometricForm.controls).forEach((key) => {
    const control = this.biometricForm.get(key);
    if (control?.value !== null && control?.value !== '') {
      control.disable();
    }
  });
}


  private formatDate(date: Date | string | undefined): string {
    if (!date) return '';

    const d = new Date(date);
    return d.toISOString().split('T')[0];
  }

  abrirModal(modalId: string): void {
    const modalEl = document.getElementById(modalId);

    if (modalEl) {
      if (!this.modais[modalId]) {
        this.modais[modalId] = new bootstrap.Modal(modalEl);
      }

      this.modais[modalId].show();

      if (modalId === 'fotoModal') {
        this.abrirCamera();
      }
    }
  }

  fecharModal(modalId: string): void {
    if (this.modais[modalId]) {
      this.modais[modalId].hide();

      if (modalId === 'fotoModal') {
        this.pararCamera();
      }
    }
  }

  async abrirCamera(): Promise<void> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
      this.videoFoto.nativeElement.srcObject = this.stream;
    } catch (err) {
      console.error('Erro ao abrir a câmera:', err);
      alert('Não foi possível acessar a câmera.');
    }
  }

  pararCamera(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
    }
  }

  tirarFoto(video: HTMLVideoElement, canvas: HTMLCanvasElement): void {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(video, 0, 0);
    this.capturedPhoto = canvas.toDataURL('image/png');
  }

  salvarFoto(): void {
    this.biometricForm.patchValue({ photo: this.capturedPhoto });
    this.capturedPhoto = null;
  }

  onFingerPrintSelected(event: any, lado: 'left' | 'right'): void {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (lado === 'left') {
        this.biometricForm.patchValue({ leftFingerPrint: reader.result });
      } else {
        this.biometricForm.patchValue({ rightFingerPrint: reader.result });
      }
    };

    reader.readAsDataURL(file);
  }

  salvarAssinatura(canvas: HTMLCanvasElement): void {
    const dataUrl = canvas.toDataURL('image/png');
    this.biometricForm.patchValue({ signature: dataUrl });
  }

  limparAssinatura(canvas: HTMLCanvasElement): void {
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  salvar(): void {
    const formValue = this.biometricForm.getRawValue();

    if (this.biometricForm.valid) {
      console.log('Dados do formulário:', formValue);
    } else {
      console.log('Formulário inválido!');
    }
  }

voltar(): void {
  this.router.navigate(['/admin/listar-agendamentos']);
}

}
