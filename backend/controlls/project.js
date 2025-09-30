import Express from "express";
import Project from "../model/Projects.js";
export const create_Project = async (req, res) => {
    try{
        const { name, price, due_date, description } = req.body;
        if (!name || !price || !due_date || !description) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newProject = new Project({ name, price, due_date, description });
        const savedProject = await newProject.save();
        res.status(201).json(savedProject,{message:"Project created successfully"});


    }catch(error){
        res.error(404).json({message:error.message})
        res.status(500).json({ message: "Server Error" });
    }
}
export const List_Projects = async (req, res) => {
    try{
        const projects = await Project.find();
        res.status(200).json(projects);
    }catch(error){
        res.error(404).json({message:error.message})
        res.status(500).json({ message: "Server Error" });
    }
}
export const Edit_Project = async (req, res) => {
    try{
       const { id } = req.params;
         const { name, price, due_date, description } = req.body;
        const updatedProject = await Project.findByIdAndUpdate(
            id,
            { name, price, due_date, description, updated_at: Date.now() },
            { new: true }
        );
        if (!updatedProject) {
            return res.status(404).json({ message: "Project not found" });
        }
        res.status(200).json(updatedProject,{message:"Project updated successfully"});

    }catch(error){
        res.error(404).json({message:error.message})
        res.status(500).json({ message: "Server Error" });
    }
}
export const Delete_Project = async (req, res) => {
    try{
       const { id } = req.params;
        const deletedProject = await Project.findByIdAndDelete(id);
        if (!deletedProject) {
            return res.status(404).json({ message: "Project not found" });
        }
        res.status(200).json({ message: "Project deleted successfully" });
    }catch(error){
        res.error(404).json({message:error.message})
        res.status(500).json({ message: "Server Error" });
    }
}