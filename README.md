# Nuevasoss

A production-ready Angular application built with clean architecture principles, Angular Material, TypeScript, and Docker support.

## Tech Stack

- **Frontend Framework**: Angular 17
- **UI Components**: Angular Material
- **Language**: TypeScript
- **Styling**: CSS
- **Containerization**: Docker
- **Architecture**: Clean Architecture (Domain-Driven Design)

## Clean Architecture Layers

This project follows clean architecture principles with the following layers:

### 1. Domain Layer (`src/domain/`)
- **Purpose**: Contains the core business logic and rules
- **Contents**: Entities, Value Objects, Domain Services, Repository Interfaces
- **Dependencies**: None (pure business logic)
- **Example**: `User` entity, `Email` value object, `UserRepositoryInterface`

### 2. Application Layer (`src/application/`)
- **Purpose**: Orchestrates the flow of data and implements use cases
- **Contents**: Use Cases, DTOs, Application Services, Port Interfaces
- **Dependencies**: Domain layer only
- **Example**: `CreateUserUseCase`, `UserDTO`, `PasswordHasherInterface`

### 3. Infrastructure Layer (`src/infrastructure/`)
- **Purpose**: Implements external concerns like databases and third-party services
- **Contents**: Repository implementations, External service adapters, Database clients
- **Dependencies**: Domain and Application layers
- **Example**: `InMemoryUserRepository`, `BcryptPasswordHasherService`

### 4. Interfaces Layer (`src/interfaces/`)
- **Purpose**: Handles all external communication (user interface, APIs)
- **Contents**: Angular components, Services, Routes, Controllers
- **Dependencies**: Application layer only
- **Example**: `UserListComponent`, `UserFacadeService`

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Docker (for containerization)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nuevasoss
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload if you change any source files.

### Building

Build the project for production:
```bash
npm run build:prod
```

The build artifacts will be stored in the `dist/` directory.

### Docker

Build and run with Docker:
```bash
docker-compose up --build
```

The application will be available at `http://localhost:8080/`.

### Testing

Run unit tests:
```bash
npm test
```

Run end-to-end tests:
```bash
npm run e2e
```

### Linting

Run the linter:
```bash
npm run lint
```

Format code:
```bash
npm run format
```

## Project Structure

```
nuevasoss/
├── src/
│   ├── domain/                 # Core business logic
│   │   ├── entities/          # Business entities
│   │   ├── value-objects/     # Value objects
│   │   ├── repositories/      # Repository interfaces
│   │   └── services/          # Domain services
│   ├── application/           # Application business rules
│   │   ├── use-cases/        # Use case implementations
│   │   ├── dtos/             # Data transfer objects
│   │   └── ports/            # Port interfaces
│   ├── infrastructure/        # External concerns
│   │   ├── repositories/     # Repository implementations
│   │   └── services/         # External service adapters
│   └── interfaces/           # UI and external interfaces
│       ├── components/       # Angular components
│       ├── services/         # Angular services
│       ├── modules/          # Angular modules
│       └── routes/           # Application routes
├── angular.json              # Angular configuration
├── package.json             # Node dependencies
├── tsconfig.json            # TypeScript configuration
├── Dockerfile               # Docker configuration
├── docker-compose.yml       # Docker Compose configuration
└── README.md               # This file
```

## Features

- User management (Create, Read, List users)
- Clean architecture implementation
- Responsive Material Design UI
- Docker containerization
- TypeScript strict mode
- ESLint and Prettier configuration
- Production-ready build configuration

## Architecture Benefits

1. **Separation of Concerns**: Each layer has a specific responsibility
2. **Testability**: Business logic is isolated from frameworks
3. **Flexibility**: Easy to swap implementations (e.g., database, UI framework)
4. **Maintainability**: Clear structure makes the codebase easier to understand
5. **Scalability**: New features can be added without affecting existing code

## Contributing

1. Follow the clean architecture principles
2. Ensure all tests pass
3. Run linter and formatter before committing
4. Keep commits atomic and well-described

## License

[Add your license information here]