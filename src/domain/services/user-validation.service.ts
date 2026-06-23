import { Email } from '../value-objects/email.value-object';
import { UserRepository } from '../repositories/user.repository';

export class UserValidationService {
  constructor(private readonly userRepository: UserRepository) {}

  async validateUniqueEmail(email: Email): Promise<void> {
    const exists = await this.userRepository.existsByEmail(email);
    if (exists) {
      throw new Error('Email already exists');
    }
  }

  validatePasswordStrength(password: string): void {
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    
    if (!/[A-Z]/.test(password)) {
      throw new Error('Password must contain at least one uppercase letter');
    }
    
    if (!/[a-z]/.test(password)) {
      throw new Error('Password must contain at least one lowercase letter');
    }
    
    if (!/[0-9]/.test(password)) {
      throw new Error('Password must contain at least one number');
    }
  }
}