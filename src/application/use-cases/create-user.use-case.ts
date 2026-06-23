import { User } from '@domain/entities/user.entity';
import { Email } from '@domain/value-objects/email.value-object';
import { UserId } from '@domain/value-objects/user-id.value-object';
import { UserRepositoryInterface } from '@domain/repositories/user.repository.interface';
import { UserValidationService } from '@domain/services/user-validation.service';
import { CreateUserInputDto, CreateUserOutputDto } from '../dtos/create-user.dto';
import { PasswordHasherInterface } from '../ports/password-hasher.interface';

export class CreateUserUseCase {
  constructor(
    private readonly userRepository: UserRepositoryInterface,
    private readonly userValidationService: UserValidationService,
    private readonly passwordHasher: PasswordHasherInterface,
  ) {}

  async execute(input: CreateUserInputDto): Promise<CreateUserOutputDto> {
    // Validate password
    this.userValidationService.validatePassword(input.password);

    // Create value objects
    const email = new Email(input.email);
    const userId = UserId.generate();

    // Check if email is available
    const isEmailAvailable = await this.userValidationService.isEmailAvailable(email);
    if (!isEmailAvailable) {
      throw new Error('Email is already in use');
    }

    // Hash password
    const hashedPassword = await this.passwordHasher.hash(input.password);

    // Create user entity
    const user = new User({
      id: userId,
      email,
      firstName: input.firstName,
      lastName: input.lastName,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Save user
    await this.userRepository.save(user);

    // Store password hash separately (in a real app, this would be in a separate service)
    // For this example, we're focusing on the clean architecture pattern

    // Return DTO
    return {
      id: user.id.getValue(),
      email: user.email.getValue(),
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      isActive: user.isActive,
      createdAt: user.createdAt.toISOString(),
    };
  }
}