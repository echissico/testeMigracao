import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as bootstrap from 'bootstrap';

@Component({
  selector: 'app-biometric-data',
  templateUrl: './biometric-data.component.html',
  styleUrls: ['./biometric-data.component.css'],
})
export class BiometricDataComponent implements OnInit {
  biometricForm!: FormGroup;
  capturedPhoto: string | null = null;


  modais: { [key: string]: bootstrap.Modal } = {};


  @ViewChild('videoFoto') videoFoto!: ElementRef<HTMLVideoElement>;


  private stream!: MediaStream;

  constructor(private fb: FormBuilder) {}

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
  }


  abrirModal(modalId: string) {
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

  fecharModal(modalId: string) {
    if (this.modais[modalId]) {
      this.modais[modalId].hide();


      if (modalId === 'fotoModal') {
        this.pararCamera();
      }
    }
  }


  async abrirCamera() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
      this.videoFoto.nativeElement.srcObject = this.stream;
    } catch (err) {
      console.error('Erro ao abrir a câmera:', err);
      alert('Não foi possível acessar a câmera.');
    }
  }

  pararCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
    }
  }


  tirarFoto(video: HTMLVideoElement, canvas: HTMLCanvasElement) {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(video, 0, 0);
    this.capturedPhoto = canvas.toDataURL('image/png');
  }

  salvarFoto() {
    this.biometricForm.patchValue({ photo: this.capturedPhoto });
    this.capturedPhoto = null;
  }


  onFingerPrintSelected(event: any, lado: 'left' | 'right') {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      if (lado === 'left') this.biometricForm.patchValue({ leftFingerPrint: reader.result });
      else this.biometricForm.patchValue({ rightFingerPrint: reader.result });
    };
    reader.readAsDataURL(file);
  }


  salvarAssinatura(canvas: HTMLCanvasElement) {
    const dataUrl = canvas.toDataURL('image/png');
    this.biometricForm.patchValue({ signature: dataUrl });
  }

  limparAssinatura(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }


  salvar() {
    if (this.biometricForm.valid)
      console.log('Dados do formulário:', this.biometricForm.value);
    else
      console.log('Formulário inválido!');
  }

  voltar() {
    console.log('Voltar');
  }
}
