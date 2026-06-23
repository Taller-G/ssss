import { Injectable } from '@angular/core';
import { PasswordHasherInterface } from '@application/ports/password-hasher.interface';

@Injectable({
  providedIn: 'root',
})
export class BcryptPasswordHasherService implements PasswordHasherInterface {
  // In a real application, you would use the bcryptjs library
  // For this example, we'll use a simple implementation
  
  async hash(password: string): Promise<string> {
    // Simulated hashing - in production use bcryptjs
    const salt = this.generateSalt();
    return `$2b$10$${salt}${this.simpleHash(password + salt)}`;
  }

  async compare(password: string, hash: string): Promise<boolean> {
    // Extract salt from hash
    const parts = hash.split('$');
    if (parts.length < 4) {
      return false;
    }
    
    const salt = parts[3].substring(0, 22);
    const hashedPassword = await this.hash(password);
    
    // In production, use bcryptjs.compare()
    return hash === hashedPassword;
  }

  private generateSalt(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789./';
    let salt = '';
    for (let i = 0; i < 22; i++) {
      salt += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return salt;
  }

  private simpleHash(input: string): string {
    // Simple hash function for demonstration
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      const char = input.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(36);
  }
}