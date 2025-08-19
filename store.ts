import { create } from 'zustand'
import type { TrackingResponse } from './types'
import { fetchTracking } from './api/mock'

interface TrackingState {
  current?: TrackingResponse
  loading: boolean
  error?: string
  history: string[]
  track: (num: string) => Promise<void>
}

export const useTracking = create<TrackingState>((set, get) => ({
  loading: false,
  history: JSON.parse(localStorage.getItem('tracking-history') || '[]'),
  async track(num: string) {
    set({ loading: true, error: undefined })
    try {
      const res = await fetchTracking(num.trim().toUpperCase())
      set({ current: res, loading: false })
      const hist = Array.from(new Set([num.trim().toUpperCase(), ...get().history])).slice(0, 10)
      set({ history: hist })
      localStorage.setItem('tracking-history', JSON.stringify(hist))
    } catch (e: any) {
      set({ error: e?.message || 'Something went wrong', loading: false })
    }
  }
}))
