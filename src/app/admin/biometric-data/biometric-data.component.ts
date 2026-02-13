import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as bootstrap from 'bootstrap';
import { MoztisDriverDTO } from '../driving-license/model-and-services/moztis-driving-license.model';
import { MoztisDriverLicenseService } from '../driving-license/model-and-services/moztis-driver-license.service';
import { ActivatedRoute, Router } from '@angular/router';
import { BiometricSdkService } from './biometric-sdk.service';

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

  // Biometric Capture State
  captureStatus: 'idle' | 'initializing' | 'waiting' | 'capturing' | 'success' | 'error' = 'idle';
  currentFingerInstructions: string = '';
  currentFinger: 'left' | 'right' | null = null;
  capturedLeftFinger: string | null = null;
  capturedRightFinger: string | null = null;

  @ViewChild('videoFoto') videoFoto!: ElementRef<HTMLVideoElement>;

  private stream!: MediaStream;

  constructor(
    private fb: FormBuilder,
    private moztisDriverLicenseService: MoztisDriverLicenseService,
    private route: ActivatedRoute,
    private router: Router,
    private biometricSdk: BiometricSdkService
  ) { }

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

      if (modalId === 'fingerModal') {
        this.startBiometricCaptureSequence();
      }
    }
  }

  fecharModal(modalId: string): void {
    if (this.modais[modalId]) {
      this.modais[modalId].hide();

      if (modalId === 'fotoModal') {
        this.pararCamera();
      }
      if (modalId === 'fingerModal') {
        this.resetCaptureState();
      }
    }
  }

  // --- Biometric Capture Logic ---

  startBiometricCaptureSequence() {
    this.resetCaptureState();
    this.captureStatus = 'initializing';
    this.currentFingerInstructions = 'Inicializando scanner...';

    this.biometricSdk.initialize().subscribe({
      next: () => {
        this.startLeftFingerCapture();
      },
      error: (err) => {
        console.error('Error initializing SDK', err);
        this.captureStatus = 'error';
        this.currentFingerInstructions = 'Erro ao conectar com o scanner.';
      }
    });
  }

  startLeftFingerCapture() {
    this.currentFinger = 'left';
    this.captureStatus = 'waiting';
    this.currentFingerInstructions = 'Por favor, coloque o dedo INDICADOR ESQUERDO no scanner.';

    this.biometricSdk.captureFinger('INDICADOR ESQUERDO').subscribe({
      next: (imageData) => {
        this.capturedLeftFinger = imageData;
        this.currentFingerInstructions = 'Captura do indicador esquerdo realizada com sucesso!';
        this.captureStatus = 'success';

        // Short delay before moving to next finger for better UX
        setTimeout(() => {
          this.startRightFingerCapture();
        }, 1500);
      },
      error: (err) => {
        console.error('Error capturing left finger', err);
        this.captureStatus = 'error';
        this.currentFingerInstructions = 'Erro na captura. Tente novamente.';
      }
    });
  }

  startRightFingerCapture() {
    this.currentFinger = 'right';
    this.captureStatus = 'waiting';
    this.currentFingerInstructions = 'Por favor, coloque o dedo INDICADOR DIREITO no scanner.';

    this.biometricSdk.captureFinger('INDICADOR DIREITO').subscribe({
      next: (imageData) => {
        this.capturedRightFinger = imageData;
        this.currentFingerInstructions = 'Captura dos dois dedos concluída com sucesso!';
        this.captureStatus = 'success';
        this.currentFinger = null; // Sequence finished
      },
      error: (err) => {
        console.error('Error capturing right finger', err);
        this.captureStatus = 'error';
        this.currentFingerInstructions = 'Erro na captura. Tente novamente.';
      }
    });
  }

  resetCaptureState() {
    this.captureStatus = 'idle';
    this.currentFinger = null;
    this.currentFingerInstructions = '';
    this.capturedLeftFinger = null;
    this.capturedRightFinger = null;
  }

  saveBiometricData() {
    if (this.capturedLeftFinger && this.capturedRightFinger) {
      this.biometricForm.patchValue({
        leftFingerPrint: this.capturedLeftFinger,
        rightFingerPrint: this.capturedRightFinger
      });
      this.fecharModal('fingerModal');
    }
  }

  // ------------------------------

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

  // Legacy file input handler (kept for fallback or testing if needed, though hidden in new UI)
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
