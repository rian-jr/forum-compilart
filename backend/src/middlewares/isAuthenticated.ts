import { Request, Response, NextFunction } from "express"
import { verify } from "jsonwebtoken"

interface PayLoad {
  sub: string
}

export function isAuthenticated(req: Request, res: Response, next: NextFunction) {
  const authToken = req.headers.authorization

  if (!authToken) {
    return res.status(401).json({ error: "Usuário nao autenticado" })
  }

  const [, token] = authToken.split(" ")

  try {
    const { sub } = verify(token, process.env.JWT_SECRET!) as PayLoad

    const userId = Number(sub)
    if (!Number.isInteger(userId)) {
      return res.status(401).json({ error: "Token inválido (sub não é numérico)" })
    }

    req.user_id = userId as any // se seu req.user_id ainda estiver tipado como string, veja a dica abaixo

    return next()
  } catch (err) {
    return res.status(401).json({ error: "Token invalido" })
  }
}