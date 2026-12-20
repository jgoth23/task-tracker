import e, { Router } from "express";

type Task = { id: number; title: string; completed: boolean };
export const tasksRouter = Router();
const tasks: Task[] = [];
let nextId = 1;

tasksRouter.get("/", (_req, res) => {
  res.json(tasks);
});

tasksRouter.post("/", (req, res) => {
  const { title } = req.body;
})