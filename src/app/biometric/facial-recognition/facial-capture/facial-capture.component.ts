// import { HttpClient } from '@angular/common/http';
// import { Component, OnInit } from '@angular/core';
// import { Subject } from 'rxjs';

// @Component({
//   selector: 'app-facial-capture',
//   templateUrl: './facial-capture.component.html',
//   styleUrls: ['./facial-capture.component.css']
// })
// export class FacialCaptureComponent implements OnInit {

//   public webcamImage: WebcamImage | null = null;
//   private trigger: Subject<void> = new Subject<void>();

//   constructor(private http: HttpClient) {}

//   ngOnInit(): void {
//     throw new Error('Method not implemented.');
//   }

//   get triggerObservable() {
//     return this.trigger.asObservable();
//   }

//   triggerSnapshot(): void {
//     this.trigger.next();
//   }

//   handleImage(webcamImage: WebcamImage): void {
//     this.webcamImage = webcamImage;
//   }

//   upload(): void {
//     if (!this.webcamImage) return;
//     const blob = this.dataURItoBlob(this.webcamImage.imageAsDataUrl);
//     const formData = new FormData();
//     formData.append('file', blob, 'foto.png');
//   }

//   private dataURItoBlob(dataURI: string): Blob {
//     const byteString = atob(dataURI.split(',')[1]);
//     const arrayBuffer = new ArrayBuffer(byteString.length);
//     const intArray = new Uint8Array(arrayBuffer);

//     for (let i = 0; i < byteString.length; i++) {
//       intArray[i] = byteString.charCodeAt(i);
//     }

//     return new Blob([intArray], { type: 'image/png' });
//   }

// }
