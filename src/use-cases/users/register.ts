import type { Usuario } from "@/@types/prisma/client.js"
import { prisma } from "@/libs/prisma.js"
import { hash } from "bcryptjs"
import { env } from "@/env/index.js"

interface RegisterUserUseCaseRequest {
    nome: string;
    email: string;
    senha: string;
    foto: string | null;
}

type RegisterUserUseCaseResponse = {
    user: Usuario
}

export class RegisterUserUseCase {
    async execute({
        nome,
        email,
        senha,
        foto,
    }: RegisterUserUseCaseRequest): Promise<RegisterUserUseCaseResponse> {
        const userWithSameEmailOrUsername = await prisma.usuario.findFirst({
            where: {
                OR: [
                    { email }
                ]
            }
        })
        if (userWithSameEmailOrUsername) {
            throw new Error('This email is aleready in use.')
        }
        const senhaHash = await hash(senha, env.HASH_SALT_ROUNDS)

        const user = await prisma.usuario.create({
            data: {
                nome,
                email,
                senhaHash,
                foto
            }
        })

        return { user }
    }

}