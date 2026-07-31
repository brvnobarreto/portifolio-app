import { Request, Response } from "express";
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
  const featuredOnly = req.query.featured === "true";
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
