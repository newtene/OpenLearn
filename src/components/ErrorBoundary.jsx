import React from 'react'
import { Link } from 'react-router-dom'
import { isChunkLoadError, reloadOnceForChunkError } from '@/features/shared/chunkRecovery.js'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '', isChunkError: false, isReloading: false }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Unexpected error.',
      isChunkError: isChunkLoadError(error),
      isReloading: false,
    }
  }

  componentDidCatch(error) {
    if (isChunkLoadError(error) && reloadOnceForChunkError()) {
      this.setState({ isReloading: true })
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.state.isReloading) {
        return (
          <main className="max-w-xl mx-auto px-4 py-16 text-center">
            <div className="bg-[var(--panel)] border border-[var(--line)] rounded-xl p-8">
              <h1 className="text-lg font-semibold text-[var(--text-strong)] mb-2">
                Updating page
              </h1>
              <p className="text-sm text-[var(--muted)]">
                A newer version is available. Reloading to load the latest files.
              </p>
            </div>
          </main>
        )
      }

      return (
        <main className="max-w-xl mx-auto px-4 py-16 text-center">
          <div className="bg-[var(--panel)] border border-[var(--line)] rounded-xl p-8">
            <h1 className="text-lg font-semibold text-[var(--text-strong)] mb-2">
              {this.state.isChunkError ? 'Could not load this page' : 'Something went wrong'}
            </h1>
            <p className="text-sm text-[var(--muted)] mb-5">
              {this.state.isChunkError
                ? 'This usually happens after an update or a temporary network interruption. Reload to fetch the latest version.'
                : this.state.message}
            </p>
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
                onClick={() =>
                  this.setState({ hasError: false, message: '', isChunkError: false, isReloading: false })
                }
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
