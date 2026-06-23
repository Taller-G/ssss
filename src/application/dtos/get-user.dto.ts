export interface GetUserInputDto {
  userId: string;
}

export interface GetUserOutputDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}