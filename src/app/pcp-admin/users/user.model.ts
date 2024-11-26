import { BaseFilter, BaseModel, Pageable } from 'src/app/base.model';

export interface UserModel extends BaseModel {
  fullname: string;
  username: string;
  email: string;
  phone: string;
  firstLogin: boolean,
  enabled: boolean;
  validated: boolean;
  role: string;
  identificationDocument?: string;
  companyCredentials?: string;
}

export interface UserPage extends Pageable {
  content: UserModel[];
}

export interface UserFilter extends BaseFilter {
  username: string;
  fullname: string;
  provinceId: number;
  enabled: boolean;
  validated: boolean;
}

export enum UserRoles {
  ADMIN = 'Admin',
  INTERNAL_USER = 'Utilizador Interno',
  EXTERNAL_USER = 'Utilizador Externo',
}
