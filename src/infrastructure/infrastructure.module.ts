import { NgModule } from '@angular/core';
import { UserRepository } from '@domain/repositories/user.repository';
import { IdGenerator } from '@application/ports/id-generator.port';
import { PasswordHasher } from '@application/ports/password-hasher.port';
import { InMemoryUserRepository } from './repositories/in-memory-user.repository';
import { UuidIdGeneratorService } from './services/uuid-id-generator.service';
import { BcryptPasswordHasherService } from './services/bcrypt-password-hasher.service';

@NgModule({
  providers: [
    {
      provide: UserRepository,
      useClass: InMemoryUserRepository
    },
    {
      provide: IdGenerator,
      useClass: UuidIdGeneratorService
    },
    {
      provide: PasswordHasher,
      useClass: BcryptPasswordHasherService
    }
  ]
})
export class InfrastructureModule {}