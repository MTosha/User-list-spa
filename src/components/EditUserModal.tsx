import { Button, Group, Modal, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateUser } from '../api/users'
import type { User } from '../types'

type Props = { user: User; opened: boolean; onClose: () => void; onSuccess?: () => void; onError?: () => void }

export default function EditUserModal({ user, opened, onClose, onSuccess, onError }: Props) {
  const qc = useQueryClient()

  const form = useForm({
    initialValues: { first_name: user.first_name, last_name: user.last_name, email: user.email },
    validate: {
      first_name: (v) => (v ? null : 'Обязательное поле'),
      last_name: (v) => (v ? null : 'Обязательное поле'),
      email: (v) => (/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v) ? null : 'Некорректный email'),
    }
  })

  const mutation = useMutation({
    mutationFn: (payload: Partial<User>) => updateUser(String(user.id), payload),
    onSuccess: () => {
      qc.setQueryData(['user', String(user.id)], { data: { ...user, ...form.values } })
      qc.setQueriesData({ queryKey: ['users'] }, (old: any) => {
        if (!old) return old
        if (Array.isArray(old)) return old
        return { ...old, data: old.data?.map((u: User) => u.id === user.id ? { ...u, ...form.values } : u) }
      })
      onSuccess?.(); onClose()
    },
    onError: () => onError?.(),
  })

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={`Редактирование #${user.id}`}
      centered
      size="md"
      overlayProps={{ opacity: 0.55, blur: 3 }}
      radius="md"
      withCloseButton
    >
      <form onSubmit={form.onSubmit((values) => mutation.mutate(values))}>
        <TextInput label="First name" withAsterisk {...form.getInputProps('first_name')} />
        <TextInput mt="sm" label="Last name" withAsterisk {...form.getInputProps('last_name')} />
        <TextInput mt="sm" label="Email" withAsterisk {...form.getInputProps('email')} />
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={onClose}>Отмена</Button>
          <Button type="submit" loading={mutation.isPending}>Сохранить</Button>
        </Group>
      </form>
    </Modal>
  )
}
