import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchRecipes } from './recipeService'

describe('fetchRecipes', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns the recipes from the JSON file', async () => {
    const data = [{ id: 1, title: 'Test recipe' }]
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => data }),
    )

    await expect(fetchRecipes()).resolves.toEqual(data)
  })

  it('throws a helpful error when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }))

    await expect(fetchRecipes()).rejects.toThrow('Could not load recipes (status 404).')
  })
})