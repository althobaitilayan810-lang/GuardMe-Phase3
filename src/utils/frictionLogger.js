
const STORAGE_KEY = 'guardme-friction-log'
const MAX_LOGS = 200

export function logFriction(event, task, details = {}) {
  try {
    let logs = []

    const savedLogs = localStorage.getItem(STORAGE_KEY)

    if (savedLogs) {
      const parsed = JSON.parse(savedLogs)
      logs = Array.isArray(parsed) ? parsed : []
    }

    const newEvent = {
      ...details,
      event,
      task,
      timestamp: new Date().toISOString(),
    }

    logs.push(newEvent)

    // Keep the latest 200 events
    logs = logs.slice(-MAX_LOGS)

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(logs)
    )

    // Notify listeners that the log has changed
    window.dispatchEvent(
      new CustomEvent('friction-log-updated', {
        detail: newEvent,
      })
    )

    return newEvent
  } catch (error) {
    console.error('Failed to save friction event:', error)
    return null
  }
}

export function getFrictionLogs() {
  try {
    const logs = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    return Array.isArray(logs) ? logs : []
  } catch {
    return []
  }
}
