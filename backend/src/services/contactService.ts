import { z } from "zod";
import { HttpError } from "../middlewares/errorHandler";
import { contactRepository } from "../repositories/contactRepository";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe um nome com pelo menos 2 caracteres.")
    .max(120, "O nome deve ter até 120 caracteres."),
  email: z
    .string()
    .trim()
    .email("Informe um e-mail válido.")
    .max(180, "O e-mail deve ter até 180 caracteres."),
  message: z
    .string()
    .trim()
    .min(10, "Escreva uma mensagem com pelo menos 10 caracteres.")
    .max(2000, "A mensagem deve ter até 2000 caracteres."),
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
