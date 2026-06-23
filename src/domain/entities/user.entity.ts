import { Email } from '../value-objects/email.value-object';
import { UserId } from '../value-objects/user-id.value-object';

export interface UserProps {
  id: UserId;
  email: Email;
  firstName: string;
  lastName: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  private readonly _id: UserId;
  private readonly _email: Email;
  private _firstName: string;
  private _lastName: string;
  private _isActive: boolean;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  constructor(props: UserProps) {
    this.validateName(props.firstName, 'firstName');
    this.validateName(props.lastName, 'lastName');

    this._id = props.id;
    this._email = props.email;
    this._firstName = props.firstName;
    this._lastName = props.lastName;
    this._isActive = props.isActive;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  get id(): UserId {
    return this._id;
  }

  get email(): Email {
    return this._email;
  }

  get firstName(): string {
    return this._firstName;
  }

  get lastName(): string {
    return this._lastName;
  }

  get fullName(): string {
    return `${this._firstName} ${this._lastName}`;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  activate(): void {
    if (this._isActive) {
      throw new Error('User is already active');
    }
    this._isActive = true;
    this._updatedAt = new Date();
  }

  deactivate(): void {
    if (!this._isActive) {
      throw new Error('User is already inactive');
    }
    this._isActive = false;
    this._updatedAt = new Date();
  }

  updateName(firstName: string, lastName: string): void {
    this.validateName(firstName, 'firstName');
    this.validateName(lastName, 'lastName');
    
    this._firstName = firstName;
    this._lastName = lastName;
    this._updatedAt = new Date();
  }

  private validateName(name: string, fieldName: string): void {
    if (!name || name.trim().length === 0) {
      throw new Error(`${fieldName} cannot be empty`);
    }
    if (name.length > 100) {
      throw new Error(`${fieldName} cannot exceed 100 characters`);
    }
  }
}