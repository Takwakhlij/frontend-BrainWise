import React from 'react';
import { Button } from './Button';
import { AlertTriangle } from 'lucide-react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    height: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '2rem',
                    background: 'var(--color-background)'
                }}>
                    <div style={{
                        padding: '1.5rem',
                        background: 'rgba(239,68,68,0.1)',
                        borderRadius: '50%',
                        color: 'var(--color-danger)',
                        marginBottom: '1.5rem'
                    }}>
                        <AlertTriangle size={48} />
                    </div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Something went wrong</h1>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', maxWidth: '500px' }}>
                        We're sorry, but an unexpected error has occurred. Please try refreshing the page.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Button onClick={() => window.location.reload()}>Refresh Page</Button>
                        <Button variant="secondary" onClick={() => window.location.href = '/'}>Go Home</Button>
                    </div>
                    {process.env.NODE_ENV === 'development' && (
                        <details style={{ marginTop: '2rem', textAlign: 'left', background: 'var(--color-surface)', padding: '1rem', borderRadius: 'var(--radius-md)', maxWidth: '800px', overflow: 'auto' }}>
                            <summary style={{ cursor: 'pointer', marginBottom: '0.5rem' }}>Error Details</summary>
                            <pre style={{ fontSize: '0.875rem', color: 'var(--color-danger)' }}>{this.state.error && this.state.error.toString()}</pre>
                        </details>
                    )}
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
