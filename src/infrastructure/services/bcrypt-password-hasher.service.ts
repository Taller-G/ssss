import { Injectable } from '@angular/core';
import { PasswordHasher } from '@application/ports/password-hasher.port';

@Injectable()
export class BcryptPasswordHasherService implements PasswordHasher {
  // In a real implementation, you would use bcryptjs or similar library
  // For this boilerplate, we'll use a simple mock implementation
  
  async hash(password: string): Promise<string> {
    // Mock hashing - in production, use bcryptjs
    return `hashed_${password}_${Date.now()}`;
  }

  async compare(password: string, hashedPassword: string): Promise<boolean> {
    // Mock comparison - in production, use bcryptjs
    return hashedPassword.startsWith(`hashed_${password}_`);
  }
}