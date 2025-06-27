export interface DrivingLicenseDocTypeModel {
  code: string;
  label: string;
}

export const DrivingLicenseDocTypeList: DrivingLicenseDocTypeModel[] = [
  { code: 'CC', label: 'Carta de Condução' },
  { code: 'BI', label: 'Bilhete de Identidade' },
  { code: 'BIT', label: 'Bilhete de Identidade Temporario' },
  { code: 'PM', label: 'Passaporte Moçambicana' },
  { code: 'DIRE', label: 'DIRE' },
  { code: 'DIRE_DIP', label: 'DIRE - Diplomático' },
  { code: 'NUIT', label: 'NUIT' }
];