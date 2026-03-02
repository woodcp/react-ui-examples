import { useState } from 'react';
import { DollarSign, Users, ShoppingCart, TrendingUp, Sun, Moon } from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from 'recharts';
import { stats, revenueData, userGrowthData, orders, activities } from './data';

const statusClasses: Record<string, string> = {
  Completed: 'bg-success text-success-foreground',
  Pending: 'bg-warning text-warning-foreground',
  Cancelled: 'bg-destructive text-white',
  Processing: 'bg-primary text-primary-foreground',
};

const iconMap: Record<string, React.ReactNode> = {
  revenue: <DollarSign className="h-4 w-4 text-muted-foreground" />,
  users: <Users className="h-4 w-4 text-muted-foreground" />,
  orders: <ShoppingCart className="h-4 w-4 text-muted-foreground" />,
  growth: <TrendingUp className="h-4 w-4 text-muted-foreground" />,
};

export default function App() {
  const [dark, setDark] = useState(false);

  const toggle = () => {
    setDark(!dark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <div className="flex items-center gap-3">
            <span className="text-xs px-2.5 py-0.5 rounded-full border border-border font-medium">shadcn/ui</span>
            <button
              onClick={toggle}
              className="inline-flex items-center justify-center rounded-md w-9 h-9 border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.title} className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">{stat.title}</span>
                {iconMap[stat.icon]}
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs ${stat.changeType === 'positive' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {stat.change} from last month
              </p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
            <h3 className="font-semibold mb-4">Monthly Revenue</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" /><YAxis /><Tooltip />
                <Bar dataKey="value" fill={dark ? '#a5b4fc' : '#4f46e5'} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
            <h3 className="font-semibold mb-4">User Growth</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" /><YAxis /><Tooltip />
                <Line type="monotone" dataKey="value" stroke={dark ? '#c4b5fd' : '#7c3aed'} strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm">
          <div className="p-6 pb-2">
            <h3 className="font-semibold">Recent Orders</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left text-sm text-muted-foreground">
                  <th className="px-6 py-3 font-medium">Order ID</th>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium text-right">Amount</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0 text-sm">
                    <td className="px-6 py-3 font-medium">{order.id}</td>
                    <td className="px-6 py-3">{order.customer}</td>
                    <td className="px-6 py-3 text-right">${order.amount.toFixed(2)}</td>
                    <td className="px-6 py-3">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClasses[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-3">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity */}
        <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {activities.map((item) => (
              <div key={item.id} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                <div className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                <div>
                  <p className="text-sm">{item.action} — {item.user}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Footer */}
        <div className="rounded-xl border border-border p-6">
          <h3 className="font-semibold mb-4">Tech Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div><span className="text-muted-foreground block">Library</span>shadcn/ui + Tailwind CSS v4</div>
            <div><span className="text-muted-foreground block">Styling Approach</span>Tailwind utilities + CSS variables</div>
            <div><span className="text-muted-foreground block">Theme Mechanism</span>CSS custom properties + dark class</div>
            <div><span className="text-muted-foreground block">Charts</span>Recharts</div>
            <div><span className="text-muted-foreground block">Philosophy</span>Not a component library — copy/paste components you own. Built on Radix UI + Tailwind CSS with full customization control.</div>
          </div>
        </div>
      </main>
    </div>
  );
}
