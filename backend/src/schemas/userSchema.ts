import { z } from "zod";


export const createUserSchema = z.object({
    body: z.object({
        name: z.string({message: "O nome precisa ser um texto"}).min(3, ({message: "O nome precisa ter pelo menos 3 caracteres"})),
        email: z.email({message: "O email precisa ser válido"}),
        password: z.string({message: "Insira a senha"}).min(6, ({message: "A senha precisa ter pelo menos 6 caracteres"}))
        
    })
})


export const authUserSchema = z.object({
    body: z.object({
        email: z.email({message: "O email precisa ser válido"}),
        password: z.string({message: "Senha obrigatória"})
    })
})