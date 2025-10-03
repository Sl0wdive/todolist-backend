import { Request, Response } from "express";
import { Task } from "../models/Task";
import { Op } from "sequelize";

export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description, priority } = req.body;

    if (!title) return res.status(400).json({ message: "Title is required" });
    if (priority && (priority < 1 || priority > 10))
      return res
        .status(400)
        .json({ message: "Priority must be between 1 and 10" });

    const task = await Task.create({
      title,
      description: description || null,
      priority: priority || 1,
      userId: Number(req.userId),
    });

    res.status(201).json(task);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getTasks = async (req: Request, res: Response) => {
  try {
    const { status, search, sort } = req.query;

    let where: any = { userId: req.userId };

    if (status === "done") where.done = true;
    else if (status === "undone") where.done = false;

    if (search) {
      where.title = { [Op.like]: `%${search}%` };
    }

    const tasks = await Task.findAll({
      where,
      order: [["priority", sort === "desc" ? "DESC" : "ASC"]],
    });

    res.json(tasks);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, priority, done } = req.body;

    const task = await Task.findOne({ where: { id, userId: req.userId } });
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority !== undefined) {
      if (priority < 1 || priority > 10)
        return res.status(400).json({ message: "Priority must be 1-10" });
      task.priority = priority;
    }
    if (done !== undefined) task.done = done;

    await task.save();
    res.json(task);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ where: { id, userId: req.userId } });
    if (!task) return res.status(404).json({ message: "Task not found" });

    await task.destroy();
    res.json({ message: "Task deleted" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
