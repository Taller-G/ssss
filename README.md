# NuevasOSS

A production-ready Angular application built with Clean Architecture principles, Angular Material, TypeScript, and Docker.

## Overview

NuevasOSS is a modern web application that demonstrates best practices in software architecture and development. It follows Clean Architecture principles to ensure a maintainable, testable, and scalable codebase.

## Tech Stack

- **Frontend Framework**: Angular 17+
- **UI Library**: Angular Material
- **Language**: TypeScript
- **Styling**: CSS
- **Containerization**: Docker
- **Web Server**: Nginx (for production)

## Architecture

This project follows Clean Architecture principles with four distinct layers:

### 1. Domain Layer (`src/domain/`)
- **Purpose**: Contains the core business logic and rules
- **Components**:
  - Entities (e.g., User)
  - Value Objects (e.g., Email, UserId)
  - Domain Services (e.g., UserValidationService)
  - Repository Interfaces
- **Dependencies**: None (pure business logic)

### 2. Application Layer (`src/application/`)
- **Purpose**: Orchestrates the flow of data and coordinates domain objects
- **Components**:
  - Use Cases (e.g., CreateUserUseCase, GetUserUseCase)
  - DTOs (Data Transfer Objects)
  - Port Interfaces (e.g., IdGenerator, PasswordHasher)
- **Dependencies**: Domain layer only

### 3. Infrastructure Layer (`src/infrastructure/`)
- **Purpose**: Implements technical details and external integrations
- **Components**:
  - Repository Implementations (e.g., InMemoryUserRepository)
  - External Service Adapters (e.g., UuidIdGeneratorService)
  - Third-party integrations
- **Dependencies**: Domain and Application layers

### 4. Interfaces Layer (`src/interfaces/`)
- **Purpose**: Handles user interactions and external API endpoints
- **Components**:
  - Angular Components
  - Route Configurations
  - App Configuration
- **Dependencies**: Application layer only

## Project Structure

```
nuevasoss/
├── src/
│   ├── domain/              # Core business logic
│   │   ├── entities/        # Business entities
│   │   ├── value-objects/   # Value objects
│   │   ├── repositories/    # Repository interfaces
│   │   └── services/        # Domain services
│   ├── application/         # Use cases and application logic
│   │   ├── use-cases/       # Application use cases
│   │   ├── dtos/           # Data transfer objects
│   │   └── ports/          # Port interfaces
│   ├── infrastructure/      # External dependencies
│   │   ├── repositories/    # Repository implementations
│   │   └── services/        # Infrastructure services
│   └── interfaces/          # User interface
│       ├── app/            # App configuration
│       └── components/     # Angular components
├── angular.json            # Angular configuration
├── package.json            # Node dependencies
├── tsconfig.json          # TypeScript configuration
├── Dockerfile             # Docker configuration
├── docker-compose.yml     # Docker Compose configuration
└── nginx.conf             # Nginx configuration
```

## Features

- User management system with CRUD operations
- Clean Architecture implementation
- Material Design UI with Angular Material
- TypeScript for type safety
- Docker containerization for easy deployment
- Production-ready Nginx configuration

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for containerized deployment)
- Angular CLI (optional, for development)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nuevasoss
```

2. Install dependencies:
```bash
npm install
```

## Development

Run the development server:
```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Building

Build the project for production:
```bash
npm run build:prod
```

The build artifacts will be stored in the `dist/` directory.

## Docker Deployment

1. Build the Docker image:
```bash
docker-compose build
```

2. Run the container:
```bash
docker-compose up -d
```

The application will be available at `http://localhost:8080/`.

## Testing

Run unit tests:
```bash
npm test
```

Run end-to-end tests:
```bash
npm run e2e
```

## Linting and Formatting

Run ESLint:
```bash
npm run lint
```

Format code with Prettier:
```bash
npm run format
```

Check formatting:
```bash
npm run format:check
```

## Clean Architecture Benefits

1. **Independence**: Business logic is independent of frameworks, databases, and external agencies
2. **Testability**: Business rules can be tested without UI, database, or external dependencies
3. **Flexibility**: Easy to change frameworks or databases without affecting business logic
4. **Maintainability**: Clear separation of concerns makes the code easier to understand and modify

## Contributing

1. Follow the existing Clean Architecture patterns
2. Place code in the appropriate layer
3. Ensure all tests pass
4. Follow the TypeScript and Angular style guides
5. Update documentation as needed

## License

This project is licensed under the MIT License - see the LICENSE file for details.