import { useState, useEffect, useContext } from 'react'
import { checkHealth, checkDatabase } from '../services/api'
import Spinner from '../components/Spinner'
import { ToastContext } from '../App'
import '../styles/health.css'

function Health() {
  const showToast = useContext(ToastContext)

  const [healthStatus, setHealthStatus] = useState(null)
  const [dbStatus, setDbStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchStatuses = async () => {
    setLoading(true)
    
    // Fetch both statuses in parallel
    const [healthResult, dbResult] = await Promise.allSettled([
      checkHealth(),
      checkDatabase()
    ])

    // Process health check result
    if (healthResult.status === 'fulfilled') {
      setHealthStatus({
        success: true,
        data: healthResult.value
      })
    } else {
      setHealthStatus({
        success: false,
        error: healthResult.reason?.message || 'Health check failed'
      })
    }

    // Process database check result
    if (dbResult.status === 'fulfilled') {
      setDbStatus({
        success: true,
        data: dbResult.value
      })
    } else {
      setDbStatus({
        success: false,
        error: dbResult.reason?.message || 'Database check failed'
      })
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchStatuses()
  }, [])

  const handleRefresh = () => {
    fetchStatuses()
    showToast('Status refreshed', 'success')
  }

  if (loading) {
    return (
      <div className="health-page">
        <div className="loading-container">
          <Spinner size="large" />
          <p>Checking system status...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="health-page">
      <div className="page-header">
        <h1>System Health</h1>
        <button className="btn btn-primary" onClick={handleRefresh}>
          Refresh Status
        </button>
      </div>

      <div className="health-cards">
        {/* API Health Card */}
        <div className={`health-card ${healthStatus?.success ? 'success' : 'error'}`}>
          <div className="card-icon">
            {healthStatus?.success ? '✓' : '✕'}
          </div>
          <div className="card-content">
            <h2>API Health</h2>
            <p className="endpoint">/api/health</p>
            {healthStatus?.success ? (
              <div className="status-details">
                <span className="status-badge success">Healthy</span>
                {healthStatus.data?.message && (
                  <p className="message">{healthStatus.data.message}</p>
                )}
                {healthStatus.data?.timestamp && (
                  <p className="timestamp">
                    Last checked: {new Date(healthStatus.data.timestamp).toLocaleString()}
                  </p>
                )}
              </div>
            ) : (
              <div className="status-details">
                <span className="status-badge error">Unhealthy</span>
                <p className="error-message">{healthStatus?.error}</p>
              </div>
            )}
          </div>
        </div>

        {/* Database Health Card */}
        <div className={`health-card ${dbStatus?.success ? 'success' : 'error'}`}>
          <div className="card-icon">
            {dbStatus?.success ? '✓' : '✕'}
          </div>
          <div className="card-content">
            <h2>Database Connection</h2>
            <p className="endpoint">/api/db-check</p>
            {dbStatus?.success ? (
              <div className="status-details">
                <span className="status-badge success">Connected</span>
                {dbStatus.data?.message && (
                  <p className="message">{dbStatus.data.message}</p>
                )}
                {dbStatus.data?.database && (
                  <p className="db-info">Database: {dbStatus.data.database}</p>
                )}
              </div>
            ) : (
              <div className="status-details">
                <span className="status-badge error">Disconnected</span>
                <p className="error-message">{dbStatus?.error}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="system-info">
        <h3>System Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="label">API Base URL</span>
            <span className="value">{import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'}</span>
          </div>
          <div className="info-item">
            <span className="label">Frontend Version</span>
            <span className="value">1.0.0</span>
          </div>
          <div className="info-item">
            <span className="label">Last Check</span>
            <span className="value">{new Date().toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Health
