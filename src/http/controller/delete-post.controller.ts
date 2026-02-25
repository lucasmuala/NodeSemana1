import type { FastifyRequest, FastifyReply } from "fastify"
import { PrismaPostsRepository } from "@/repositories/prisma/posts-prisma-repository.js"
import { DeletePostUseCase } from "@/use-cases/posts/delete-post.js"
import { z } from "zod"

export async function deletePost(request: FastifyRequest, reply: FastifyReply) {
  const paramsSchema = z.object({
    id: z.coerce.number().int().positive()
  })

  const { id } = paramsSchema.parse(request.params)

  const postsRepository = new PrismaPostsRepository()
  const useCase = new DeletePostUseCase(postsRepository)

  await useCase.execute({ postId: id })

  return reply.status(204).send()
}