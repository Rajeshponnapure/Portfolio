import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[var(--bg)] px-6 text-center text-[var(--ink)]">
          <h1 className="text-2xl font-semibold tracking-tight">Something went wrong</h1>
          <p className="mt-2 max-w-md text-sm text-[var(--ink-secondary)]">
            A rendering error occurred while loading this page. Reload to restore the view.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="pressable mt-6 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-ink)]"
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
