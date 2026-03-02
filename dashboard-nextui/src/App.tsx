import { useState } from 'react'
import './App.css'
import {
  Navbar, NavbarBrand, NavbarContent, NavbarItem,
  Card, CardHeader, CardBody,
  Table, TableHeader, TableColumn, TableBody, TableRow, TableCell,
  Chip, Button, Divider,
} from '@heroui/react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import {
  stats, revenueData, userGrowthData, orders, activities,
  type Order,
} from './data'

const statusColorMap: Record<Order['status'], 'success' | 'warning' | 'danger' | 'primary'> = {
  Completed: 'success',
  Pending: 'warning',
  Cancelled: 'danger',
  Processing: 'primary',
}

const iconMap: Record<string, string> = {
  revenue: '\uD83D\uDCB0',
  users: '\uD83D\uDC65',
  orders: '\uD83D\uDCE6',
  growth: '\uD83D\uDCC8',
}

function App() {
  const [dark, setDark] = useState(false)

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    if (next) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <Navbar isBordered maxWidth="full">
        <NavbarBrand>
          <p className="font-bold text-xl">Dashboard</p>
        </NavbarBrand>
        <NavbarContent justify="end">
          <NavbarItem>
            <Chip color="secondary" variant="flat">HeroUI</Chip>
          </NavbarItem>
          <NavbarItem>
            <Button size="sm" variant="flat" onPress={toggleDark}>
              {dark ? '\u2600\uFE0F Light' : '\uD83C\uDF19 Dark'}
            </Button>
          </NavbarItem>
        </NavbarContent>
      </Navbar>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.title} shadow="sm">
              <CardBody className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-default-500">{s.title}</p>
                    <p className="text-2xl font-bold mt-1">{s.value}</p>
                    <Chip
                      size="sm"
                      color={s.changeType === 'positive' ? 'success' : 'danger'}
                      variant="flat"
                      className="mt-2"
                    >
                      {s.change}
                    </Chip>
                  </div>
                  <span className="text-3xl">{iconMap[s.icon]}</span>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card shadow="sm">
            <CardHeader className="px-4 pt-4 pb-0">
              <h3 className="text-lg font-semibold">Revenue Overview</h3>
            </CardHeader>
            <CardBody className="p-4">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>

          <Card shadow="sm">
            <CardHeader className="px-4 pt-4 pb-0">
              <h3 className="text-lg font-semibold">User Growth</h3>
            </CardHeader>
            <CardBody className="p-4">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        </div>

        {/* Orders Table */}
        <Card shadow="sm">
          <CardHeader className="px-4 pt-4 pb-0">
            <h3 className="text-lg font-semibold">Recent Orders</h3>
          </CardHeader>
          <CardBody className="p-4">
            <Table aria-label="Orders table" removeWrapper>
              <TableHeader>
                <TableColumn>ORDER ID</TableColumn>
                <TableColumn>CUSTOMER</TableColumn>
                <TableColumn>AMOUNT</TableColumn>
                <TableColumn>STATUS</TableColumn>
                <TableColumn>DATE</TableColumn>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>${order.amount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Chip
                        size="sm"
                        color={statusColorMap[order.status]}
                        variant="flat"
                      >
                        {order.status}
                      </Chip>
                    </TableCell>
                    <TableCell>{order.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardBody>
        </Card>

        {/* Activity + Footer */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Recent Activity */}
          <Card shadow="sm">
            <CardHeader className="px-4 pt-4 pb-0">
              <h3 className="text-lg font-semibold">Recent Activity</h3>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3">
                {activities.map((a) => (
                  <div key={a.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">{a.action}</p>
                        <p className="text-sm text-default-500">{a.user}</p>
                      </div>
                      <span className="text-xs text-default-400">{a.time}</span>
                    </div>
                    {a.id < activities.length && <Divider className="mt-3" />}
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Tech Details */}
          <Card shadow="sm">
            <CardHeader className="px-4 pt-4 pb-0">
              <h3 className="text-lg font-semibold">Tech Details</h3>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-2">
                {[
                  ['Framework', 'React 19 + TypeScript'],
                  ['Build Tool', 'Vite'],
                  ['UI Library', 'HeroUI (NextUI v2)'],
                  ['Charts', 'Recharts'],
                  ['CSS', 'Tailwind CSS v4'],
                  ['Port', '5008'],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-default-500">{label}</span>
                    <Chip size="sm" variant="flat">{value}</Chip>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default App
