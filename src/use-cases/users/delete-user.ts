import type { UsersRepository } from "@/repositories/users-repository.js"

interface DeleteUserUseCaseRequest {
  userId: number
}

export class DeleteUserUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute({ userId }: DeleteUserUseCaseRequest) {

    const user = await this.usersRepository.findById(userId)

    if (!user) {
      throw new Error("User not found.")
    }

    await this.usersRepository.delete(userId)
  }
}