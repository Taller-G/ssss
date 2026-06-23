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
  private _email: Email;
  private _firstName: string;
  private _lastName: string;
  private _isActive: boolean;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  constructor(props: UserProps) {
    this.validateFirstName(props.firstName);
    this.validateLastName(props.lastName);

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

  updateEmail(email: Email): void {
    this._email = email;
    this.updateTimestamp();
  }

  updateName(firstName: string, lastName: string): void {
    this.validateFirstName(firstName);
    this.validateLastName(lastName);
    
    this._firstName = firstName;
    this._lastName = lastName;
    this.updateTimestamp();
  }

  activate(): void {
    if (this._isActive) {
      throw new Error('User is already active');
    }
    this._isActive = true;
    this.updateTimestamp();
  }

  deactivate(): void {
    if (!this._isActive) {
      throw new Error('User is already inactive');
    }
    this._isActive = false;
    this.updateTimestamp();
  }

  private validateFirstName(firstName: string): void {
    if (!firstName || firstName.trim().length === 0) {
      throw new Error('First name cannot be empty');
    }
    if (firstName.length > 100) {
      throw new Error('First name cannot exceed 100 characters');
    }
  }

  private validateLastName(lastName: string): void {
    if (!lastName || lastName.trim().length === 0) {
      throw new Error('Last name cannot be empty');
    }
    if (lastName.length > 100) {
      throw new Error('Last name cannot exceed 100 characters');
    }
  }

  private updateTimestamp(): void {
    this._updatedAt = new Date();
  }
}