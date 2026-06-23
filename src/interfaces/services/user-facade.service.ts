import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { CreateUserUseCase } from '@application/use-cases/create-user.use-case';
import { GetUserUseCase } from '@application/use-cases/get-user.use-case';
import { ListUsersUseCase } from '@application/use-cases/list-users.use-case';
import { UserValidationService } from '@domain/services/user-validation.service';
import { InMemoryUserRepository } from '@infrastructure/repositories/in-memory-user.repository';
import { BcryptPasswordHasherService } from '@infrastructure/services/bcrypt-password-hasher.service';
import { CreateUserInputDto, CreateUserOutputDto } from '@application/dtos/create-user.dto';
import { GetUserInputDto, GetUserOutputDto } from '@application/dtos/get-user.dto';
import { ListUsersInputDto, ListUsersOutputDto } from '@application/dtos/list-users.dto';

@Injectable({
  providedIn: 'root',
})
export class UserFacadeService {
  private createUserUseCase: CreateUserUseCase;
  private getUserUseCase: GetUserUseCase;
  private listUsersUseCase: ListUsersUseCase;

  constructor(
    private userRepository: InMemoryUserRepository,
    private passwordHasher: BcryptPasswordHasherService,
  ) {
    const userValidationService = new UserValidationService(this.userRepository);
    
    this.createUserUseCase = new CreateUserUseCase(
      this.userRepository,
      userValidationService,
      this.passwordHasher,
    );
    
    this.getUserUseCase = new GetUserUseCase(this.userRepository);
    this.listUsersUseCase = new ListUsersUseCase(this.userRepository);
  }

  createUser(input: CreateUserInputDto): Observable<CreateUserOutputDto> {
    return from(this.createUserUseCase.execute(input));
  }

  getUser(input: GetUserInputDto): Observable<GetUserOutputDto> {
    return from(this.getUserUseCase.execute(input));
  }

  listUsers(input: ListUsersInputDto): Observable<ListUsersOutputDto> {
    return from(this.listUsersUseCase.execute(input));
  }
}