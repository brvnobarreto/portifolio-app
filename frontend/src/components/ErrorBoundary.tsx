import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep the fallback free of implementation details and personal data.
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-state" role="alert">
          <p className="eyebrow">ALGO SAIU DO LUGAR</p>
          <h1>Não foi possível carregar esta página.</h1>
          <p>Atualize a página ou entre em contato pelo e-mail.</p>
          <div>
            <button type="button" onClick={() => window.location.reload()}>
              Tentar novamente
            </button>
            <a href="mailto:brunodesousa10@gmail.com">Enviar e-mail</a>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
