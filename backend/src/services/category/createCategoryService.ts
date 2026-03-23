import prismaClient from "../../prisma";


interface CreateCategoryProps{
    name: string
}

class CreateCategoryService{
    async execute({name}: CreateCategoryProps){
        try{
            const category = await prismaClient.categorie.create({
                data: {
                    name: name
                },
                select: {
                    id: true,
                    name: true,
                    createdAt: true
                }
            })

            return category;

        }catch{
            throw new Error("Falha ao criar categoria")
        }


    }
}

export {CreateCategoryService}