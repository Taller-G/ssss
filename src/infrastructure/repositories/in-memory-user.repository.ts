import { Injectable } from '@angular/core';
import { User } from '@domain/entities/user.entity';
import { UserId } from '@domain/value-objects/user-id.value-object';
import { Email } from '@domain/value-objects/email.value-object';
import { UserRepository } from '@domain/repositories/user.repository';

@Injectable()
export class InMemoryUserRepository implements UserRepository {
  private users: Map<string, User> = new Map();

  async findById(id: UserId): Promise<User | null> {
    return this.users.get(id.getValue()) || null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.email.equals(email)) {
        return user;
      }
    }
    return null;
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async save(user: User): Promise<void> {
    this.users.set(user.id.getValue(), user);
  }

  async delete(id: UserId): Promise<void> {
    this.users.delete(id.getValue());
  }

  async exists(id: UserId): Promise<boolean> {
    return this.users.has(id.getValue());
  }

  async existsByEmail(email: Email): Promise<boolean> {
    for (const user of this.users.values()) {
      if (user.email.equals(email)) {
        return true;
      }
    }
    return false;
  }
}