export interface PagedResponse<T> {
  items: T,
  currentPage: number,
  totalPages: number,
  pageSize: number,
  totalCount: number,
}

export interface Response<T> {
  error: string,
  isSuccess: boolean,
  value: PagedResponse<T>
}

export interface QueryParams {
  currentPage: number,
  pageSize: number
}

export interface ApiError {
  error?: {
    code: number,
    description: string,
  },
  status: number;
  title?: string;
  description?: string;
  errors?: Record<string, string[]>;
}

export type RequestResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };