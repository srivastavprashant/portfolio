import { describe, it, expect, beforeAll } from 'vitest'

// Mock window.matchMedia for all tests
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {}, // deprecated
      removeListener: () => {}, // deprecated
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  })
})

describe('Project Setup', () => {
  it('should have Vitest configured correctly', () => {
    expect(true).toBe(true)
  })

  it('should have fast-check available', async () => {
    const fc = await import('fast-check')
    expect(fc).toBeDefined()
  })

  it('should have DOM testing library available', async () => {
    const { screen } = await import('@testing-library/dom')
    expect(screen).toBeDefined()
  })
})
