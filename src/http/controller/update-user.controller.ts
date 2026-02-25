import type { FastifyRequest, FastifyReply } from "fastify"
import { z } from "zod"
import { PrismaUsersRepository } from "@/repositories/prisma/users-prisma-repository.js"
import { UpdateUserUseCase } from "@/use-cases/users/update-user.js"

export async function updateUser(request: FastifyRequest, reply: FastifyReply) {
    const paramsSchema = z.object({
        id: z.coerce.number().int().positive()
    })

    const bodySchema = z.object({
        nome: z.string().trim().min(1).max(32).optional(),
        email: z.string().email().optional(),
        senha: z.string().min(8).max(16).optional(),
        foto: z.string().min(1).nullable().optional()
    })

    const { id } = paramsSchema.parse(request.params)
    const { nome, email, senha, foto } = bodySchema.parse(request.body)

    const usersRepository = new PrismaUsersRepository()
    const useCase = new UpdateUserUseCase(usersRepository)

    const data: any = { userId: id}

    if (nome !== undefined) data.nome = nome
    if (email !== undefined) data.email = email
    if (senha !== undefined) data.senha = senha
    if (foto !== undefined) data.foto = foto

    const { user } = await useCase.execute(data)

    return reply.status(200).send(user)
}