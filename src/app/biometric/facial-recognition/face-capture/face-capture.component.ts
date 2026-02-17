import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import * as faceapi from 'face-api.js';

@Component({
  selector: 'app-facial-capture',
  templateUrl: './face-capture.component.html',
  styleUrls: ['./face-capture.component.css']
})
export class FaceCaptureComponent implements OnInit {

  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasElement') canvasElement!: ElementRef<HTMLCanvasElement>;

  faceStatus = 'Iniciando câmara...';
  faceValid = false;

  private lastNoseX: number | null = null;
  private movementDetected = false;

  capturedImage: string | null = null;

  constructor(private httpClient: HttpClient){}

  async ngOnInit() {
    await this.loadModels();
    await this.startVideo();
    this.startValidationLoop();
  }

  async loadModels() {
    await faceapi.nets.ssdMobilenetv1.loadFromUri('/assets/models/face-api');
    await faceapi.nets.faceLandmark68Net.loadFromUri('/assets/models/face-api');
  }

  async startVideo() {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        width: { ideal: 1280 },
        height: { ideal: 960 },
        facingMode: 'user'
      }
    });

    this.videoElement.nativeElement.srcObject = stream;
  }

  startValidationLoop() {
    setInterval(async () => {
      const result = await this.validateFace();
      this.faceStatus = result.message;
      this.faceValid = result.valid;
    }, 800);
  }

  async validateFace() {
    const video = this.videoElement.nativeElement;

    const detections = await faceapi
      .detectAllFaces(video, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.8 }))
      .withFaceLandmarks();

    if (detections.length === 0)
      return { valid: false, message: 'Nenhum rosto detectado' };

    if (detections.length > 1)
      return { valid: false, message: 'Mais de um rosto detectado' };

    const detection = detections[0];
    const box = detection.detection.box;
    const landmarks = detection.landmarks;

    const videoWidth = video.videoWidth;
    const videoHeight = video.videoHeight;

    // Distância mínima
    if (box.width < videoWidth * 0.25)
      return { valid: false, message: 'Aproxime o rosto' };

    // Muito perto
    if (box.width > videoWidth * 0.8)
      return { valid: false, message: 'Afaste o rosto' };

    // Fora da tela
    if (
      box.x < 0 ||
      box.y < 0 ||
      box.x + box.width > videoWidth ||
      box.y + box.height > videoHeight
    )
      return { valid: false, message: 'Centralize o rosto' };

    // Liveness básico – movimento do nariz
    const nose = landmarks.getNose();
    const noseX = nose[3].x;

    if (this.lastNoseX !== null) {
      const diff = Math.abs(noseX - this.lastNoseX);
      if (diff > 5) {
        this.movementDetected = true;
      }
    }

    this.lastNoseX = noseX;

    if (!this.movementDetected)
      return { valid: false, message: 'Mova levemente o rosto' };

    return { valid: true, message: 'Rosto válido ✔' };
  }

  async capture() {
    if (!this.faceValid) {
      alert('Rosto ainda não validado');
      return;
    }

    const video = this.videoElement.nativeElement;
    const canvas = this.canvasElement.nativeElement;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext('2d');
    context?.drawImage(video, 0, 0);

    const image = canvas.toDataURL('image/jpeg', 0.95);

    this.capturedImage = image;

    console.log(image);
    alert('Imagem capturada com sucesso!');
  }
}