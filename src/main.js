import express, { request, response } from "express";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

const prisma = new PrismaClient();

const app = express();
app.use(express.json());
dotenv.config();

const PORT = process.env.PORT;

app.post("/", async (request, response) => {
    const { email, password } = request.body

    const user = await prisma.user.create({
        data: {
            email: email,
            password: password
        }
    })

    return response.status(201).json(user, {message: "Usuario cadastrado com sucesso!"})
})

app.get("/", async (request, response) => {

    const user = await prisma.user.findMany()

    return response.status(200).json(user, {message: "Usuarios listados com sucesso!"})
})

app.put("/:id", async (request, response) => {
    const { email, password } = request.body

    const user = await prisma.user.update({
        where: {
            id: request.params.id
        },
        data: {
            email: email,
            password: password
        }
    })

    return response.status(200).json(user, {message: "Usuarios atualizados com sucesso!"})
})

app.delete("/:id", async (request, response) => {
const { email, password } = request.body

    const user = await prisma.user.delete({
        where: {
            id: request.params.id
        },
    })

    return response.status(200).json(user, {message: "Usuarios atualizados com sucesso!"})
})

app.listen(PORT, () => {
  console.log(`Servidor iniciado com sucesso na porta ${PORT}`);
});
