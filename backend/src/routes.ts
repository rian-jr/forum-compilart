import {Router} from 'express'
import multer from 'multer'
import uploadConfig from './config/multer'
import {CreateUserController} from './controllers/user/CreateUserController'
import {validateSchema} from './middlewares/validateSchema'
import {createUserSchema, authUserSchema} from './schemas/userSchema'
import {AuthUserController} from './controllers/user/authUserController'
import { DetailUserController } from './controllers/user/DetailUserController'
import {isAuthenticated} from './middlewares/isAuthenticated'
import {isAdmin} from './middlewares/isAdmin'
import {CreateCategoryController} from './controllers/category/CreateCategoryController'
import {ListCategoriesController} from './controllers/category/ListCategoriesController'
import {createCategorySchema} from "./schemas/categorySchema"
import { CreateProblemController } from './controllers/problem/CreateProblemController'

const router = Router();
const upload = multer(uploadConfig)

//Rota user
router.post("/users", validateSchema(createUserSchema), new CreateUserController().handle) 

//Rota login
router.post("/session", validateSchema(authUserSchema), new AuthUserController().handle) 

router.get("/me", isAuthenticated, new DetailUserController().handle)

//Rota category

router.post("/category",  isAuthenticated, isAdmin, validateSchema(createCategorySchema), new CreateCategoryController().handle)

router.get("/category", isAuthenticated, new ListCategoriesController().handle)

//Rota criar problema
router.post("/problem", isAuthenticated, upload.single('file'), new CreateProblemController().handle)


export {router}