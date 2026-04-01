import { PrismaClient } from 'prisma/client'


// O ódigo do database será referenciado via const prisma

export const prisma = new PrismaClient()