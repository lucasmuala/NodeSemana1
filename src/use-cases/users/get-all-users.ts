import type { UsersRepository } from "@/repositories/users-repository.js"

export class GetAllUsersUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute() {
    const users = await this.usersRepository.findMany()

    return { users }
  }
}