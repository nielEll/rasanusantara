import { Component } from 'react'
import { supportsWebGL } from '../lib/webgl'

class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

export default function WebGLGuard({ fallback, children }) {
  if (!supportsWebGL()) return fallback
  return <SceneBoundary fallback={fallback}>{children}</SceneBoundary>
}
