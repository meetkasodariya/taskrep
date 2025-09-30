import mongoose from "mongoose";
const { Schema } = mongoose;

const taskSchema = new Schema({
    name: { type: String, required: true },
    project_id: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    due_date: { type: Date, required: true },
    description: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }
    });
const Task = mongoose.model('Task', taskSchema);
export default Task;