// List Response - Dynamic handler name pattern
// Example: { users: User[], total: 100 }
export type ListResponse<T, K extends string = string> = {
  [key in K]: T[];
} & {
  total?: number;
  limit?: number;
};

// Infinite/Paginated Response - Token-based pagination
// Example: { users: User[], nextPageToken: "abc123", total: 100 }
export type PaginatedResponse<T, K extends string = string> = {
  [key in K]: T[];
} & {
  nextPageToken?: string | number;
  total?: number;
  limit?: number;
};

// Offset-based pagination response
// Example: { users: User[], offset: 0, limit: 20, total: 100 }
export type OffsetPaginatedResponse<T, K extends string = string> = {
  [key in K]: T[];
} & {
  offset: number;
  limit: number;
  total: number;
};

// Page-based pagination response
// Example: { users: User[], page: 1, limit: 20, total: 100, totalPages: 5 }
export type PagePaginatedResponse<T, K extends string = string> = {
  [key in K]: T[];
} & {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

// Single Object Response
// Example: { id: 1, name: "John Doe", email: "john@example.com" }
export type SingleResponse<T> = T;

// API Error Response - Structured error
// Example: { error: { code: "AUTH_001", message: "Unauthorized", status: 401 } }
export interface ApiError {
  error: {
    code: string;
    message: string;
    detail?: string;
    status: number;
  };
}

// Pagination Parameters
export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

// Query Return Types - Standardized returns for hooks
export type QueryListReturn<T, K extends string> = {
  [key in K]: T[];
} & {
  isLoading: boolean;
  error: ApiError | null;
  isError: boolean;
};

export type QuerySingleReturn<T, K extends string> = {
  [key in K]: T | null;
} & {
  isLoading: boolean;
  error: ApiError | null;
  isError: boolean;
};

export type InfiniteQueryReturn<T, K extends string> = {
  [key in K]: T[];
} & {
  isLoading: boolean;
  error: ApiError | null;
  isError: boolean;
  fetchNextPage: () => void;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isFetching: boolean;
};
