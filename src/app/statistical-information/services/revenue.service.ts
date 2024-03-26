import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { CountriesModel, RegisterReveneuNationalModel, ReveneuModel } from "../models/revenue.model";
import { StatsPaymentDTO } from "../models/statistical-information.model";

@Injectable({
    providedIn: 'root' // just before your class
  })

export class RevenueService{
    private apiServiceUrl = environment.MRNT_API_URL;

    constructor(private http: HttpClient){ }

    public getAllRevenue(): Observable<ReveneuModel[]>{
        return this.http.get<ReveneuModel[]>(`${this.apiServiceUrl}/stats/all`);
    }

    // public getAllRevenue(): Observable<RegisterReveneuNationalModel[]>{
    //     return this.http.get<RegisterReveneuNationalModel[]>(`${this.apiServiceUrl}/stats/all`);
    // }

    public addRevenue(revenues: StatsPaymentDTO): Observable<any>{
        return this.http.post<StatsPaymentDTO>(`${this.apiServiceUrl}/stats/addStatsInformation`, revenues);
    }

    public getCountries(): Observable<CountriesModel[]>{
        return this.http.get<CountriesModel[]>(`${this.apiServiceUrl}/territories/countriess`);
    }

    public getRevenue(id: number): Observable<ReveneuModel[]>{
        return this.http.get<ReveneuModel[]>(`${this.apiServiceUrl}/stats/StatsInformation/${id}`);
    }

    public findRevenueByGroup(enterpriseGroup: string): Observable<ReveneuModel[]>{
        return this.http.get<ReveneuModel[]>(`${this.apiServiceUrl}/stats/revenuegroup/${enterpriseGroup}`);
    }

    // public updateRevenue(revenues: Reveneu): Observable<Reveneu>{
    //     return this.http.put<Reveneu>(`${this.apiServiceUrl}/stats/update`, revenues);
    // }

    // public deleteRevenue(revenuesid: number): Observable<void>{
    //     return this.http.delete<void>(`${this.apiServiceUrl}/stats/delete/${employeeid}`);
    // }
}
