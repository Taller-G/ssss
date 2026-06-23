export interface CreateUserInputDto {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface CreateUserOutputDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  isActive: boolean;
  createdAt: string;
}