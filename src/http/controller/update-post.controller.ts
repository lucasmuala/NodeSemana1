import type { FastifyReply, FastifyRequest } from "fastify"
import { z } from "zod"
import { PrismaPostsRepository } from "@/repositories/prisma/posts-prisma-repository.js"
import { UpdatePostUseCase } from "@/use-cases/posts/update-post.js"

export async function updatePost(request: FastifyRequest, reply: FastifyReply) {
  const paramsSchema = z.object({
    id: z.coerce.number().int().positive(),
  })

  const bodySchema = z.object({
    titulo: z.string().trim().min(1).max(120).optional(),
    conteudo: z.string().trim().min(1).optional(),
  })

  const { id } = paramsSchema.parse(request.params)
  const { titulo, conteudo } = bodySchema.parse(request.body)

  const postsRepository = new PrismaPostsRepository()
  const useCase = new UpdatePostUseCase(postsRepository)

  const data: any = { postId: id }

  if (titulo !== undefined) data.titulo = titulo
  if (conteudo !== undefined) data.conteudo = conteudo

  const { post } = await useCase.execute(data)

  return reply.status(200).send(post)
}