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
