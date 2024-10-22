import { Injectable } from '@angular/core';
import { AlertService } from '../shared/components/alert/alert.service';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  options = {
    autoClose: true,
    keepAfterRouteChange: false,
  };

  constructor(private alertService: AlertService) {}

  notify(message: string) {
    this.alertService.error(message, this.options);
  }

  warning(message: string){
    this.alertService.warn(message, this.options);
  }

  notifyNotFound(entity: string) {
    this.alertService.warn(
      `Não foi encontrado nenhum ${entity} com os filtros aplicados`,
      this.options
    );
  }

  notifySuccess(message: string) {
    this.alertService.success(
      message,this.options
    );
  }
}
