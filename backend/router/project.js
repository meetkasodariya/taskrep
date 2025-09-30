import express from "express";
import { create_Project,List_Projects,Edit_Project,Delete_Project } from "../controlls/project.js";
const router = express.Router();
router.post("/", create_Project);
router.get("/", List_Projects);
router.put("/edit/:id", Edit_Project);
router.delete("/delete/:id", Delete_Project);

export default router;