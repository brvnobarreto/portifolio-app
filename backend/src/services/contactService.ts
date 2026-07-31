import { z } from "zod";
import { HttpError } from "../middlewares/errorHandler";
import { contactRepository } from "../repositories/contactRepository";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "name must be at least 2 characters").max(120),
  email: z.string().trim().email("a valid email is required").max(180),
  message: z.string().trim().min(10, "message must be at least 10 characters").max(2000),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export const contactService = {
  async submit(payload: unknown) {
    const result = contactSchema.safeParse(payload);
    if (!result.success) {
      const message = result.error.issues.map((i) => i.message).join("; ");
      throw new HttpError(400, message);
    }

    const id = await contactRepository.create(result.data);
    return { id };
  },
};
