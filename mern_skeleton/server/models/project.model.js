import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, required: "Project title is required" },
    description: { type: String, trim: true, required: "Description is required" },
    technologies: [{ type: String, trim: true }],
    link: { type: String, trim: true, default: "" },
    repository: { type: String, trim: true, default: "" },
    imageUrl: { type: String, trim: true, default: "" },
  },
  { timestamps: true },
);

export default mongoose.model("Project", ProjectSchema);
