import { RowDataPacket } from "mysql2";
import { pool } from "../database/pool";
import { Experience } from "../types";

function mapRow(row: RowDataPacket): Experience {
  return {
    id: row.id,
    role: row.role,
    company: row.company,
    description: row.description,
    startDate: row.start_date,
    endDate: row.end_date,
    isCurrent: Boolean(row.is_current),
    sortOrder: row.sort_order,
  };
}

export const experienceRepository = {
  async findAll(): Promise<Experience[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM experiences ORDER BY sort_order ASC, start_date DESC"
    );
    return rows.map(mapRow);
  },
};
