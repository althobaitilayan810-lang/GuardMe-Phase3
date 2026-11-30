
import { db, anonymousSignIn, auth } from '../firebase'
import {
  collection,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore'

const STORAGE_KEY = 'guardme-friction-log'
const MAX_LOGS = 200

let signInPromise = null

async function ensureAnonymousAuth() {
  if (auth.currentUser) return auth.currentUser

  if (!signInPromise) {
    signInPromise = anonymousSignIn()
      .finally(() => {
        signInPromise = null
      })
  }

  const credential = await signInPromise
  return credential.user
}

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
    logs = logs.slice(-MAX_LOGS)

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(logs)
    )

    window.dispatchEvent(
      new CustomEvent('friction-log-updated', {
        detail: newEvent,
      })
    )

    // Save event to Firebase in the background
    ensureAnonymousAuth()
      .then((user) =>
        addDoc(collection(db, 'interaction_logs'), {
          ...newEvent,
          userId: user.uid,
          timestamp: serverTimestamp(),
          localTimestamp: newEvent.timestamp,
        })
      )
      .catch((error) => {
        console.error('Firebase logging failed:', error)
      })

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
