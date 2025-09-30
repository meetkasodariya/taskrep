import express from "express";
const router = express.Router();
import { create_Task, List_tasks, Edit_Task, Delete_Task } from "../controlls/tasks.js";
router.post("/", create_Task);
router.get("/", List_tasks);
router.put("/edit/:id", Edit_Task);
router.delete("/delete/:id", Delete_Task);
export default router;
