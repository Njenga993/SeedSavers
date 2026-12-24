import { Component } from 'react';
import type { ReactNode } from 'react';

// Shown instead of a blank screen if a page fails to download or crashes
class PageError extends Component<{ children: ReactNode; page: string }, { failedPage: string | null }> {
  state = { failedPage: null as string | null };

  static getDerivedStateFromError() {
    return { failedPage: '' };
  }

  componentDidCatch() {
    this.setState({ failedPage: this.props.page });
  }

  componentDidUpdate(prev: { page: string }) {
    if (prev.page !== this.props.page && this.state.failedPage !== null) this.setState({ failedPage: null });
  }

  render() {
    if (this.state.failedPage === null) return this.props.children;
    return (
      <div className="sn sn-wrap sn-section sn-page-wait">
        <h1>This page did not load</h1>
        <p style={{ margin: '1rem 0 2rem' }}>Check your internet connection, then try again.</p>
        <button type="button" className="sn-btn sn-btn-gold" onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    );
  }
}

export default PageError;
