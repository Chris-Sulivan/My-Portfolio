import express from "express";
import Contact from "../models/contact.model.js";
import Education from "../models/education.model.js";
import Project from "../models/project.model.js";
import authCtrl from "../controllers/auth.controller.js";
import createCrudController from "../controllers/portfolio.controller.js";

const router = express.Router();
const adminOnly = [authCtrl.requireSignin, authCtrl.requireAdmin];
const educationCtrl = createCrudController(Education, [
  "institution", "qualification", "fieldOfStudy", "startDate", "endDate", "description",
]);
const projectCtrl = createCrudController(Project, [
  "title", "description", "technologies", "link", "repository", "imageUrl",
]);
const contactCtrl = createCrudController(Contact, ["name", "email", "phone", "subject", "message", "status"]);

router.get("/api/education", educationCtrl.list);
router.post("/api/education", ...adminOnly, educationCtrl.create);
router.put("/api/education/:id", ...adminOnly, educationCtrl.update);
router.delete("/api/education/:id", ...adminOnly, educationCtrl.remove);

router.get("/api/projects", projectCtrl.list);
router.post("/api/projects", ...adminOnly, projectCtrl.create);
router.put("/api/projects/:id", ...adminOnly, projectCtrl.update);
router.delete("/api/projects/:id", ...adminOnly, projectCtrl.remove);

router.post("/api/contacts", contactCtrl.create);
router.get("/api/contacts", ...adminOnly, contactCtrl.list);
router.put("/api/contacts/:id", ...adminOnly, contactCtrl.update);
router.delete("/api/contacts/:id", ...adminOnly, contactCtrl.remove);

export default router;
