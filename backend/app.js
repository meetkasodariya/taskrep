import Express from "express";
const app = Express();
import cors from "cors";
import mongoose from "mongoose";
import projectRoutes from "./router/project.js";
import taskRoutes from "./router/tasks.js";
app.use(Express.json());
app.use(cors());
const MONGO_URI = "mongodb://localhost:27017/mydatabase";
const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB connected");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};
connectDB();
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.get("/", (req, res) => {
    res.send("API is running...");
});
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});

