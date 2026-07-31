import { RowDataPacket } from "mysql2";
import { pool } from "../database/pool";
import { Skill } from "../types";

function mapRow(row: RowDataPacket): Skill {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    level: row.level,
    sortOrder: row.sort_order,
  };
}

export const skillRepository = {
  async findAll(): Promise<Skill[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM skills ORDER BY sort_order ASC, name ASC"
    );
    return rows.map(mapRow);
  },
};
