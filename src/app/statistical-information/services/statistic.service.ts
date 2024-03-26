import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Observable } from "rxjs";
import { ConfigService } from "src/app/core/config.service";
import { environment } from "src/environments/environment";
import { CountriesModel } from "../models/countries.model";
import { GuestModel, RegisterGuestModel } from "../models/guest.model";
import { GuestForeignModel, GuestOvernightModel, RegisterGuestOvernightModel } from "../models/guestovernight.model";
import { OvernightModel, RegisterOvernightModel } from "../models/overnight.model";
import { RegisterRoomOccupancyModel, RoomOccupancyModel } from "../models/roomoccupancy.model";
import { StatsInformationDTO } from "../models/statistical-information.model";



@Injectable({
    providedIn: 'root' // just before your class
  })

export class StatisticService{
    private apiServiceUrl = environment.MRNT_API_URL;
    private readonly authResourceUrl = '/stats';
    private readonly url: string;

    constructor(
        private config: ConfigService,
        private http: HttpClient,
        private router: Router
    ){
        this.url = this.config.getUrl(this.authResourceUrl);
    }

    public addStatsInformation(dto: StatsInformationDTO): Observable<any> {
        return this.http.post(`${this.url}/addStatsInformation`, dto);
    }

    public addOvernight(overnight: RegisterOvernightModel): Observable<RegisterOvernightModel>{
        return this.http.post<RegisterOvernightModel>(`${this.apiServiceUrl}/stats/addOvernightStats`, overnight);
    }

    public getOvernight(): Observable<OvernightModel[]>{
        return this.http.get<OvernightModel[]>(`${this.apiServiceUrl}/stats/allOvernightStats`);
    }

    // public addGuest(guest: RegisterGuestModel): Observable<RegisterGuestModel>{
    //     return this.http.post<RegisterGuestModel>(`${this.apiServiceUrl}/stats/addGuestStats`, guest);
    // }

    public addGuestOvernight(guestovernight: RegisterGuestOvernightModel): Observable<RegisterGuestOvernightModel>{
        return this.http.post<RegisterGuestOvernightModel>(`${this.apiServiceUrl}/stats/addGuestStats`, guestovernight);
    }

    public getGuest(): Observable<GuestModel[]>{
        return this.http.get<GuestModel[]>(`${this.apiServiceUrl}/stats/allGuestStats`);
    }

    public getGuestOvernight(): Observable<GuestOvernightModel[]>{
        return this.http.get<GuestOvernightModel[]>(`${this.apiServiceUrl}/stats/allGuestStats`);
    }

    public addRoomOccupancy(roomOccupancy: RegisterRoomOccupancyModel): Observable<any>{
        return this.http.post(`${this.url}/addRoomOccupancyStats`, roomOccupancy);
    }

    public getRoomOccupancy(): Observable<RoomOccupancyModel[]>{
        return this.http.get<RoomOccupancyModel[]>(`${this.apiServiceUrl}/stats/allRoomOccupancyStats`);
    }

    public getCountries(): Observable<CountriesModel[]>{
        return this.http.get<CountriesModel[]>(`${this.apiServiceUrl}/territories/countriess`);
    }

    public findRoomOccupancyByGroup(enterpriseGroup: string): Observable<RoomOccupancyModel[]>{
        return this.http.get<RoomOccupancyModel[]>(`${this.apiServiceUrl}/stats/roomOccupancyStatsGroup/${enterpriseGroup}`);
    }

    public findOvernightByGroup(enterpriseGroup: string): Observable<OvernightModel[]>{
        return this.http.get<OvernightModel[]>(`${this.apiServiceUrl}/stats/overnightStatsGroup/${enterpriseGroup}`);
    }

    public findGuestByGroup(enterpriseGroup: string): Observable<GuestModel[]>{
        return this.http.get<GuestModel[]>(`${this.apiServiceUrl}/stats/guestStatsGroup/${enterpriseGroup}`);
    }
    
    public getGuestForeign(): Observable<GuestForeignModel[]>{
        return this.http.get<GuestForeignModel[]>(`${this.apiServiceUrl}/stats/allForeign`);
    }

    public findRevenueByNuit(nuit: string): Observable<any[]>{
        return this.http.get<any[]>(`${this.apiServiceUrl}/stats/revenue-stats/${nuit}`);
    }

}


