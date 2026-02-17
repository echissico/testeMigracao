import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SignatureService } from '../signature.service';

// Declara funções JS do SigWeb

declare var IsSigWebInstalled: any;
declare var SetDisplayXSize: any;
declare var SetDisplayYSize: any;
declare var SetTabletState: any;
declare var SetJustifyMode: any;
declare var ClearTablet: any;
declare var NumberOfTabletPoints: any;
declare var SetSigCompressionMode: any;
declare var GetSigString: any;
declare var SetImageXSize: any;
declare var SetImageYSize: any;
declare var SetImagePenWidth: any;
declare var GetSigImageB64: any;
declare var Reset: any;
declare var GetSigWebVersion: any;
declare var GetDaysUntilCertificateExpires: any;

@Component({
  selector: 'app-signature-capture',
  templateUrl: './signature-capture.component.html',
  styleUrls: ['./signature-capture.component.css']
})
export class SignatureCaptureComponent {
  @ViewChild('canvasTablet') canvasTablet!: ElementRef<HTMLCanvasElement>;
  @ViewChild('canvasSigImg') canvasSigImg!: ElementRef<HTMLCanvasElement>;

  tmr: any = null;
  resetIsSupported = false;
  sigWebNote = '';
  daysUntilExp = '';
  sigStringData = '';
  sigImageData = '';

  ngAfterViewInit() {
    this.checkSigWeb();
  }

  checkSigWeb() {
    if (IsSigWebInstalled()) {
      try {
        const sigWebVer = GetSigWebVersion();
        this.sigWebNote = `SigWeb ${sigWebVer} installed`;
        try {
          const days = GetDaysUntilCertificateExpires();
          this.daysUntilExp = `SigWeb Certificate expires in ${days} days.`;
        } catch {}
        this.resetIsSupported = true;
      } catch {
        this.sigWebNote = 'Unable to get SigWeb version.';
      }
    } else {
      alert('SigWeb não está instalado ou não está rodando.');
    }
  }

  onSign() {
    if (IsSigWebInstalled()) {
      const ctx = this.canvasTablet.nativeElement.getContext('2d');
      SetDisplayXSize(500);
      SetDisplayYSize(100);
      SetTabletState(0, this.tmr);
      SetJustifyMode(0);
      ClearTablet();
      if (!this.tmr) {
        this.tmr = SetTabletState(1, ctx, 50);
      } else {
        SetTabletState(0, this.tmr);
        this.tmr = null;
        this.tmr = SetTabletState(1, ctx, 50);
      }
    }
  }

  onClear() {
    ClearTablet();
  }

  onDone() {
    if (NumberOfTabletPoints() === 0) {
      alert('Please sign before continuing');
      return;
    }
    SetTabletState(0, this.tmr);
    SetSigCompressionMode(1);
    this.sigStringData = GetSigString();

    SetImageXSize(500);
    SetImageYSize(100);
    SetImagePenWidth(5);
    GetSigImageB64((str: string) => this.sigImageData = str);
  }

  close() {
    if (this.resetIsSupported) {
      Reset();
    } else {
      ClearTablet();
      SetTabletState(0, this.tmr);
    }
  }
}