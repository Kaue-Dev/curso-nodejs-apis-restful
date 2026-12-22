import { type Request, type Response } from "express";
import { getFirestore } from "firebase-admin/firestore";

type User = {
    name: string,
    email: string
}

export class UsersController {
    static async getAll(req: Request, res: Response) {
        const snapshot = await getFirestore().collection("users").get();
        const users = snapshot.docs.map(doc => {
            return {
                id: doc.id,
                ...doc.data()
            }
        })

        res.send(users);
    }

    static async getById(req: Request<{ id: string }>, res: Response) {
        const userId = req.params.id;
        const doc = await getFirestore().collection("users").doc(userId).get();

        res.send({
            id: doc.id,
            ...doc.data()
        })
    }

    static async create(req: Request, res: Response) {
        const user = req.body
        const savedUser = await getFirestore().collection("users").add(user)
        res.send(savedUser.id)
    }

    static async update(req: Request<{ id: string }>, res: Response) {
        const userId = req.params.id;
        const user = req.body as User;

        await getFirestore().collection("users").doc(userId).set({
            name: user.name,
            email: user.email
        })

        res.send("Usuário alterado com sucesso!")
    }

    static async delete(req: Request<{ id: string }>, res: Response) {
        const userId = req.params.id
        await getFirestore().collection("users").doc(userId).delete()

        res.send("Usuário deletado com sucesso!")
    }
}