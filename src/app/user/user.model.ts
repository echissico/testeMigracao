import { OrganicUnitModel } from "../organic-unit-service/organic-unit-servece.model";

export interface Principal {
  name?: string;
  username?: string;
  email?: string;
  phone?: string;
  roleCode?: any;
  roleDescription?: string;
  accessLevel?: string;
  provinceId?: any;
  passwordAge?: Date;
  accessToken?: string;
  refreshToken?: string;
  profile?: ProfileModel;
  organicUnit?: OrganicUnitModel;
}

export interface UserModel extends Principal {
  id?: any;
  roleDescription?: string;
  provinceName?: string;
  enabled?: boolean;
  inactivationReason?: string;
  phone: any;
}

export interface UserRecovery extends Principal {
  email: string;
  phone: string;
}



export interface LoginRequestDTO {
  username: string;
  password: string;
}

export interface PasswordDTO {
  oldPassword: string;
  password: string;
  username: string;
}

export interface ProfileModel {
  id: number
  code: string
  description: string
  type: string
}

export interface EmployeeModel {
  fullName: string
  organicCode: string
  organicDescription: string
  nuit: number
}

// export interface OrganicUnitModel {
//   id: number
//   code: string
//   description: string
// }
