import type { Prisma } from '@/@types/prisma/client.js'
import type { UsersRepository } from '../users-repository.js'
import { prisma } from '@/libs/prisma.js'

export class PrismaUsersRepository implements UsersRepository {
    async createUser(data: Prisma.UsuarioCreateInput) {
        return await prisma.usuario.create({ data })
    }
    async findByEmail(email: string) {
        return await prisma.usuario.findFirst({
            where: { email },
        })
    }
    async findMany() {
        return prisma.usuario.findMany({
            orderBy: { id: "asc"}
        })
    }
    async findById(id: number) {
        return prisma.usuario.findUnique({
            where: { id }
        })
    }
    async delete(id: number) {
        await prisma.usuario.delete({
            where: { id }
        })
    }
    async update(id: number, data: any) {
        return prisma.usuario.update({
            where: { id },
            data
        })
    }
}