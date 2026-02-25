import type { Prisma } from '@/@types/prisma/client.js'
import { prisma } from '@/libs/prisma.js'
import type { PostsRepository } from '../posts-repository.js'

export class PrismaPostsRepository implements PostsRepository {
    async createPost(data: Prisma.PostCreateInput) {
        return await prisma.post.create({ data })
    }
    async findById(id: number) {
        return await prisma.post.findUnique({
            where: { id },
        })
    }
    async findMany() {
        return prisma.post.findMany({
            include: {
            usuario: true
        },
        orderBy: { createdAt: "desc" }
        })
    }
    async delete(id: number) {
        await prisma.post.delete({
            where: { id }
        })
    }
    async updatePost(postId: number, data: { titulo?: string; conteudo?: string }) {
        return prisma.post.update({
            where: { id: postId }, data
        })
    }
    async findManyByUserId(userId: number) {
        return prisma.post.findMany({
            where: {
                usuarioId: userId,
            },
            include: {
                usuario: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        })
    }
}