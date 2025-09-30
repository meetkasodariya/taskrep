import Express from "express";
import Task from "../model/tasks.js";
import Project from "../model/Projects.js";
export const create_Task = async (req, res) => {
    try{
        const { title, project_id, due_date, description } = req.body;
        if (!title || !project_id || !due_date || !description) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const project = await Project.findById(project_id);
        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }
        const newTask = new Task({ title, project_id, due_date, description });
        const savedTask = await newTask.save();
        res.status(201).json(savedTask,{message:"Task created successfully"});
    }
    catch(error){
        res.error(404).json({message:error.message})
        res.status(500).json({ message: "Server Error" });
    } 
}
export const List_tasks = async (req, res) => {
    try{
        const tasks = await Task.find().populate('project_id', 'name');
        res.status(200).json(tasks);
    }catch(error){
        res.error(404).json({message:error.message})
        res.status(500).json({ message: "Server Error" });
    }
}
export const Edit_Task = async (req, res) => {
    try{
        const { id } = req.params;
        const { title, project_id, due_date, description } = req.body;
        const project = await Project.findById(project_id);
        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }
         const updatedTask = await Task.findByIdAndUpdate(
            id,
            { title, project_id, due_date, description, updated_at: Date.now() },
            { new: true }
        );
        if (!updatedTask) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json(updatedTask,{message:"Task updated successfully"});

    }catch(error){
        res.error(404).json({message:error.message})
        res.status(500).json({ message: "Server Error" });
    }
}
export const Delete_Task = async (req, res) => {
    try{
       const { id } = req.params;
        const deletedTask = await Task.findByIdAndDelete(id);
        if (!deletedTask) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task deleted successfully" });
    }catch(error){
        res.error(404).json({message:error.message})
        res.status(500).json({ message: "Server Error" });
    }
}