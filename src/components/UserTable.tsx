import { Table, TextInput, Group, Pagination, Paper, Box, ScrollArea } from '@mantine/core'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchUsers } from '../api/users'

type Props = { page: number; onPageChange: (p: number) => void }

const HISTORY_KEY = 'users.search.history'
const MAX_HISTORY = 6

export default function UserTable({ page, onPageChange }: Props) {
  const [q, setQ] = useState('')
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Не дергаем лишний раз роутер — если уже страница 1, не меняем
  useEffect(() => {
    if (q && page !== 1) onPageChange(1)
  }, [q])

  const { data, isError } = useQuery({
    queryKey: ['users', page, q],
    queryFn: () => fetchUsers(page, q || undefined),
    keepPreviousData: true,
    staleTime: 30_000,
  })

  // История запросов
  const [history, setHistory] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]') } catch { return [] }
  })

  const commitHistory = (query: string) => {
    const s = query.trim()
    if (!s) return
    setHistory(prev => {
      const next = [s, ...prev.filter(v => v !== s)].slice(0, MAX_HISTORY)
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitHistory(q)
    if (e.key === 'Escape') { setFocused(false); inputRef.current?.blur() }
  }

  const rows = useMemo(() => {
    if (isError) {
      return (
        <Table.Tr><Table.Td colSpan={4}>Не удалось загрузить данные</Table.Td></Table.Tr>
      )
    }
    if (!data) {
      // Первичная загрузка — без спиннеров, просто сообщение
      return (
        <Table.Tr><Table.Td colSpan={4}>Загрузка…</Table.Td></Table.Tr>
      )
    }
    if (data.data.length === 0) {
      return (
        <Table.Tr><Table.Td colSpan={4}>Ничего не найдено</Table.Td></Table.Tr>
      )
    }
    return data.data.map(u => (
      <Table.Tr key={u.id}>
        <Table.Td><Link to={`/users/${u.id}`}>{u.id}</Link></Table.Td>
        <Table.Td>{u.first_name}</Table.Td>
        <Table.Td>{u.last_name}</Table.Td>
        <Table.Td>{u.email}</Table.Td>
      </Table.Tr>
    ))
  }, [data, isError])

  return (
    <Paper withBorder p="md" radius="md" style={{ margin: '0 auto' }}>
      <Group justify="space-between" mb="sm" align="start">
        <Box style={{ position: 'relative', width: '100%', maxWidth: 420 }}>
          <TextInput
            ref={inputRef}
            placeholder="Поиск по имени, email или ID"
            value={q}
            onChange={(e) => setQ(e.currentTarget.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}  // даём шанс кликнуть по истории
            onKeyDown={onKeyDown}
          />
          {focused && history.length > 0 && (
            <Paper withBorder radius="sm" style={{ position: 'absolute', left: 0, right: 0, top: 'calc(100% + 6px)', zIndex: 5 }}>
              <ScrollArea.Autosize mah={180}>
                <Table withRowBorders={false} highlightOnHover>
                  <Table.Tbody>
                    {history.map((h) => (
                      <Table.Tr key={h} onMouseDown={(e) => e.preventDefault()} onClick={() => { setQ(h); commitHistory(h); inputRef.current?.focus() }} style={{ cursor: 'pointer' }}>
                        <Table.Td>{h}</Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </ScrollArea.Autosize>
            </Paper>
          )}
        </Box>
      </Group>

      <Table striped highlightOnHover withRowBorders>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>ID</Table.Th>
            <Table.Th>First Name</Table.Th>
            <Table.Th>Last Name</Table.Th>
            <Table.Th>Email</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>

      <Group justify="center" mt="md">
        <Pagination total={data?.total_pages || 1} value={data?.page || page} onChange={onPageChange} />
      </Group>
    </Paper>
  )
}
