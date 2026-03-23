import { Request, Response } from 'express';
import { ListCategoriesService } from '../../services/category/ListCategoriesService';

class ListCategoriesController {
    async handle(req: Request, res: Response) {
        const listCategoriesService = new ListCategoriesService();

        try {
            const categories = await listCategoriesService.execute();
            return res.status(200).json(categories);
        } catch (error) {
            return res.status(500).json({ error: "Erro interno do servidor" });
        }
    }
}

export { ListCategoriesController }