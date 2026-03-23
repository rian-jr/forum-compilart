declare global {
  namespace Express {
    interface Request {
      user_id: any
      userId: any
      // se preferir: user_id: string
    }
  }
}

export {}