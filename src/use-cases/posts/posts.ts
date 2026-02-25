import type { Post } from "@/@types/prisma/client.js"
import { prisma } from "@/libs/prisma.js"

interface CreatePostUseCaseRequest {
    titulo: string
    conteudo: string
    usuarioId: number
}
type CreatePostUseCaseResponse = {
  post: Post
}
export class CreatePostUseCase {
  async execute({
    titulo,
    conteudo,
    usuarioId,
  }: CreatePostUseCaseRequest): Promise<CreatePostUseCaseResponse> {

    const userExists = await prisma.usuario.findUnique({
      where: { id: usuarioId }
    })

    if (!userExists) {
      throw new Error("User does not exist.")
    }

    const post = await prisma.post.create({
      data: {
        titulo,
        conteudo,
        usuario: {
          connect: { id: usuarioId }
        }
      }
    })

    return { post }
  }
}