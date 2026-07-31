import { RowDataPacket } from "mysql2";
import { pool } from "../database/pool";
import { Project } from "../types";

function parseTechStack(value: unknown): string[] {
  if (Array.isArray(value)) return value as string[];
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

function mapRow(row: RowDataPacket): Project {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    description: row.description,
    techStack: parseTechStack(row.tech_stack),
    repoUrl: row.repo_url,
    liveUrl: row.live_url,
    imageUrl: row.image_url,
    featured: Boolean(row.featured),
    sortOrder: row.sort_order,
  };
}

export const projectRepository = {
  async findAll(featuredOnly = false): Promise<Project[]> {
    const where = featuredOnly ? "WHERE featured = TRUE" : "";
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM projects ${where} ORDER BY sort_order ASC, created_at DESC`
    );
    return rows.map(mapRow);
  },

  async findBySlug(slug: string): Promise<Project | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM projects WHERE slug = :slug LIMIT 1",
      { slug }
    );
    return rows.length ? mapRow(rows[0]) : null;
  },
};
