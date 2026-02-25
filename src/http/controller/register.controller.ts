import z from "zod"
import { RegisterUserUseCase } from "@/use-cases/users/register.js"
import type { FastifyReply, FastifyRequest } from "fastify"


export async function register(request: FastifyRequest, reply: FastifyReply) {
    const registerBodySchema = z.object({
        nome: z.string().trim().min(1).max(32),
        email: z.email().trim(),
        senha: z.string().min(8).max(16),
        foto: z.string().min(1).nullable()
    })

    const { nome, email, senha, foto } = registerBodySchema.parse(request.body)

    const { user } = await new RegisterUserUseCase().execute({
        nome,
        email,
        senha,
        foto
    })

    return reply.status(201).send(user)
}