import type { PostsRepository } from "@/repositories/posts-repository.js"

interface DeletePostUseCaseRequest {
  postId: number
}

export class DeletePostUseCase {
  constructor(private postsRepository: PostsRepository) {}

  async execute({ postId }: DeletePostUseCaseRequest) {

    const post = await this.postsRepository.findById(postId)

    if (!post) {
      throw new Error("Post not found.")
    }

    await this.postsRepository.delete(postId)
  }
}