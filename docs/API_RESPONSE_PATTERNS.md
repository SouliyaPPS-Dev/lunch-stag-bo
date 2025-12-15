# API Response Patterns & TanStack Query Implementation

This document outlines the standardized API response patterns and TanStack Query implementation following best practices for reusable, type-safe data fetching.

## Table of Contents
1. [API Response Types](#api-response-types)
2. [Query Hooks Patterns](#query-hooks-patterns)
3. [Mutation Hooks Patterns](#mutation-hooks-patterns)
4. [Error Handling](#error-handling)
5. [Examples](#examples)

---

## API Response Types

### 1. List Response
Used for fetching collections/arrays of data.

```typescript
// Type Definition
type ListResponse<T, K extends string = string> = {
  [key in K]: T[];
} & {
  total?: number;
  limit?: number;
};

// Example Response
{
  "users": [
    { "id": 1, "name": "John" },
    { "id": 2, "name": "Jane" }
  ],
  "total": 100
}
```

### 2. Paginated Response (Token-Based)
Used for infinite scroll with cursor/token pagination.

```typescript
// Type Definition
type PaginatedResponse<T, K extends string = string> = {
  [key in K]: T[];
} & {
  nextPageToken?: string | number;
  total?: number;
  limit?: number;
};

// Example Response
{
  "users": [...],
  "nextPageToken": "abc123",
  "total": 100,
  "limit": 20
}
```

### 3. Offset-Based Pagination
Used for traditional offset/limit pagination.

```typescript
// Type Definition
type OffsetPaginatedResponse<T, K extends string = string> = {
  [key in K]: T[];
} & {
  offset: number;
  limit: number;
  total: number;
};

// Example Response
{
  "users": [...],
  "offset": 0,
  "limit": 20,
  "total": 100
}
```

### 4. Page-Based Pagination
Used for page number pagination.

```typescript
// Type Definition
type PagePaginatedResponse<T, K extends string = string> = {
  [key in K]: T[];
} & {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

// Example Response
{
  "users": [...],
  "page": 1,
  "limit": 20,
  "total": 100,
  "totalPages": 5
}
```

### 5. Single Object Response
Used for fetching a single resource.

```typescript
// Type Definition
type SingleResponse<T> = T;

// Example Response
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

### 6. API Error Response
Standardized error structure.

```typescript
// Type Definition
interface ApiError {
  error: {
    code: string;
    message: string;
    detail?: string;
    status: number;
  };
}

// Example Response
{
  "error": {
    "code": "AUTH_001",
    "message": "Unauthorized access",
    "detail": "Invalid token",
    "status": 401
  }
}
```

---

## Query Hooks Patterns

### 1. List Query Hook

**Rules:**
- Extract array from response using handler name
- Provide default empty array: `data?.users || []`
- Cast error type: `error as ApiError | null`
- Return consistent structure

**Return Structure:**
```typescript
{
  [entityName]: T[],          // e.g., users: User[]
  isLoading: boolean,
  error: ApiError | null,
  isError: boolean
}
```

**Example Implementation:**
```typescript
export function useGetUsers(params?: PaginationParams): QueryListReturn<User, 'users'> {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: [...USERS_QUERY_KEYS.LIST, params],
    queryFn: () => usersService.getUsers(params),
  });

  return {
    users: data?.users || [],
    isLoading,
    error: error as any,
    isError,
  };
}
```

### 2. Single Object Query Hook

**Rules:**
- Use dynamic query key: `QUERY_KEYS.USERS.DETAIL(userId)`
- Return object or null: `data || null`
- Use `enabled` for conditional fetching
- Validate parameters in enabled condition

**Return Structure:**
```typescript
{
  [entityName]: T | null,     // e.g., user: User | null
  isLoading: boolean,
  error: ApiError | null,
  isError: boolean
}
```

**Example Implementation:**
```typescript
export function useGetUser(userId: number | undefined): QuerySingleReturn<User, 'user'> {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: USERS_QUERY_KEYS.DETAIL(userId!),
    queryFn: () => usersService.getUser(userId!),
    enabled: !!userId && userId > 0,
  });

  return {
    user: data || null,
    isLoading,
    error: error as any,
    isError,
  };
}
```

### 3. Infinite Query Hook (Token-Based)

**Rules:**
- Use `initialPageParam: undefined`
- Return `nextPageToken ?? undefined` in `getNextPageParam`
- Flatten pages into single array
- Token can be string, number, or undefined

**Return Structure:**
```typescript
{
  [entityName]: T[],              // Flattened array
  isLoading: boolean,
  error: ApiError | null,
  isError: boolean,
  fetchNextPage: () => void,
  hasNextPage: boolean,
  isFetchingNextPage: boolean,
  isFetching: boolean
}
```

**Example Implementation:**
```typescript
export function useGetUsersInfinite(limit: number = 20): InfiniteQueryReturn<User, 'users'> {
  const {
    data,
    isLoading,
    error,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
  } = useInfiniteQuery({
    queryKey: [...USERS_QUERY_KEYS.INFINITE, limit],
    queryFn: ({ pageParam }: { pageParam: string | number | undefined }) => 
      usersService.getUsersPaginated({ 
        limit, 
        pageToken: typeof pageParam === 'string' ? pageParam : undefined
      }),
    initialPageParam: undefined as string | number | undefined,
    getNextPageParam: (lastPage) => lastPage.nextPageToken ?? undefined,
  });

  const users = data?.pages.flatMap((page) => (page as any).users) || [];

  return {
    users,
    isLoading,
    error: error as any,
    isError,
    fetchNextPage,
    hasNextPage: hasNextPage ?? false,
    isFetchingNextPage,
    isFetching,
  };
}
```

---

## Mutation Hooks Patterns

### 1. Create Mutation

**Rules:**
- Invalidate list queries using `QUERY_KEYS.*.ALL`
- Use `onSuccess` for cache management
- Handle errors in `onError`

**Example:**
```typescript
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation<User, ApiError, CreateUserInput>({
    mutationFn: (data: CreateUserInput) => usersService.createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.ALL });
    },
    onError: (error) => {
      console.error('Failed to create user:', error);
    },
  });
}
```

### 2. Update Mutation (with Optimistic Updates)

**Rules:**
- Use `onMutate` for optimistic updates
- Cancel outgoing queries
- Snapshot previous value for rollback
- Rollback on error
- Invalidate queries in `onSettled`

**Example:**
```typescript
export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation<User, ApiError, UpdateUserVariables, { previousUser: User | undefined }>({
    mutationFn: ({ id, data }) => usersService.updateUser(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: USERS_QUERY_KEYS.DETAIL(id) });
      const previousUser = queryClient.getQueryData<User>(USERS_QUERY_KEYS.DETAIL(id));
      
      queryClient.setQueryData(USERS_QUERY_KEYS.DETAIL(id), (old: User | undefined) => {
        if (!old) return old;
        return { ...old, ...data };
      });

      return { previousUser };
    },
    onError: (_error, { id }, context) => {
      if (context?.previousUser) {
        queryClient.setQueryData(USERS_QUERY_KEYS.DETAIL(id), context.previousUser);
      }
    },
    onSettled: (_data, _error, { id }) => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.DETAIL(id) });
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.LIST });
    },
  });
}
```

### 3. Delete Mutation

**Rules:**
- Remove specific query from cache
- Invalidate list queries
- Handle errors appropriately

**Example:**
```typescript
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, number>({
    mutationFn: (id: number) => usersService.deleteUser(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: USERS_QUERY_KEYS.DETAIL(id) });
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.ALL });
    },
    onError: (error) => {
      console.error('Failed to delete user:', error);
    },
  });
}
```

---

## Error Handling

### Type Guard
```typescript
export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'error' in error &&
    typeof (error as ApiError).error === 'object' &&
    'code' in (error as ApiError).error &&
    'message' in (error as ApiError).error &&
    'status' in (error as ApiError).error
  );
}
```

### Error Utilities
```typescript
// Get error message
export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) return error.error.message;
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'An unexpected error occurred';
}

// Get error code
export function getErrorCode(error: unknown): string | undefined {
  if (isApiError(error)) return error.error.code;
  return undefined;
}

// Format error for display
export function formatError(error: unknown) {
  if (isApiError(error)) {
    return {
      message: error.error.message,
      code: error.error.code,
      status: error.error.status,
      detail: error.error.detail,
    };
  }
  return { message: getErrorMessage(error) };
}
```

---

## Query Keys Management

**Pattern:**
```typescript
export const ENTITY_QUERY_KEYS = {
  ALL: ['entity'] as const,
  LIST: ['entity', 'list'] as const,
  INFINITE: ['entity', 'infinite'] as const,
  DETAIL: (id: number) => ['entity', 'detail', id] as const,
  SEARCH: (query: string) => ['entity', 'search', query] as const,
} as const;
```

**Benefits:**
- Type-safe query keys
- Centralized key management
- Easy cache invalidation
- Prevents typos

---

## Component Usage Example

```typescript
export function UsersListExample() {
  const [selectedUserId, setSelectedUserId] = useState<number>();

  // Queries
  const { users, isLoading, error } = useGetUsers({ limit: 10 });
  const { user: selectedUser } = useGetUser(selectedUserId);

  // Mutations
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();
  const deleteMutation = useDeleteUser();

  const handleCreate = (data: CreateUserInput) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        // Handle success
      },
    });
  };

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{getErrorMessage(error)}</Alert>;

  return (
    <List>
      {users.map((user) => (
        <ListItem key={user.id}>
          <ListItemText primary={user.name} secondary={user.email} />
        </ListItem>
      ))}
    </List>
  );
}
```

---

## Best Practices

### ✅ DO
- Use typed query keys
- Extract arrays with default empty array
- Use optimistic updates for better UX
- Invalidate queries after mutations
- Use `enabled` for conditional queries
- Type error responses properly
- Flatten infinite query pages

### ❌ DON'T
- Hardcode query keys
- Return undefined for arrays (use `[]`)
- Forget to invalidate cache after mutations
- Use mutations without error handling
- Fetch without checking if ID exists
- Ignore TypeScript errors

---

## File Structure

```
src/
├── shared/
│   ├── types/
│   │   └── api.types.ts          # Shared API response types
│   └── utils/
│       └── api-error.utils.ts    # Error handling utilities
└── features/
    └── [feature]/
        ├── types/
        │   └── [feature].types.ts
        ├── services/
        │   └── [feature].service.ts
        └── hooks/
            ├── query-keys.ts
            ├── useGet[Feature]s.ts
            ├── useGet[Feature].ts
            ├── useGet[Feature]sInfinite.ts
            ├── useCreate[Feature].ts
            ├── useUpdate[Feature].ts
            ├── useDelete[Feature].ts
            └── index.ts
```

---

## Summary

This standardized approach provides:
- **Type Safety**: Full TypeScript support
- **Consistency**: Same patterns across all features
- **Reusability**: Shared types and utilities
- **Maintainability**: Easy to understand and modify
- **Performance**: Optimistic updates and proper caching
- **Developer Experience**: Clear patterns and documentation

For implementation examples, see:
- `/src/features/users/` - Complete implementation
- `/src/features/users/components/UsersList.example.tsx` - Usage example
