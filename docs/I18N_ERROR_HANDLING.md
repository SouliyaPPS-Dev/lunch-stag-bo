# i18n Error Handling Guide

Complete guide for implementing internationalized error messages in the application.

## Table of Contents
1. [Overview](#overview)
2. [Error Translation Keys](#error-translation-keys)
3. [Error Code Mapping](#error-code-mapping)
4. [Usage Examples](#usage-examples)
5. [Best Practices](#best-practices)

---

## Overview

The application supports fully translated error messages in both English and Lao languages. Errors from the API are automatically mapped to translation keys and displayed in the user's selected language.

### Key Features
- ✅ Automatic error code to translation key mapping
- ✅ HTTP status code translation
- ✅ Fallback to API message if translation not found
- ✅ Support for error details
- ✅ React hook for easy integration

---

## Error Translation Keys

### Structure
All error translations are under the `errors` namespace:

```json
{
  "errors": {
    "general": { ... },
    "auth": { ... },
    "validation": { ... },
    "resource": { ... },
    "user": { ... },
    "http": { ... }
  }
}
```

### Available Categories

#### 1. General Errors
```typescript
errors.general.unexpected     // "An unexpected error occurred"
errors.general.network        // "Network error. Please check your connection"
errors.general.timeout        // "Request timeout. Please try again"
errors.general.serverError    // "Server error. Please try again later"
```

#### 2. Authentication Errors
```typescript
errors.auth.unauthorized       // "Unauthorized access"
errors.auth.invalidCredentials // "Invalid email or password"
errors.auth.tokenExpired       // "Session expired. Please login again"
errors.auth.tokenInvalid       // "Invalid authentication token"
errors.auth.forbidden          // "You don't have permission..."
errors.auth.accountLocked      // "Account has been locked"
errors.auth.accountDisabled    // "Account has been disabled"
```

#### 3. Validation Errors
```typescript
errors.validation.invalidInput    // "Invalid input data"
errors.validation.missingField    // "Required field is missing"
errors.validation.invalidFormat   // "Invalid data format"
errors.validation.duplicateEntry  // "This entry already exists"
```

#### 4. Resource Errors
```typescript
errors.resource.notFound       // "Resource not found"
errors.resource.alreadyExists  // "Resource already exists"
errors.resource.conflict       // "Resource conflict occurred"
errors.resource.deleted        // "Resource has been deleted"
```

#### 5. User-Specific Errors
```typescript
errors.user.notFound       // "User not found"
errors.user.emailExists    // "Email already exists"
errors.user.createFailed   // "Failed to create user"
errors.user.updateFailed   // "Failed to update user"
errors.user.deleteFailed   // "Failed to delete user"
```

#### 6. HTTP Status Codes
```typescript
errors.http.400  // "Bad request"
errors.http.401  // "Unauthorized"
errors.http.403  // "Forbidden"
errors.http.404  // "Not found"
errors.http.409  // "Conflict"
errors.http.422  // "Unprocessable entity"
errors.http.429  // "Too many requests"
errors.http.500  // "Internal server error"
errors.http.502  // "Bad gateway"
errors.http.503  // "Service unavailable"
errors.http.504  // "Gateway timeout"
```

---

## Error Code Mapping

### API Error Structure
```typescript
interface ApiError {
  error: {
    code: string;        // e.g., "AUTH_001"
    message: string;     // Fallback message
    detail?: string;     // Additional details
    status: number;      // HTTP status code
  };
}
```

### Error Code to i18n Key Mapping

```typescript
const ERROR_CODE_MAP = {
  // Authentication
  'AUTH_001': 'errors.auth.unauthorized',
  'AUTH_002': 'errors.auth.invalidCredentials',
  'AUTH_003': 'errors.auth.tokenExpired',
  'AUTH_004': 'errors.auth.tokenInvalid',
  'AUTH_005': 'errors.auth.forbidden',
  'AUTH_006': 'errors.auth.accountLocked',
  'AUTH_007': 'errors.auth.accountDisabled',

  // Validation
  'VAL_001': 'errors.validation.invalidInput',
  'VAL_002': 'errors.validation.missingField',
  'VAL_003': 'errors.validation.invalidFormat',
  'VAL_004': 'errors.validation.duplicateEntry',

  // Resource
  'RES_001': 'errors.resource.notFound',
  'RES_002': 'errors.resource.alreadyExists',
  'RES_003': 'errors.resource.conflict',
  'RES_004': 'errors.resource.deleted',

  // User
  'USER_001': 'errors.user.notFound',
  'USER_002': 'errors.user.emailExists',
  'USER_003': 'errors.user.createFailed',
  'USER_004': 'errors.user.updateFailed',
  'USER_005': 'errors.user.deleteFailed',

  // Network
  'NET_001': 'errors.general.network',
  'NET_002': 'errors.general.timeout',
  'NET_003': 'errors.general.serverError',
};
```

---

## Usage Examples

### 1. Using the Hook in Components

```typescript
import { useTranslatedError } from '../../../shared/hooks';

function MyComponent() {
  const { translateError, getTranslatedErrorWithDetail } = useTranslatedError();
  const { data, error, isError } = useGetUsers();

  if (isError && error) {
    // Simple translation
    const message = translateError(error);
    
    // Or with detail
    const { message, detail } = getTranslatedErrorWithDetail(error);
    
    return (
      <Alert severity="error">
        <Typography>{message}</Typography>
        {detail && <Typography variant="caption">{detail}</Typography>}
      </Alert>
    );
  }

  return <div>{/* Your content */}</div>;
}
```

### 2. Using in Mutation Callbacks

```typescript
function CreateUserForm() {
  const { translateError } = useTranslatedError();
  const createMutation = useCreateUser();

  const handleSubmit = (data: CreateUserInput) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        // Show success message
        toast.success('User created successfully');
      },
      onError: (error) => {
        // Show translated error
        const message = translateError(error);
        toast.error(message);
      },
    });
  };

  return <form onSubmit={handleSubmit}>{/* Form fields */}</form>;
}
```

### 3. Displaying Error with Snackbar

```typescript
function UsersList() {
  const { translateError } = useTranslatedError();
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });
  const deleteMutation = useDeleteUser();

  const handleDelete = (id: number) => {
    deleteMutation.mutate(id, {
      onError: (error) => {
        setSnackbar({
          open: true,
          message: translateError(error),
        });
      },
    });
  };

  return (
    <>
      {/* Your list */}
      <Snackbar
        open={snackbar.open}
        message={snackbar.message}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      />
    </>
  );
}
```

### 4. Manual Translation with i18next

```typescript
import { useTranslation } from 'react-i18next';
import { translateErrorCode, translateHttpStatus } from '../shared/utils';

function MyComponent() {
  const { t } = useTranslation();

  // Translate by error code
  const message1 = translateErrorCode('AUTH_001', t);
  // Result: "Unauthorized access" (EN) or "ບໍ່ໄດ້ຮັບອະນຸຍາດເຂົ້າເຖິງ" (LA)

  // Translate by HTTP status
  const message2 = translateHttpStatus(404, t);
  // Result: "Not found" (EN) or "ບໍ່ພົບ" (LA)

  // With fallback
  const message3 = translateErrorCode('UNKNOWN_CODE', t, 'Custom fallback');
  // Result: "Custom fallback" if translation not found

  return <div>{message1}</div>;
}
```

---

## Best Practices

### ✅ DO

1. **Always use the hook in components**
   ```typescript
   const { translateError } = useTranslatedError();
   const message = translateError(error);
   ```

2. **Show error details when available**
   ```typescript
   const { message, detail } = getTranslatedErrorWithDetail(error);
   ```

3. **Use in mutation callbacks**
   ```typescript
   onError: (error) => {
     toast.error(translateError(error));
   }
   ```

4. **Provide fallback messages**
   ```typescript
   translateErrorCode(code, t, 'Something went wrong');
   ```

5. **Add new error codes to mapping**
   ```typescript
   // In error-mapping.utils.ts
   'NEW_CODE': 'errors.category.newError',
   ```

### ❌ DON'T

1. **Don't display raw API errors**
   ```typescript
   // ❌ Bad
   <Alert>{error.error.message}</Alert>
   
   // ✅ Good
   <Alert>{translateError(error)}</Alert>
   ```

2. **Don't forget to add translations**
   ```typescript
   // ❌ Bad - Only add error code
   'NEW_001': 'errors.new.error'
   
   // ✅ Good - Add to both EN and LA files
   // en/translation.json
   "errors": { "new": { "error": "New error message" } }
   // la/translation.json
   "errors": { "new": { "error": "ຂໍ້ຄວາມຜິດພາດໃໝ່" } }
   ```

3. **Don't use hardcoded error messages**
   ```typescript
   // ❌ Bad
   toast.error('User not found');
   
   // ✅ Good
   toast.error(translateError(error));
   ```

4. **Don't ignore error details**
   ```typescript
   // ❌ Bad
   const message = translateError(error);
   
   // ✅ Good
   const { message, detail } = getTranslatedErrorWithDetail(error);
   ```

---

## Adding New Error Translations

### Step 1: Add Translation Keys

**English** (`src/assets/locales/en/translation.json`):
```json
{
  "errors": {
    "product": {
      "notFound": "Product not found",
      "outOfStock": "Product is out of stock"
    }
  }
}
```

**Lao** (`src/assets/locales/la/translation.json`):
```json
{
  "errors": {
    "product": {
      "notFound": "ບໍ່ພົບສິນຄ້າ",
      "outOfStock": "ສິນຄ້າໝົດສະຕັອກ"
    }
  }
}
```

### Step 2: Add Error Code Mapping

**`src/shared/utils/error-mapping.utils.ts`**:
```typescript
export const ERROR_CODE_MAP: Record<string, string> = {
  // ... existing codes
  'PROD_001': 'errors.product.notFound',
  'PROD_002': 'errors.product.outOfStock',
};
```

### Step 3: Use in Components

```typescript
const { translateError } = useTranslatedError();
const { products, error } = useGetProducts();

if (error) {
  // Automatically translated based on error code
  return <Alert>{translateError(error)}</Alert>;
}
```

---

## Error Translation Flow

```
API Error Response
      ↓
{ error: { code: "AUTH_001", message: "...", status: 401 } }
      ↓
useTranslatedError Hook
      ↓
1. Check error code → Map to i18n key
2. If no code, check HTTP status → Map to i18n key
3. If no mapping, use API message
      ↓
i18next Translation
      ↓
Translated Message in User's Language
```

---

## Testing Error Translations

### Manual Testing
1. Switch language using LanguageSwitcher
2. Trigger an error (e.g., invalid login)
3. Verify error message is in selected language

### Test Different Error Types
```typescript
// Test authentication error
translateErrorCode('AUTH_001', t) // Should return translated message

// Test HTTP status
translateHttpStatus(404, t) // Should return "Not found" or "ບໍ່ພົບ"

// Test unknown code (fallback)
translateErrorCode('UNKNOWN', t, 'Fallback') // Should return "Fallback"
```

---

## Summary

The i18n error handling system provides:
- ✅ Automatic translation of API errors
- ✅ Support for error codes and HTTP status codes
- ✅ Fallback to API messages when translation not found
- ✅ Easy-to-use React hook
- ✅ Full English and Lao language support
- ✅ Extensible for new error types

For implementation examples, see:
- `/src/shared/hooks/useTranslatedError.ts` - Main hook
- `/src/shared/utils/error-mapping.utils.ts` - Error code mappings
- `/src/features/users/components/UsersListWithI18nErrors.example.tsx` - Usage example
