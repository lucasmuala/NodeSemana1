import type { Prisma, Usuario } from "@/@types/prisma/client.js"

export interface UsersRepository {
    createUser(data: Prisma.UsuarioCreateInput): Promise<Usuario>
    findByEmail(email: string): Promise<Usuario | null>
    findById(id: number): Promise<Usuario | null>
    findMany(): Promise<Usuario[]>
    delete(id: number): Promise<void>
    update(id: number, data: any): Promise<Usuario>
}