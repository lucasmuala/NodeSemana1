import type { UsersRepository } from "@/repositories/users-repository.js"
import { hash } from "bcryptjs"
import { env } from "@/env/index.js"

interface UpdateUserUseCaseRequest {
  userId: number
  nome?: string
  email?: string
  senha?: string
  foto?: string | null
}

export class UpdateUserUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    userId,
    nome,
    email,
    senha,
    foto
  }: UpdateUserUseCaseRequest) {

    const user = await this.usersRepository.findById(userId)

    if (!user) {
      throw new Error("User not found.")
    }

    if (email && email !== user.email) {
      const emailAlreadyExists =
        await this.usersRepository.findByEmail(email)

      if (emailAlreadyExists) {
        throw new Error("Email already in use.")
      }
    }

    let senhaHash: string | undefined

    if (senha) {
      senhaHash = await hash(senha, env.HASH_SALT_ROUNDS)
    }

    const updatedUser = await this.usersRepository.update(userId, {
      nome: nome ?? user.nome,
      email: email ?? user.email,
      foto: foto ?? user.foto,
      ...(senhaHash && { senhaHash })
    })

    return { user: updatedUser }
  }
}