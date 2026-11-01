import { type FormEvent, useState } from "react";
import { api } from "../api";
import { profile } from "../data/portfolio";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setFeedback("");
    try {
      await api.sendContact({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setStatus("success");
      setFeedback("Mensagem registrada! Obrigado pelo contato.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Não foi possível registrar a mensagem. Você também pode usar o e-mail ao lado.",
      );
    }
  }
  return (
    <section
      className="section contact"
      id="contato"
      aria-labelledby="contact-title"
    >
      <div className="container contact__grid">
        <div className="contact__intro">
          <p className="eyebrow">03 / VAMOS CONVERSAR</p>
          <h2 id="contact-title">
            O próximo projeto
            <br />
            começa com um <span>oi.</span>
          </h2>
          <p>
            Uma oportunidade, uma ideia ou uma boa conversa sobre tecnologia.
            Minha caixa de entrada está aberta.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} ↗
          </a>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
        <form
          className="contact__form"
          onSubmit={handleSubmit}
          aria-label="Mensagem de contato"
          aria-busy={status === "sending"}
        >
          <label className="field">
            <span>SEU NOME</span>
            <input
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              minLength={2}
              maxLength={120}
              placeholder="Como posso te chamar?"
            />
          </label>
          <label className="field">
            <span>SEU E-MAIL</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              maxLength={180}
              placeholder="voce@exemplo.com"
            />
          </label>
          <label className="field">
            <span>SUA MENSAGEM</span>
            <textarea
              name="message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              minLength={10}
              maxLength={2000}
              rows={3}
              placeholder="Me conta um pouco da sua ideia..."
            />
          </label>
          <button
            className="btn btn--primary"
            disabled={status === "sending"}
            type="submit"
          >
            {status === "sending" ? "Registrando..." : "Enviar mensagem ↗"}
          </button>
          <p className="contact__hint">
            Prefere escrever direto? Use o e-mail ao lado.
          </p>
          <p
            className={`contact__feedback contact__feedback--${status}`}
            role={status === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {feedback}
          </p>
        </form>
      </div>
    </section>
  );
}
