import { beforeEach, describe, expect, it } from 'vitest'
import { useAuthStore } from './authStore'

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.getState().logout()
  })

  it('stores a token and username after a successful login', async () => {
    await useAuthStore.getState().login('demo', 'recipe123')

    const state = useAuthStore.getState()
    expect(state.token).not.toBeNull()
    expect(state.username).toBe('demo')
  })

  it('rejects wrong credentials and stays logged out', async () => {
    await expect(useAuthStore.getState().login('demo', 'wrong')).rejects.toThrow(
      'Incorrect username or password.',
    )

    expect(useAuthStore.getState().token).toBeNull()
  })

  it('clears the token on logout', async () => {
    await useAuthStore.getState().login('demo', 'recipe123')
    useAuthStore.getState().logout()

    expect(useAuthStore.getState().token).toBeNull()
    expect(useAuthStore.getState().username).toBeNull()
  })
})