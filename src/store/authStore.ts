import { create } from 'zustand'
import { loginRequest } from '../services/authService'
import type { Session } from '../services/authService'

const STORAGE_KEY = 'recipe-session'

// sessionStorage is cleared when the tab closes, so a login does not last
// forever. Any script on the page can read it, so a real app would prefer an
// httpOnly cookie set by the server. See the README for the discussion.
function readSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch {
    return null
  }
}

function writeSession(session: Session | null) {
  try {
    if (session) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    else sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage can be unavailable (for example in private mode). Ignore it.
  }
}

interface AuthState {
  token: string | null
  username: string | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

const saved = readSession()

export const useAuthStore = create<AuthState>()((set) => ({
  token: saved?.token ?? null,
  username: saved?.username ?? null,

  login: async (username, password) => {
    const session = await loginRequest(username, password)
    writeSession(session)
    set({ token: session.token, username: session.username })
  },

  logout: () => {
    writeSession(null)
    set({ token: null, username: null })
  },
}))