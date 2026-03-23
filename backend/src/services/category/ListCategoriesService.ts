import prismaClient from "../../prisma";

class ListCategoriesService {
    async execute() {
        try {
            const categories = await prismaClient.categorie.findMany({
                select: {
                    id: true,
                    name: true,
                    createdAt: true,
                    updatedAt: true
                },
                orderBy: {
                    createdAt: 'desc'
                }
            });

            return categories;
        } catch (error) {
            throw new Error("Falha ao listar categorias");
        }
    }
}

export { ListCategoriesService }