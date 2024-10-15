import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ClientService {

    private readonly serouceServerUrl = environment.apiUrl;

    constructor() { }

    public url(context: string): string {
        return `${this.serouceServerUrl}${context}`;
    }
}