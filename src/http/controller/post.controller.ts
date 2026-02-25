import z from "zod"
import { CreatePostUseCase } from "@/use-cases/posts/posts.js"
import type { FastifyReply, FastifyRequest } from "fastify"


export async function createPost(request: FastifyRequest, reply: FastifyReply) {
    const createPostBodySchema = z.object({
        titulo: z.string().trim().min(1).max(100),
        conteudo: z.string().trim().min(1),
        usuarioId: z.number().int().positive()
    })

    const { titulo, conteudo, usuarioId } = createPostBodySchema.parse(request.body)

    const { post } = await new CreatePostUseCase().execute({
        titulo,
        conteudo,
        usuarioId
    })

    return reply.status(201).send(post)
}