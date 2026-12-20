import express, { type Request, type Response } from "express";

export const userRoutes = express.Router();

type TUser = {
    id: number,
    name: string,
    email: string
}

let id = 0;
const users: TUser[] = []

userRoutes.get("/users", (req: Request, res: Response) => {
    res.send(users)
})

userRoutes.post("/users", (req: Request, res: Response) => {
    const user = req.body
    user.id = ++id;
    users.push(user)
    res.send(users)
})

userRoutes.get("/users/:id", (req: Request, res: Response) => {
    const userId = Number(req.params.id)
    const user = users.find(user => user.id === userId)

    if (user) {
        return res.send(user)
    }

    return res.send("Usuário não encontrado")
})

userRoutes.put("/users/:id", (req: Request, res: Response) => {
    const userId = Number(req.params.id)
    const user = users.find(user => user.id === userId)

    const userName = req.body.name
    const userEmail = req.body.email

    if (user) {
        user.name = userName
        user.email = userEmail
        return res.send(user)
    }
    
    return res.send("Usuário não encontrado")
})

userRoutes.delete("/users/:id", (req: Request, res: Response) => {
    const userId = Number(req.params.id)
    const userIndex = users.findIndex(user => user.id === userId)

    if (userIndex !== -1) {
        users.splice(userIndex, 1)
        return res.send(users)
    }

    return res.send("Usuário não encontrado")
})