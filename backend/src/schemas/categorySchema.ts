import { z } from "zod";

export const createCategorySchema = z.object({
    body: z.object({
        name: z.string({message: "O nome da categoria precisa ser um texto"}).min(2, {message: "O nome precisa ter pelo menos 2 caracteres"})

    })
})