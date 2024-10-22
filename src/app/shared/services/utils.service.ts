import { NotificationService } from './../../security/notification.service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UtilsService {
  constructor(private nofifier: NotificationService) {}

  public cleanFilter(filter: any): any {
    for (let [key, value] of Object.entries(filter)) {
      if (!value) {
        delete filter[key];
      }
    }
    return filter;
  }

  public checkFilter(filter: any): boolean {
    for (let [key, value] of Object.entries(filter)) {
      if (value) {
        return true;
      }
    }
    throw new Error('Aplique pelo menos um filtro de pesquisa');
  }

  public checkResponse(content: any[], entity: string): void {
    if (content.length <= 0) {
      this.nofifier.notifyNotFound(entity);
    }
  }

  public giveFeedack(message: string): void {
    this.nofifier.notifySuccess(message);
  }

  public showError(message: string): void {
    this.nofifier.notify(message);
  }

  public warning(message: string): void {
    this.nofifier.warning(message);
  }


}
