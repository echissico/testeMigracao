import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { NuitModel } from "../models/nuit.model";
import { ConfigService } from "src/app/core/config.service";


@Injectable({
    providedIn: 'root' // just before your class
  })

export class NuitService{
   // private apiServiceUrl = environment.MRNT_API_URL;
   
   private readonly nuitResourceUrl = '/nuit';
   private readonly url: string;

    constructor(
        private config: ConfigService,
        private http: HttpClient
    ) {
        this.url = this.config.getUrl(this.nuitResourceUrl);

    }

    public getNuit(nuit): Observable<NuitModel[]>{
        return this.http.get<NuitModel[]>(`${this.url}/${nuit}`);
    }




}
