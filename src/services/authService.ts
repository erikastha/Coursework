// Simulated login: there is no real server, so these credentials are
// checked on the client. They are a demo account, not real secrets.
const DEMO_USERNAME = 'demo'
const DEMO_PASSWORD = 'recipe123'

const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms))

export interface Session {
  token: string
  username: string
}

export async function loginRequest(username: string, password: string): Promise<Session> {
  await delay()

  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    return { token: `demo-token-${Date.now()}`, username }
  }

  throw new Error('Incorrect username or password.')
}