import { Request, Response } from "express";
import { contactService } from "../services/contactService";

export async function postContact(req: Request, res: Response) {
  const { id } = await contactService.submit(req.body);
  res.status(201).json({ received: true, id });
}
