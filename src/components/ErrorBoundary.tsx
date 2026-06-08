import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  correlationId: string | null;
};

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    correlationId: null
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {
      correlationId: createCorrelationId()
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(
      JSON.stringify({
        action: "frontend_error",
        correlationId: this.state.correlationId,
        message: error.message,
        componentStack: errorInfo.componentStack,
        timestamp: new Date().toISOString()
      })
    );
  }

  render() {
    if (!this.state.correlationId) {
      return this.props.children;
    }

    return (
      <main className="error-page">
        <section className="error-panel" role="alert">
          <p className="eyebrow">Application error</p>
          <h1>Something went wrong</h1>
          <p className="hero-lede">
            The app hit an unexpected problem. No detailed internal error information is shown on this page.
          </p>
          <p className="error-reference">Reference: {this.state.correlationId}</p>
          <button className="primary-action" type="button" onClick={() => window.location.reload()}>
            Reload
          </button>
        </section>
      </main>
    );
  }
}

function createCorrelationId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `err-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
