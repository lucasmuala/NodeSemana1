import type { FastifyRequest, FastifyReply } from "fastify"
import { PrismaUsersRepository } from "@/repositories/prisma/users-prisma-repository.js"
import { DeleteUserUseCase } from "@/use-cases/users/delete-user.js"
import { z } from "zod"

export async function deleteUser(request: FastifyRequest, reply: FastifyReply) {
  const paramsSchema = z.object({
    id: z.coerce.number().int().positive()
  })

  const { id } = paramsSchema.parse(request.params)

  const usersRepository = new PrismaUsersRepository()
  const useCase = new DeleteUserUseCase(usersRepository)

  await useCase.execute({ userId: id })

  return reply.status(204).send()
}