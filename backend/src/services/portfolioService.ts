import { HttpError } from "../middlewares/errorHandler";
import { profileRepository } from "../repositories/profileRepository";
import { skillRepository } from "../repositories/skillRepository";
import { projectRepository } from "../repositories/projectRepository";
import { experienceRepository } from "../repositories/experienceRepository";

export const portfolioService = {
  async getProfile() {
    const profile = await profileRepository.find();
    if (!profile) {
      throw new HttpError(404, "Profile not found");
    }
    return profile;
  },

  getSkills() {
    return skillRepository.findAll();
  },

  getProjects(featuredOnly = false) {
    return projectRepository.findAll(featuredOnly);
  },

  async getProjectBySlug(slug: string) {
    const project = await projectRepository.findBySlug(slug);
    if (!project) {
      throw new HttpError(404, "Project not found");
    }
    return project;
  },

  getExperiences() {
    return experienceRepository.findAll();
  },
};
