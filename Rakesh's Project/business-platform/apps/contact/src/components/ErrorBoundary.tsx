import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button, EmptyState } from "anexui";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | undefined;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { error: undefined };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Contact module crashed:", error, errorInfo);
  }

  override render() {
    if (this.state.error) {
      return (
        <div className="ct-mx-10 ct-my-5">
          <EmptyState
            title="Something went wrong in the contact module"
            description={this.state.error.message}
            action={
              <Button
                variant="outline"
                onClick={() => this.setState({ error: undefined })}
              >
                Try again
              </Button>
            }
          />
        </div>
      );
    }

    return this.props.children;
  }
}
