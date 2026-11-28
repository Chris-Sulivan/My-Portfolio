import mongoose from "mongoose";

const EducationSchema = new mongoose.Schema(
  {
    institution: { type: String, trim: true, required: "Institution is required" },
    qualification: { type: String, trim: true, required: "Qualification is required" },
    fieldOfStudy: { type: String, trim: true, default: "" },
    startDate: { type: String, trim: true, default: "" },
    endDate: { type: String, trim: true, default: "" },
    description: { type: String, trim: true, default: "" },
  },
  { timestamps: true },
);

export default mongoose.model("Education", EducationSchema);
