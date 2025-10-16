import type { UsersResponse, User } from '../types'

function makeUser(id: number): User {
  const first = ['George','Janet','Emma','Eve','Charles','Tracey','Michael','Lindsay','Tobias','Lucille','Byron','George'][ (id-1) % 12 ]
  const last  = ['Bluth','Weaver','Wong','Holt','Morris','Ramos','Lawson','Ferguson','Funke','Bluth','Fields','Edwards'][ (id-1) % 12 ]
  return {
    id,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@reqres.in`,
    first_name: first,
    last_name: last,
    avatar: `https://reqres.in/img/faces/${((id-1)%12)+1}-image.jpg`,
  }
}

export const TOTAL = 120
export const PER_PAGE = 12
export function generateAll(): User[] { return Array.from({ length: TOTAL }, (_, i) => makeUser(i + 1)) }

export function filterUsers(all: User[], q?: string): User[] {
  if (!q) return all
  const s = q.toLowerCase()
  return all.filter(u =>
    u.first_name.toLowerCase().includes(s) ||
    u.last_name.toLowerCase().includes(s) ||
    u.email.toLowerCase().includes(s) ||
    String(u.id).includes(s)
  )
}

export function paginate(users: User[], page: number, perPage: number = PER_PAGE): UsersResponse {
  const total_pages = Math.ceil(users.length / perPage) || 1
  const safePage = Math.min(Math.max(1, page), total_pages)
  const start = (safePage - 1) * perPage
  const data = users.slice(start, start + perPage)
  return { page: safePage, per_page: perPage, total: users.length, total_pages, data }
}
