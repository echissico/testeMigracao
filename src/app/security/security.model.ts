export interface SignupRequestPayload {
  name: string;
  username: string;
  password?: string;
  email: string;
  phone: string;
  province: string;
  provinceId: number;
  role: string;
  identificationDocument?: string;
  companyCredentials?: string;
  document?: string;
  repName: string;
  repNuit: string;
  repUsername: string;
  repEmail: string;
  repPhone: string;
  repProvince: string;
}

export interface SigninRequestPayload {
  username: string;
  password: string;
}

export interface AuthenticationResponse {
  name: string;
  username: string;
  supplierNuit: string;
  token: string;
  role: string;
  phone: string;
  email: string;
  provinceCode: string;
  provinceId: number;
  menus: Menu[];
}

export interface Menu {
  code: string;
  label: string;
  routerLink?: string;
  items: MenuItem[];
}

export interface MenuItem {
  code: string;
  label: string;
  routerLink: string;
}
