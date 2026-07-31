import { RowDataPacket } from "mysql2";
import { pool } from "../database/pool";
import { Profile } from "../types";

function mapRow(row: RowDataPacket): Profile {
  return {
    id: row.id,
    name: row.name,
    headline: row.headline,
    bio: row.bio,
    location: row.location,
    email: row.email,
    githubUrl: row.github_url,
    linkedinUrl: row.linkedin_url,
    avatarUrl: row.avatar_url,
    updatedAt: row.updated_at,
  };
}

export const profileRepository = {
  async find(): Promise<Profile | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM profile ORDER BY id ASC LIMIT 1"
    );
    return rows.length ? mapRow(rows[0]) : null;
  },
};
