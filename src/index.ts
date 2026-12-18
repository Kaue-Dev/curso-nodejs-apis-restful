import express, { type Request, type Response } from "express";

const app = express();

app.get("/", (req: Request, res: Response) => {
    res.send("Home")
})

app.get("/users", (req: Request, res: Response) => {
    let users = [
        {name: "Andre", age: 44},
        {name: "Joao", age: 34},
        {name: "Mario", age: 22},
        {name: "Jose", age: 19}
    ]
    res.send(users)
})

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
})