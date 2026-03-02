import { useMantineColorScheme, AppShell, Group, Title, Badge, ActionIcon, SimpleGrid, Card, Text, Table, List, ThemeIcon, Container, Paper, Grid } from '@mantine/core';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { stats, revenueData, userGrowthData, orders, activities } from './data';

const statusColor: Record<string, string> = {
  Completed: 'green', Pending: 'yellow', Cancelled: 'red', Processing: 'blue',
};

export default function App() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const dark = colorScheme === 'dark';
  const chartColor = dark ? '#69b1ff' : '#228be6';
  const chartColor2 = dark ? '#b37feb' : '#7950f2';

  return (
    <AppShell header={{ height: 56 }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Title order={4}>Dashboard</Title>
          <Group>
            <Badge variant="outline">Mantine</Badge>
            <ActionIcon variant="default" onClick={toggleColorScheme} size="lg">
              {dark ? '☀️' : '🌙'}
            </ActionIcon>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Main>
        <Container size="xl">
          {/* Stat Cards */}
          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} mb="lg">
            {stats.map((stat) => (
              <Card key={stat.title} shadow="sm" padding="lg" withBorder>
                <Group justify="space-between" mb="xs">
                  <Text size="sm" c="dimmed">{stat.title}</Text>
                </Group>
                <Title order={2}>{stat.value}</Title>
                <Text size="sm" c={stat.changeType === 'positive' ? 'green' : 'red'}>
                  {stat.change} from last month
                </Text>
              </Card>
            ))}
          </SimpleGrid>

          {/* Charts */}
          <Grid mb="lg">
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Card shadow="sm" padding="lg" withBorder>
                <Title order={5} mb="md">Monthly Revenue</Title>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" /><YAxis /><Tooltip />
                    <Bar dataKey="value" fill={chartColor} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Card shadow="sm" padding="lg" withBorder>
                <Title order={5} mb="md">User Growth</Title>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" /><YAxis /><Tooltip />
                    <Line type="monotone" dataKey="value" stroke={chartColor2} strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Grid.Col>
          </Grid>

          {/* Table */}
          <Card shadow="sm" padding="lg" withBorder mb="lg">
            <Title order={5} mb="md">Recent Orders</Title>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Order ID</Table.Th>
                  <Table.Th>Customer</Table.Th>
                  <Table.Th style={{ textAlign: 'right' }}>Amount</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Date</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {orders.map((order) => (
                  <Table.Tr key={order.id}>
                    <Table.Td>{order.id}</Table.Td>
                    <Table.Td>{order.customer}</Table.Td>
                    <Table.Td style={{ textAlign: 'right' }}>${order.amount.toFixed(2)}</Table.Td>
                    <Table.Td><Badge color={statusColor[order.status]} variant="light">{order.status}</Badge></Table.Td>
                    <Table.Td>{order.date}</Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Card>

          {/* Activity */}
          <Card shadow="sm" padding="lg" withBorder mb="lg">
            <Title order={5} mb="md">Recent Activity</Title>
            <List spacing="sm" icon={<ThemeIcon size={10} radius="xl"><span /></ThemeIcon>}>
              {activities.map((item) => (
                <List.Item key={item.id}>
                  <Text size="sm">{item.action} — {item.user}</Text>
                  <Text size="xs" c="dimmed">{item.time}</Text>
                </List.Item>
              ))}
            </List>
          </Card>

          {/* Tech Footer */}
          <Paper p="lg" withBorder>
            <Title order={5} mb="md">Tech Details</Title>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
              <div><Text size="sm" c="dimmed">Library</Text><Text size="sm">Mantine v8</Text></div>
              <div><Text size="sm" c="dimmed">Styling Approach</Text><Text size="sm">CSS Modules + PostCSS</Text></div>
              <div><Text size="sm" c="dimmed">Theme Mechanism</Text><Text size="sm">MantineProvider + useMantineColorScheme</Text></div>
              <div><Text size="sm" c="dimmed">Charts</Text><Text size="sm">Recharts</Text></div>
              <div><Text size="sm" c="dimmed">Philosophy</Text><Text size="sm">Full-featured React component library — hooks-first, accessible, with built-in form management and notifications.</Text></div>
            </SimpleGrid>
          </Paper>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
