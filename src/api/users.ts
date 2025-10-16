import { api } from './client'
import { USE_MOCKS } from './config'
import type { User, UsersResponse } from '../types'
import { generateAll, filterUsers, paginate } from '../mocks/users'

export async function fetchUsers(page: number, q?: string): Promise<UsersResponse> {
  const runMocks = async () => {
    const all = generateAll()
    const filtered = filterUsers(all, q)
    return paginate(filtered, page)
    }
  if (USE_MOCKS) return runMocks()
  try {
    const params: any = { page }
    if (q) params.q = q
    const { data } = await api.get<UsersResponse>('/users', { params })
    return data
  } catch {
    return runMocks()
  }
}

export async function fetchUser(id: string): Promise<{ data: User }> {
  if (USE_MOCKS) {
    const num = Math.max(1, Math.min(120, Number(id) || 1))
    const all = generateAll()
    const hit = all.find(u => u.id === num) || all[0]
    return { data: hit }
  }
  try {
    const { data } = await api.get<{ data: User }>(`/users/${id}`)
    return data
  } catch {
    const num = Math.max(1, Math.min(120, Number(id) || 1))
    const all = generateAll()
    const hit = all.find(u => u.id === num) || all[0]
    return { data: hit }
  }
}

export async function updateUser(id: string, payload: Partial<User>): Promise<{ data: Partial<User>; updatedAt: string }> {
  if (USE_MOCKS) return { data: payload, updatedAt: new Date().toISOString() }
  try {
    const { data } = await api.put(`/users/${id}`, payload)
    return data as any
  } catch {
    return { data: payload, updatedAt: new Date().toISOString() }
  }
}
