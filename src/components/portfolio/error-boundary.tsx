"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 bg-red-50 text-red-900 rounded-xl m-4 font-mono text-sm border border-red-200">
          <h2 className="text-lg font-bold mb-2">Rendering Error in Component:</h2>
          <p className="mb-4 font-bold">{this.state.error?.toString()}</p>
          <pre className="bg-red-100 p-4 rounded overflow-auto max-h-60 text-xs">
            {this.state.error?.stack}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}
export default ErrorBoundary;
