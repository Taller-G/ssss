import { UserId } from '@domain/value-objects/user-id.value-object';
import { UserRepositoryInterface } from '@domain/repositories/user.repository.interface';
import { GetUserInputDto, GetUserOutputDto } from '../dtos/get-user.dto';

export class GetUserUseCase {
  constructor(private readonly userRepository: UserRepositoryInterface) {}

  async execute(input: GetUserInputDto): Promise<GetUserOutputDto> {
    const userId = new UserId(input.id);
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new Error('User not found');
    }

    return {
      id: user.id.getValue(),
      email: user.email.getValue(),
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      isActive: user.isActive,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }
}