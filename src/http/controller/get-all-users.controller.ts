import { PrismaUsersRepository } from "@/repositories/prisma/users-prisma-repository.js"
import { GetAllUsersUseCase } from "@/use-cases/users/get-all-users.js"
import type { FastifyReply, FastifyRequest } from "fastify"

export async function getAllUsers(_request: FastifyRequest, reply: FastifyReply) {
  const usersRepository = new PrismaUsersRepository()
  const useCase = new GetAllUsersUseCase(usersRepository)

  const { users } = await useCase.execute()

  return reply.status(200).send(users)
}