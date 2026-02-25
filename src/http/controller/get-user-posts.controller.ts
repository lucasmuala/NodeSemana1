import type { Post } from "@/@types/prisma/client.js"
import type { PostsRepository } from "@/repositories/posts-repository.js"

interface GetUserPostsUseCaseRequest {
  userId: number
}

interface GetUserPostsUseCaseResponse {
  posts: Post[]
}

export class GetUserPostsUseCase {
  constructor(private postsRepository: PostsRepository) {}

  async execute({
    userId,
  }: GetUserPostsUseCaseRequest): Promise<GetUserPostsUseCaseResponse> {
    const posts = await this.postsRepository.findManyByUserId(userId)

    return { posts }
  }
}