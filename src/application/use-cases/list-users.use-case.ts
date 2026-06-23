import { UserRepositoryInterface } from '@domain/repositories/user.repository.interface';
import { ListUsersInputDto, ListUsersOutputDto, UserListItemDto } from '../dtos/list-users.dto';

export class ListUsersUseCase {
  constructor(private readonly userRepository: UserRepositoryInterface) {}

  async execute(input: ListUsersInputDto): Promise<ListUsersOutputDto> {
    const page = input.page || 1;
    const limit = input.limit || 10;

    // For this example, we're fetching all users and doing pagination in memory
    // In a real application, pagination should be done at the database level
    const allUsers = await this.userRepository.findAll();
    
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = allUsers.slice(startIndex, endIndex);

    const userDtos: UserListItemDto[] = paginatedUsers.map(user => ({
      id: user.id.getValue(),
      email: user.email.getValue(),
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      isActive: user.isActive,
      createdAt: user.createdAt.toISOString(),
    }));

    return {
      users: userDtos,
      total: allUsers.length,
      page,
      limit,
    };
  }
}