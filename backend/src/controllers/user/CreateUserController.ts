import {Request, Response} from "express"
import {CreateUserService} from '../../services/user/CreateUserService'

class CreateUserController{
   async handle(req: Request, res: Response){
        const {name, email, password} = req.body
        console.log({name, email, password})

        const createUserServices = new CreateUserService()

        const user = await createUserServices.execute({
          name: name,
          email: email,
          password: password
        })


         res.json({message: user})
    }
}


export {CreateUserController}