import { UserRepository } from '@domain/repositories/user.repository';
import { ListUsersInputDto, ListUsersOutputDto, UserListItemDto } from '../dtos/list-users.dto';

export class ListUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(dto: ListUsersInputDto): Promise<ListUsersOutputDto> {
    const page = dto.page || 1;
    const limit = dto.limit || 10;
    
    // In a real implementation, we would pass pagination to the repository
    const allUsers = await this.userRepository.findAll();
    
    // Simple pagination logic
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = allUsers.slice(startIndex, endIndex);
    
    const userDtos: UserListItemDto[] = paginatedUsers.map(user => ({
      id: user.id.getValue(),
      email: user.email.getValue(),
      fullName: user.fullName,
      isActive: user.isActive,
      createdAt: user.createdAt.toISOString()
    }));
    
    return {
      users: userDtos,
      total: allUsers.length,
      page,
      limit
    };
  }
}