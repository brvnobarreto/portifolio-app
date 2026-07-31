import { ResultSetHeader } from "mysql2";
import { pool } from "../database/pool";
import { ContactMessageInput } from "../types";

export const contactRepository = {
  async create(input: ContactMessageInput): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO contact_messages (name, email, message)
       VALUES (:name, :email, :message)`,
      input as unknown as Record<string, string>
    );
    return result.insertId;
  },
};
