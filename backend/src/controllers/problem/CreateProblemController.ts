import { Request, Response } from "express";
import {CreateProblemService} from "../../services/problems/CreatePromblemService";
class CreateProblemController {
    async handle(req: Request, res: Response) {

        const {name, description, category_id } = req.body

        if(!req.file){
           throw new Error("A imagem é obrigatória") 
        }

        const createProblem = new CreateProblemService();

        const problem = await createProblem.execute({
            name: name,
            description: description,
            category_id: parseInt(category_id),
            imageBuffer: req.file.buffer,
            imageName: req.file.originalname
        });

        res.json(problem);

    }
}

export { CreateProblemController }