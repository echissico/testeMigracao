import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ClientService } from "src/app/security/client.service";

declare var SigWebClient: any; // Declarar o objeto global

@Injectable({
  providedIn: 'root'
})
export class SignatureService {

  apiUrl: string;

  constructor(
    private config: ClientService,
    private http: HttpClient
  ) {
    this.apiUrl = this.config.biometricUrl('/signature');
  }

  // sendFaceCapture(): Observable<void> {
  //   return this.http.post<void>(`${this.apiUrl}/open`, {});
  // }



  startSigWeb(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (SigWebClient && SigWebClient.Start) {
        SigWebClient.Start(() => {
          console.log("SigWeb iniciado");
          resolve();
        }, (err: any) => reject(err));
      } else {
        reject('SigWebClient não disponível');
      }
    });
  }

  getSignature(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (SigWebClient && SigWebClient.GetSignature) {
        const signature = SigWebClient.GetSignature();
        resolve(signature);
      } else {
        reject('Função GetSignature não disponível');
      }
    });
  }

}
