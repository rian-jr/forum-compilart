import { Request, Response, NextFunction } from "express"
import prismaClient from "../prisma/index"

export const isAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const user_id = req.user_id as any

  if (!user_id) {
    res.status(401).json({ message: "Usuário sem permissão" })
    return
  }

  const user = await prismaClient.user.findUnique({
    where: { id: Number(user_id) },
    select: { role: true }
  })

  if (!user || user.role !== "ADMIN") {
    res.status(401).json({ message: "Usuário sem permissão" })
    return
  }

  next()
}