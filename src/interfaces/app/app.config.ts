import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { routes } from './app.routes';
import { InfrastructureModule } from '@infrastructure/infrastructure.module';
import { UserRepository } from '@domain/repositories/user.repository';
import { UserValidationService } from '@domain/services/user-validation.service';
import { CreateUserUseCase } from '@application/use-cases/create-user.use-case';
import { GetUserUseCase } from '@application/use-cases/get-user.use-case';
import { ListUsersUseCase } from '@application/use-cases/list-users.use-case';
import { IdGenerator } from '@application/ports/id-generator.port';
import { PasswordHasher } from '@application/ports/password-hasher.port';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    importProvidersFrom(InfrastructureModule),
    {
      provide: UserValidationService,
      deps: [UserRepository],
      useFactory: (userRepo: UserRepository) => new UserValidationService(userRepo)
    },
    {
      provide: CreateUserUseCase,
      deps: [UserRepository, UserValidationService, IdGenerator, PasswordHasher],
      useFactory: (
        userRepo: UserRepository,
        validationService: UserValidationService,
        idGen: IdGenerator,
        passHasher: PasswordHasher
      ) => new CreateUserUseCase(userRepo, validationService, idGen, passHasher)
    },
    {
      provide: GetUserUseCase,
      deps: [UserRepository],
      useFactory: (userRepo: UserRepository) => new GetUserUseCase(userRepo)
    },
    {
      provide: ListUsersUseCase,
      deps: [UserRepository],
      useFactory: (userRepo: UserRepository) => new ListUsersUseCase(userRepo)
    }
  ]
};