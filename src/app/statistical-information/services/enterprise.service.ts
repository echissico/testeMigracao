import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { EnterpriseModel } from "../models/enterprise.model";


@Injectable({
    providedIn: 'root' // just before your class
  })

export class EnterpriseService{
    private apiServiceUrl = environment.MRNT_API_URL;

    constructor(private http: HttpClient){ }

    public getAllEnterprise(): Observable<EnterpriseModel[]>{
        return this.http.get<EnterpriseModel[]>(`${this.apiServiceUrl}/enterprises`);
    }

}