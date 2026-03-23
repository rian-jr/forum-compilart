import prismaClient from "../../prisma/index"
import cloudinary from "../../config/cloudinary"
import { Readable } from "node:stream"
import { rejects } from "node:assert"

interface CreateProblemProps{
    name: string,
    description: string,
    category_id: number,
    imageBuffer: Buffer,
    imageName: string
}
class CreateProblemService {
    async execute({name, description, category_id, imageBuffer, imageName}: CreateProblemProps) {
        const categoryExists = await prismaClient.categorie.findFirst({
            where:{
                id: category_id
            }

        })

        if(!categoryExists){
            throw new Error("Categoria inexistente")
        }

        //Enviar para o Cloudinary salvar a URL no banco de dados
        let bannerURL = "";

        try{
            const result = await new Promise<any>((resolve, reject)=>{
                const uploadStream = cloudinary.uploader.upload_stream({
                    folder: "forum-compilart",
                    resource_type: "image",
                    public_id: `${Date.now()}-${imageName.split(".")[0]}` //Gera um nome único para a imagem
                },(error, result)=>{
                    if(error) reject(error)
                    else resolve(result)})
                
            const bufferStream = Readable.from(imageBuffer)
            bufferStream.pipe(uploadStream)                 
            })

            console.log(result)


            

        }catch(err){
            console.log(err)
            throw new Error("Erro ao enviar a imagem")
        }

        // Salvar a URL da imagem e os dados no banco como um novo produto

        return "Problema criado com sucesso";
    }

}

export { CreateProblemService }