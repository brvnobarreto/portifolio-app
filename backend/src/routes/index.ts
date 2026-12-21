import { Router } from "express";
import { asyncHandler } from "../middlewares/asyncHandler";
import { contactRateLimit } from "../middlewares/contactRateLimit";
import { getHealth } from "../controllers/healthController";
import { postContact } from "../controllers/contactController";
import {
  getProfile,
  getSkills,
  getProjects,
  getProjectBySlug,
  getExperiences,
} from "../controllers/portfolioController";

export const router = Router();

router.get("/health", asyncHandler(getHealth));

router.get("/profile", asyncHandler(getProfile));
router.get("/skills", asyncHandler(getSkills));
router.get("/projects", asyncHandler(getProjects));
router.get("/projects/:slug", asyncHandler(getProjectBySlug));
router.get("/experiences", asyncHandler(getExperiences));

router.post("/contact", contactRateLimit, asyncHandler(postContact));
