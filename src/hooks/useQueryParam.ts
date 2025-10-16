import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

export function useQueryParamInt(key: string, def: number): [number, (v: number) => void] {
  const [sp, setSp] = useSearchParams()
  const raw = sp.get(key)
  const value = raw ? parseInt(raw, 10) || def : def
  const setValue = (v: number) => {
    const next = new URLSearchParams(sp)
    next.set(key, String(v))
    setSp(next, { replace: true })
  }
  return [value, setValue]
}

export function useQueryParamString(key: string, def: string): [string, (v: string) => void] {
  const [sp, setSp] = useSearchParams()
  const raw = sp.get(key)
  const value = raw ?? def
  const setValue = (v: string) => {
    const next = new URLSearchParams(sp)
    if (v) next.set(key, v); else next.delete(key)
    setSp(next, { replace: true })
  }
  return [value, setValue]
}

export function useLocalStorage(key: string, value: string) {
  useEffect(() => { try { localStorage.setItem(key, value) } catch {} }, [key, value])
}
