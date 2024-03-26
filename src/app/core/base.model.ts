export interface BaseModel {
  id?: number;
  // status?: number;
  // createdBy?: number;
}

export interface Pageable {
  totalPages: number;
  totalElements: number;
  last: boolean;
  size: number;
  first: boolean;
  sort: string;
  numberOfElements: number;
}

export interface BaseFilter {
  page: number;
  size: number;
  sort: string;
}
