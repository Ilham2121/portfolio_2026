import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '2rem',
            textAlign: 'center',
            fontFamily: 'Onest, sans-serif',
            background: '#ffffff',
            color: '#111111',
          }}
        >
          <div style={{ maxWidth: '28rem', display: 'grid', gap: '1rem', justifyItems: 'center' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Something went wrong</h1>
            <p style={{ fontSize: '0.9375rem', color: '#555555', lineHeight: 1.5 }}>
              An unexpected error occurred while rendering this page.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '9999px',
                background: '#0a0a0a',
                color: '#ffffff',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
