    import moonoose from 'mongoose';
    const { Schema } = moonoose;
    const projectSchema = new Schema({
       name: { type: String, required: true },
       price:{ type: Number, required: true },
       due_date:{ type: Date, required: true },
       description:{ type: String, required: true },
       created_at: { type: Date, default: Date.now },
       updated_at: { type: Date, default: Date.now }
    });
    const Project = moonoose.model('Project', projectSchema);
    export default Project;