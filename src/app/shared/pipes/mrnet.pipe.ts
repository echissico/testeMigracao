import { Pipe, PipeTransform } from '@angular/core';

export enum MrnetEnums {
  PENDING = 'Pendente',
  ACTIVE = 'Activo',
  INACTIVE = 'Inactivo',
  CANCELED = 'Cancelado',
  OPEN = 'Não submetido',
  CLOSED = 'Encerrado',
  FULL_FUNCTIONING = 'Funcionamento pleno',
  IN_REHABILITATION = 'Em reabilitação',
  UNDER_EXPANSION = 'Em ampliação',
  DEFINITIVE = 'Definitivo',
  INDEFINITELY = 'Por tempo indetermindado',
  MANAGER = 'Gestor',
  REPRESENTATIVE = 'Outros Representantes',
}

@Pipe({
  name: 'enumToString',
})
export class EnumToStringPipe implements PipeTransform {
  transform(_statusKey: string): string {
    let status: typeof MrnetEnums = MrnetEnums;
    return status[_statusKey] ? status[_statusKey] : '';
  }
}
