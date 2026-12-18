import express, { type Request, type Response } from "express";

const app = express();

app.use(express.json());

let users = [
    { name: "Andre", age: 44 },
    { name: "Joao", age: 34 },
    { name: "Mario", age: 22 },
    { name: "Jose", age: 19 }
]

app.get("/", (req: Request, res: Response) => {
    res.send("Home")
})

app.get("/users", (req: Request, res: Response) => {
    res.send(users)
})

app.post("/users", (req: Request, res: Response) => {
    let user = req.body
    users.push(user)
    res.send(users)
})

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
})