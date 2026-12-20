import { type Request, type Response } from "express";

type TUser = {
    id: number,
    name: string,
    email: string
}

let id = 0;
const users: TUser[] = []

export class UsersController {
    static getAll(req: Request, res: Response) {
        res.send(users);
    }

    static getById(req: Request, res: Response) {
        const userId = Number(req.params.id)
        const user = users.find(user => user.id === userId)

        if (user) {
            return res.send(user)
        }

        return res.send("Usuário não encontrado")
    }

    static create(req: Request, res: Response) {
        const user = req.body
        user.id = ++id;
        users.push(user)
        res.send(users)
    }

    static update(req: Request, res: Response) {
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
    }

    static delete(req: Request, res: Response) {
        const userId = Number(req.params.id)
        const userIndex = users.findIndex(user => user.id === userId)

        if (userIndex !== -1) {
            users.splice(userIndex, 1)
            return res.send(users)
        }

        return res.send("Usuário não encontrado")
    }
}