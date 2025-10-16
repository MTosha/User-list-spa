import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchUser } from '../api/users'
import { Avatar, Badge, Button, Group, Paper, Stack, Text, Title } from '@mantine/core'
import EditUserModal from '../components/EditUserModal'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'

export default function UserPage() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const [opened, { open, close }] = useDisclosure(false)

  const { data, isError } = useQuery({
    queryKey: ['user', id],
    queryFn: () => fetchUser(id),
    enabled: Boolean(id),
  })

  if (isError || !data) return <Text>Пользователь не найден</Text>

  const u = data.data

  return (
    <Stack gap="md" style={{ margin: '0 auto', maxWidth: 960 }}>
      <Group justify="space-between">
        <Group>
          <Avatar src={u.avatar} size="lg" radius="xl" />
          <div>
            <Title order={3}>{u.first_name} {u.last_name}</Title>
            <Text c="dimmed">{u.email}</Text>
          </div>
        </Group>
        <Group>
          <Button variant="default" onClick={() => nav(-1)}>Назад</Button>
          <Button onClick={open}>Редактировать</Button>
        </Group>
      </Group>

      <Paper withBorder p="md" radius="md">
        <Group>
          <Badge variant="light">ID: {u.id}</Badge>
          <Badge variant="light" color="grape">Email</Badge>
          <Text>{u.email}</Text>
        </Group>
      </Paper>

      <EditUserModal
        user={u}
        opened={opened}
        onClose={close}
        onSuccess={() => notifications.show({ color: 'green', title: 'Успех', message: 'Данные обновлены (mock API)' })}
        onError={() => notifications.show({ color: 'red', title: 'Ошибка', message: 'Не удалось сохранить' })}
      />
    </Stack>
  )
}
