import { Pipe, PipeTransform } from '@angular/core';
import { SupplierStatus } from 'src/app/suppliers/supplier.model';
import { TenderStatuses } from 'src/app/tenders/tender.model';

@Pipe({
  name: 'statusToString'
})
export class StatusToStringPipe implements PipeTransform {

  transform(_statusKey: string): string {
    let status: typeof SupplierStatus = SupplierStatus;
    return status[_statusKey]? status[_statusKey]: '';
  }
}

@Pipe({
  name: 'statusDisplayColor'
})
export class StatusDisplayColorPipe implements PipeTransform {

  transform(status: string): string {
    return (status === 'REGULAR') ? 'success' :
           (status === 'IRREGULAR') ? 'danger' : '';
  }
}

@Pipe({
  name: 'tenderStatusToString'
})
export class TenderStatusToStringPipe implements PipeTransform {

  transform(_statusKey: string): string {
    let status: typeof TenderStatuses = TenderStatuses;
    return status[_statusKey]? status[_statusKey]: '';
  }
}
