import type { FastifyRequest, FastifyReply } from "fastify"
import { PrismaPostsRepository } from "@/repositories/prisma/posts-prisma-repository.js"
import { GetAllPostsUseCase } from "@/use-cases/posts/get-all-posts.js"

export async function getAllPosts(_request: FastifyRequest, reply: FastifyReply) {
  const postsRepository = new PrismaPostsRepository()
  const useCase = new GetAllPostsUseCase(postsRepository)

  const { posts } = await useCase.execute()

  return reply.status(200).send(posts)
}