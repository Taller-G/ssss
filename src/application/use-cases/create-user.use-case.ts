import { User } from '@domain/entities/user.entity';
import { Email } from '@domain/value-objects/email.value-object';
import { UserId } from '@domain/value-objects/user-id.value-object';
import { UserRepository } from '@domain/repositories/user.repository';
import { UserValidationService } from '@domain/services/user-validation.service';
import { CreateUserInputDto, CreateUserOutputDto } from '../dtos/create-user.dto';
import { IdGenerator } from '../ports/id-generator.port';
import { PasswordHasher } from '../ports/password-hasher.port';

export class CreateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userValidationService: UserValidationService,
    private readonly idGenerator: IdGenerator,
    private readonly passwordHasher: PasswordHasher
  ) {}

  async execute(dto: CreateUserInputDto): Promise<CreateUserOutputDto> {
    // Validate input
    const email = new Email(dto.email);
    
    // Check if email is unique
    await this.userValidationService.validateUniqueEmail(email);
    
    // Validate password strength
    this.userValidationService.validatePasswordStrength(dto.password);
    
    // Hash password
    const hashedPassword = await this.passwordHasher.hash(dto.password);
    
    // Create user entity
    const user = new User({
      id: new UserId(this.idGenerator.generate()),
      email,
      firstName: dto.firstName,
      lastName: dto.lastName,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    // Save user (password would be saved separately in a real implementation)
    await this.userRepository.save(user);
    
    // Return output DTO
    return {
      id: user.id.getValue(),
      email: user.email.getValue(),
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      isActive: user.isActive,
      createdAt: user.createdAt.toISOString()
    };
  }
}