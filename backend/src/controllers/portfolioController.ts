import { Request, Response } from "express";
import { HttpError } from "../middlewares/errorHandler";
import { portfolioService } from "../services/portfolioService";

export async function getProfile(_req: Request, res: Response) {
  const profile = await portfolioService.getProfile();
  res.json(profile);
}

export async function getSkills(_req: Request, res: Response) {
  const skills = await portfolioService.getSkills();
  res.json(skills);
}

export async function getProjects(req: Request, res: Response) {
  const value = req.query.featured;
  if (value !== undefined && value !== "true" && value !== "false") {
    throw new HttpError(
      400,
      "O parâmetro featured deve ser true ou false.",
    );
  }
  const featuredOnly = value === "true";
  const projects = await portfolioService.getProjects(featuredOnly);
  res.json(projects);
}

export async function getProjectBySlug(req: Request, res: Response) {
  const project = await portfolioService.getProjectBySlug(req.params.slug);
  res.json(project);
}

export async function getExperiences(_req: Request, res: Response) {
  const experiences = await portfolioService.getExperiences();
  res.json(experiences);
}
