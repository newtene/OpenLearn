import React from 'react'
import { Link } from 'react-router-dom'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected error.' }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="max-w-xl mx-auto px-4 py-16 text-center">
          <div className="bg-[var(--panel)] border border-[var(--line)] rounded-xl p-8">
            <h1 className="text-lg font-semibold text-[var(--text-strong)] mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-[var(--muted)] mb-5">{this.state.message}</p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 min-h-[44px] rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-sm font-medium"
              >
                Reload page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="px-4 min-h-[44px] inline-flex items-center rounded-lg border border-[var(--line-strong)] bg-[var(--inset)] text-sm font-medium text-[var(--text-strong)]"
              >
                Home
              </Link>
            </div>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}
