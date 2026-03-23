import multer from 'multer';

//Usar o memoryStorage para armazenar os arquivos em memória e enviar para o Cloudinary

export default {
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 //5MB
    },
    fileFilter: (req: any, file: Express.Multer.File, cb: any ) =>{
        const allowedMimes = [
            'image/jpeg',
            'image/pjpeg',
            'image/png',
            
        ];

        if(allowedMimes.includes(file.mimetype)){
            cb(null, true);
        }else{
            cb(new Error('Formato de  arquivo inválido. Apenas JPEG e PNG são permitidos.'));
        }

    }
}