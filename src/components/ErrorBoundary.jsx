import { Component } from 'react'
import { log } from '../lib/logger.js'

/** Catches render-time crashes anywhere below it, logs them, shows a fallback. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error) {
    return { error }
  }
  componentDidCatch(error, info) {
    log.error('React render crash: ' + error.message, {
      stack: String(error.stack || '').slice(0, 1000),
      component: info?.componentStack?.split('\n')[1]?.trim(),
    })
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24 }}>
          <div>
            <h2>Something went wrong</h2>
            <p className="muted">The error was logged. Try reloading the page.</p>
            <button className="btn btn-primary" onClick={() => location.reload()}>Reload</button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
