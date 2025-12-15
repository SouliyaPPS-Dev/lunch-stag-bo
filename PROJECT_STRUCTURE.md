# Front - Project Structure

## Overview

This is a loyalty management back office application built with React + TypeScript frontend.

## Technology Stack

### Frontend

- **Build Tool**: Vite 6.0.7
- **Routing**: TanStack Router v1.136.8
- **State Management**: TanStack Query v5.90.10
- **UI Framework**: Material-UI v7
- **Form Management**: Tanstack Form v1 + Zod v3.24.1
- **Internationalization**: i18next v24.2.2
- **Date Handling**: Day.js v1.11.13
- **DataTable**: Material React Table V3

## Project Directory Structure

```
packages/front/
│
├── .env.development              # Development environment variables
├── .env.production               # Production environment variables
├── .gitignore                    # Git ignore rules
├── README.md                     # Project README
├── package.json                  # Node.js dependencies and scripts
├── bun.lock / yarn.lock          # Dependency lock files
├── tsconfig.json                 # TypeScript configuration
├── tsconfig.app.json             # App-specific TypeScript config
├── tsconfig.node.json            # Node-specific TypeScript config
├── vite.config.ts                # Vite build configuration
├── eslint.config.js              # ESLint configuration
├── index.html                    # HTML entry point
│
├── docs/                         # 📚 Documentation
│   ├── INDEX.md                  # Documentation index
│   ├── README.md                 # Documentation overview
│
├── public/                       # 🌐 Static Assets
│
├── src/                          # 💻 Frontend Source Code
│   ├── main.tsx                 # Application entry point
│   ├── App.tsx                  # Root App component
│   ├── App.css                  # App-level styles
│   ├── index.css                # Global styles
│   ├── vite-env.d.ts            # Vite environment types
│   ├── routeTree.gen.ts         # Auto-generated route tree
│   ├── utils.ts                 # Utility functions
│   │
│   ├── core/                    # 🎯 Core Application Configuration
│   │   ├── index.ts             # Core exports
│   │   ├── api/                 # API configuration
│   │   │   ├── index.ts
│   │   │   ├── axios.config.ts  # Axios instance configuration
│   │   │   ├── interceptors.ts  # Request/response interceptors
│   │   │   └── query-client.config.ts  # TanStack Query client setup
│   │   ├── config/              # App configuration
│   │   │   ├── index.ts
│   │   │   ├── i18n.config.ts   # Internationalization setup
│   │   │   └── theme.config.tsx # MUI theme configuration
│   │   └── router/              # Router configuration
│   │       ├── index.ts
│   │       ├── router.config.tsx  # TanStack Router setup
│   │       └── devtools.tsx     # Router devtools
│   │
│   ├── features/                # 🎨 Feature Modules (Feature-First Architecture)
│   │   ├── auth/                # Authentication feature
│   │   │   ├── index.ts         # Feature exports
│   │   │   ├── components/      # Auth-specific components
│   │   │   │   ├── index.ts
│   │   │   │   └── LoginForm.tsx
│   │   │   ├── hooks/           # Auth-specific hooks
│   │   │   │   ├── index.ts
│   │   │   │   ├── query-keys.ts  # Query key factory
│   │   │   │   ├── useLogin.ts
│   │   │   │   ├── useLogout.ts
│   │   │   │   └── useGetMe.ts
│   │   │   ├── schemas/         # Validation schemas
│   │   │   │   └── auth.schema.ts
│   │   │   ├── services/        # API service layer
│   │   │   │   └── auth.service.ts
│   │   │   └── types/           # TypeScript types
│   │   │       ├── index.ts
│   │   │       └── auth.types.ts
│   │   │
│   │   └── users/               # User management feature
│   │       ├── index.ts
│   │       ├── components/      # User-specific components
│   │       │   ├── index.ts
│   │       │   ├── UserTable.tsx
│   │       │   ├── UserCreateForm.tsx
│   │       │   └── UserUpdateForm.tsx
│   │       ├── hooks/           # User-specific hooks
│   │       │   ├── index.ts
│   │       │   ├── query-keys.ts
│   │       │   ├── useUsers.ts
│   │       │   ├── useUser.ts
│   │       │   ├── useCreateUser.ts
│   │       │   ├── useUpdateUser.ts
│   │       │   └── useDeleteUser.ts
│   │       ├── schemas/         # Validation schemas
│   │       │   └── user.schema.ts
│   │       ├── services/        # API service layer
│   │       │   └── user.service.ts
│   │       └── types/           # TypeScript types
│   │           ├── index.ts
│   │           └── user.types.ts
│   │
│   ├── routes/                  # 🛣️ File-Based Routing (TanStack Router)
│   │   ├── __root.tsx           # Root layout
│   │   ├── index.tsx            # Home page
│   │   ├── admin.tsx            # Admin layout
│   │   ├── (public)/            # Public routes group
│   │   │   └── login/           # Login page
│   │   └── admin/               # Protected admin routes
│   │       ├── dashboard/       # Dashboard page
│   │       │   └── index.tsx
│   │       └── users/           # Users management page
│   │           └── index.tsx
│   │
│   ├── shared/                  # 🔧 Shared Resources
│   │   ├── index.ts
│   │   ├── components/          # Reusable components
│   │   │   ├── index.ts
│   │   │   ├── dialog/          # Dialog context & hooks
│   │   │   │   ├── index.ts
│   │   │   │   ├── DialogContext.tsx
│   │   │   │   └── useDialog.ts
│   │   │   ├── form/            # Form components
│   │   │   │   ├── index.ts
│   │   │   │   ├── CustomTextField.tsx
│   │   │   │   └── CustomSelect.tsx
│   │   │   └── layout/          # Layout components
│   │   │       ├── index.ts
│   │   │       ├── Navbar.tsx
│   │   │       ├── Sidebar.tsx
│   │   │       ├── SidebarMenu.tsx
│   │   │       └── navigatorConfig.tsx
│   │   ├── constants/           # App-wide constants
│   │   │   ├── index.ts
│   │   │   └── api.constants.ts
│   │   ├── types/               # Shared TypeScript types
│   │   │   ├── index.ts
│   │   │   └── api.types.ts
│   │   └── utils/               # Utility functions
│   │       ├── index.ts
│   │       └── error-handler.ts
│   └── assets/                  # 🎨 Static Assets
│       ├── react.svg            # React logo
│       ├── fonts/               # Custom fonts
│       │   ├── Helvetica.ttf
│       │   └── NOTO SANS LAO DEFAGO.TTF
│       ├── icon/                # Icons
│       │   ├── kingdom.svg
│       │   └── laos.svg
│       └── locales/             # Translation files
│           ├── en/
│           │   └── translation.json
│           └── la/
│               └── translation.json
```

## Architecture Patterns

### Frontend Architecture

#### 1. Feature-First Structure

- Each feature is self-contained with its own components, hooks, services, types, and schemas
- Promotes modularity and maintainability
- Easy to locate and modify feature-specific code

#### 2. Layered Architecture within Features

```
Feature/
├── components/     # UI components
├── hooks/          # Custom React hooks (data fetching, mutations)
├── services/       # API communication layer
├── schemas/        # Validation schemas (Zod)
├── types/          # TypeScript type definitions
└── index.ts        # Public API exports
```

#### 3. Core Configuration Layer

- Centralized configuration for routing, API, theming, and i18n
- Separates infrastructure concerns from business logic

#### 4. Shared Resources

- Reusable components, utilities, types, and constants
- Prevents code duplication across features

## Key Features

### Current Features

- ✅ User authentication (login/logout)
- ✅ User management (CRUD operations)
- ✅ Role-based access control
- ✅ Multi-language support (English, Lao)
- ✅ Responsive Material-UI design
- ✅ Form validation with Zod
- ✅ Data tables with sorting, filtering, pagination
- ✅ Toast notifications
- ✅ Error handling and logging

## Code Organization Principles

### 1. Separation of Concerns

- Each layer has a single responsibility
- Clear boundaries between features and shared code

### 2. DRY (Don't Repeat Yourself)

- Shared utilities and components in `shared/` directory
- Reusable hooks and services

### 3. Type Safety

- Comprehensive TypeScript types
- Zod schemas for runtime validation

### 4. Testability

- Modular structure enables easy unit testing
- Dependency injection for mocking

## API Standards

### Response Format

```typescript
// Success Response
{
  data: T | T[],
  total?: number  // For paginated lists
}

// Error Response
{
  message: string,
  code: string,
  detail: string
}
```

### HTTP Status Codes

- `200 OK` - Successful GET, PUT, PATCH
- `201 Created` - Successful POST
- `204 No Content` - Successful DELETE
- `400 Bad Request` - Validation errors
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server errors

## Documentation References

For detailed documentation, see the `docs/` directory:

- **Quick Start**: `docs/QUICK_REFERENCE.md`
- **Architecture**: `docs/ARCHITECTURE_DIAGRAM.md`
- **API Standards**: `docs/02-api-response-standards.md`
- **TanStack Query**: `docs/03-tanstack-query-standards.md`
- **Feature Template**: `docs/FEATURE_TEMPLATE.md`
- **Migration Guide**: `docs/05-migration-guide.md`

## Contributing

When adding new features:

1. Follow the feature-first structure
2. Use the feature template in `docs/FEATURE_TEMPLATE.md`
3. Maintain consistent naming conventions
4. Add appropriate TypeScript types
5. Include validation schemas
6. Write unit tests
7. Update documentation

## Version History

- **v0.0.0** - Initial project setup with React + TypeScript + Vite
- Frontend refactoring to feature-first architecture completed

---
