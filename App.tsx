import React from 'react'
import TrackingForm from './components/TrackingForm'
import TrackingTimeline from './components/TrackingTimeline'
import { useTracking } from './store'

export default function App() {
  const { current, error } = useTracking()
  return (
    <div className="container">
      <header className="header" style={{marginBottom:'1rem'}}>
        <img src="/logo.svg" width="36" height="36" alt="logo" />
        <div className="brand">
          <span>SwiftTrack</span>
          <span className="badge">TypeScript</span>
        </div>
      </header>

      <TrackingForm />

      {error && (
        <div className="card" style={{border:'1px solid rgba(244,63,94,.3)', background:'#1b1020', marginTop:'1rem'}}>
          <div className="card-inner">
            <strong style={{color:'#fecaca'}}>Error:</strong> {error}
          </div>
        </div>
      )}

      <div style={{marginTop:'1rem'}}>
        <TrackingTimeline data={current} />
      </div>

      <footer style={{marginTop:'1.5rem', color:'var(--muted)', textAlign:'center'}}>
        Demo uses a mocked API. Replace <code>src/api/mock.ts</code> with real carrier integrations.
      </footer>
    </div>
  )
}
