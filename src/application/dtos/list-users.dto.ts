export interface ListUsersInputDto {
  page?: number;
  limit?: number;
}

export interface UserListItemDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  isActive: boolean;
  createdAt: string;
}

export interface ListUsersOutputDto {
  users: UserListItemDto[];
  total: number;
  page: number;
  limit: number;
}