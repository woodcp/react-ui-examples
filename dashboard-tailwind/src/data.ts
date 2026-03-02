export interface StatCard {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  icon: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface Order {
  id: string;
  customer: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Cancelled' | 'Processing';
  date: string;
}

export interface ActivityItem {
  id: number;
  action: string;
  user: string;
  time: string;
}

export const stats: StatCard[] = [
  { title: 'Total Revenue', value: '$54,239', change: '+12.5%', changeType: 'positive', icon: 'revenue' },
  { title: 'Active Users', value: '2,345', change: '+8.2%', changeType: 'positive', icon: 'users' },
  { title: 'Orders', value: '1,234', change: '-3.1%', changeType: 'negative', icon: 'orders' },
  { title: 'Growth', value: '23.5%', change: '+4.6%', changeType: 'positive', icon: 'growth' },
];

export const revenueData: ChartDataPoint[] = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
  { name: 'Aug', value: 6500 },
  { name: 'Sep', value: 8000 },
  { name: 'Oct', value: 7500 },
  { name: 'Nov', value: 9000 },
  { name: 'Dec', value: 8500 },
];

export const userGrowthData: ChartDataPoint[] = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 600 },
  { name: 'Mar', value: 800 },
  { name: 'Apr', value: 1000 },
  { name: 'May', value: 1200 },
  { name: 'Jun', value: 1500 },
  { name: 'Jul', value: 1800 },
  { name: 'Aug', value: 2000 },
  { name: 'Sep', value: 2200 },
  { name: 'Oct', value: 2500 },
  { name: 'Nov', value: 2800 },
  { name: 'Dec', value: 3200 },
];

export const orders: Order[] = [
  { id: 'ORD-001', customer: 'Alice Johnson', amount: 234.50, status: 'Completed', date: '2025-01-15' },
  { id: 'ORD-002', customer: 'Bob Smith', amount: 129.99, status: 'Pending', date: '2025-01-14' },
  { id: 'ORD-003', customer: 'Carol White', amount: 549.00, status: 'Processing', date: '2025-01-13' },
  { id: 'ORD-004', customer: 'David Brown', amount: 89.99, status: 'Completed', date: '2025-01-12' },
  { id: 'ORD-005', customer: 'Eve Davis', amount: 312.75, status: 'Cancelled', date: '2025-01-11' },
  { id: 'ORD-006', customer: 'Frank Miller', amount: 178.50, status: 'Completed', date: '2025-01-10' },
  { id: 'ORD-007', customer: 'Grace Wilson', amount: 445.00, status: 'Processing', date: '2025-01-09' },
  { id: 'ORD-008', customer: 'Henry Taylor', amount: 67.25, status: 'Pending', date: '2025-01-08' },
];

export const activities: ActivityItem[] = [
  { id: 1, action: 'New order placed', user: 'Alice Johnson', time: '2 minutes ago' },
  { id: 2, action: 'Payment received', user: 'Bob Smith', time: '15 minutes ago' },
  { id: 3, action: 'Order shipped', user: 'Carol White', time: '1 hour ago' },
  { id: 4, action: 'New user registered', user: 'David Brown', time: '2 hours ago' },
  { id: 5, action: 'Refund processed', user: 'Eve Davis', time: '3 hours ago' },
];
