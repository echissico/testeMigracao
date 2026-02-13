import { Component, OnInit } from '@angular/core';
import { FingerprintDTO } from '../fingerprint.model';
import { FingerPrintsService } from '../fingerprints.service';
import { finalize, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-fingerprint-enrollment',
  templateUrl: './fingerprint-enrollment.component.html',
  styleUrls: ['./fingerprint-enrollment.component.css']
})
export class FingerprintEnrollmentComponent {

  rightFingerprint?: FingerprintDTO;
  leftFingerprint?: FingerprintDTO;
  loading = false;

  // 1 = direita | 2 = esquerda
  currentStep: 1 | 2 | 3 = 1;

  get buttonLabel(): string {
    if (this.loading) return 'Capturando...';
    if (this.currentStep === 1) return 'Capturar Mão Direita (Indicador)';
    if (this.currentStep === 2) return 'Capturar Mão Esquerda (Indicador)';
    return 'Captura Finalizada';
  }

  constructor(private fingerprintService: FingerPrintsService) {}

  startCapture() {
    if (this.currentStep === 3) return;

    this.loading = true;

    this.fingerprintService.open().pipe(
      switchMap(() => this.fingerprintService.capture()),
      finalize(() => {
        this.fingerprintService.close().subscribe();
        this.loading = false;
      })
    ).subscribe({
      next: (data) => {

        if (this.currentStep === 1) {
          this.rightFingerprint = data;
          this.processTemplate(data, 'right');
          this.currentStep = 2;

        } else if (this.currentStep === 2) {
          this.leftFingerprint = data;
          this.processTemplate(data, 'left');
          this.currentStep = 3;
        }
      },
      error: (err) => {
        console.error('Erro ao capturar digital', err);
      }
    });
  }

  private processTemplate(data: FingerprintDTO, side: 'right' | 'left') {
    if (!data?.template) return;
    // const templateSize = data.template.length;
    const binary = atob(data.template);
    // const byteSize = binary.length;
  }
}
