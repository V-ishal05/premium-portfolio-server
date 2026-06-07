import mongoose from "mongoose";
import dotenv from "dotenv";
import Project from "./models/Project.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

const updateProjects = async () => {
  const projects = await Project.find();

  for (const project of projects) {
    let category = "AI";

    if (
      project.name.includes("Weather")
    ) {
      category = "Full Stack";
    }

    if (
      project.name.includes("Portfolio")
    ) {
      category = "Product Engineering";
    }

    if (
      project.name.includes("Security")
    ) {
      category = "Security";
    }

    await Project.findByIdAndUpdate(project._id, {
      category,
    });

    console.log(`Updated ${project.name}`);
  }

  console.log("Migration complete");
  process.exit();
};

updateProjects();