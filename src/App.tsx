import { AppShell, Container, Group, Title } from '@mantine/core'
import { Outlet, Link } from 'react-router-dom'

export default function App() {
  return (
    <AppShell header={{ height: 56 }} padding="md">
      <AppShell.Header>
        <Container size="lg" style={{ height: '100%', display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '100%', maxWidth: 960, display: 'flex', alignItems: 'center', height: '100%' }}>
            <Group justify="center" align="center" style={{ width: '100%' }}>
              <Title order={3} style={{ margin: 0 }}>
                <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Users</Link>
              </Title>
            </Group>
          </div>
        </Container>
      </AppShell.Header>
      <AppShell.Main>
        <Container size="lg" style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '100%', maxWidth: 960 }}>
            <Outlet />
          </div>
        </Container>
      </AppShell.Main>
    </AppShell>
  )
}
