import type { Prisma, Post } from "@/@types/prisma/client.js"

export interface PostsRepository {
    createPost(data: Prisma.PostCreateInput): Promise<Post>
    findById(id: number): Promise<Post | null>
    findMany(): Promise<Post[]>
    delete(id: number): Promise<void>
    updatePost(id: number, data: Prisma.PostUpdateInput): Promise<Post>
    findManyByUserId(userId: number): Promise<Post[]>
}