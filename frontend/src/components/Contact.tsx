import { FormEvent, useState } from "react";
import { api } from "../api";

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  function update(field: keyof typeof form) {
    return (e: { target: { value: string } }) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      await api.sendContact(form);
      setStatus("success");
      setFeedback("Mensagem enviada! Retornarei em breve.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Erro ao enviar.");
    }
  }

  return (
    <section className="section contact" id="contato">
      <div className="container contact__inner">
        <div className="contact__intro">
          <p className="section__eyebrow">Contato</p>
          <h2 className="section__title">Vamos conversar</h2>
          <p className="contact__text">
            Tem um projeto em mente ou quer trocar uma ideia? Envie uma mensagem
            e responderei assim que possível.
          </p>
        </div>

        <form className="contact__form card" onSubmit={handleSubmit}>
          <label className="field">
            <span>Nome</span>
            <input
              type="text"
              value={form.name}
              onChange={update("name")}
              required
              minLength={2}
              placeholder="Seu nome"
            />
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={update("email")}
              required
              placeholder="voce@email.com"
            />
          </label>

          <label className="field">
            <span>Mensagem</span>
            <textarea
              value={form.message}
              onChange={update("message")}
              required
              minLength={10}
              rows={5}
              placeholder="Escreva sua mensagem..."
            />
          </label>

          <button
            type="submit"
            className="btn btn--primary"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Enviando..." : "Enviar mensagem"}
          </button>

          {feedback && (
            <p
              className={`contact__feedback contact__feedback--${status}`}
              role="status"
            >
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
