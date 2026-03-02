import { useState } from 'react';
import { ConfigProvider, theme as antTheme, Layout, Typography, Button, Card, Row, Col, Table, Tag, List, Space, Descriptions } from 'antd';
import { DollarOutlined, UserOutlined, ShoppingCartOutlined, RiseOutlined, BulbOutlined, BulbFilled } from '@ant-design/icons';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { stats, revenueData, userGrowthData, orders, activities } from './data';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const statusColor: Record<string, string> = {
  Completed: 'green', Pending: 'orange', Cancelled: 'red', Processing: 'blue',
};

const iconMap: Record<string, React.ReactNode> = {
  revenue: <DollarOutlined style={{ fontSize: 20 }} />,
  users: <UserOutlined style={{ fontSize: 20 }} />,
  orders: <ShoppingCartOutlined style={{ fontSize: 20 }} />,
  growth: <RiseOutlined style={{ fontSize: 20 }} />,
};

const columns = [
  { title: 'Order ID', dataIndex: 'id', key: 'id' },
  { title: 'Customer', dataIndex: 'customer', key: 'customer' },
  { title: 'Amount', dataIndex: 'amount', key: 'amount', align: 'right' as const, render: (v: number) => `$${v.toFixed(2)}` },
  { title: 'Status', dataIndex: 'status', key: 'status', render: (s: string) => <Tag color={statusColor[s]}>{s}</Tag> },
  { title: 'Date', dataIndex: 'date', key: 'date' },
];

export default function App() {
  const [dark, setDark] = useState(false);
  const chartColor = dark ? '#69b1ff' : '#1677ff';
  const chartColor2 = dark ? '#b37feb' : '#722ed1';

  return (
    <ConfigProvider theme={{ algorithm: dark ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm }}>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
          <Title level={4} style={{ color: 'white', margin: 0 }}>Dashboard</Title>
          <Space>
            <Tag style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', background: 'transparent' }}>Ant Design</Tag>
            <Button
              type="text"
              icon={dark ? <BulbOutlined /> : <BulbFilled />}
              onClick={() => setDark(!dark)}
              style={{ color: 'white' }}
            />
          </Space>
        </Header>
        <Content style={{ padding: 24 }}>
          {/* Stat Cards */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            {stats.map((stat) => (
              <Col xs={24} sm={12} md={6} key={stat.title}>
                <Card>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text type="secondary">{stat.title}</Text>
                    {iconMap[stat.icon]}
                  </div>
                  <Title level={3} style={{ margin: 0 }}>{stat.value}</Title>
                  <Text type={stat.changeType === 'positive' ? 'success' : 'danger'}>
                    {stat.change} from last month
                  </Text>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Charts */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} md={12}>
              <Card title="Monthly Revenue">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" /><YAxis /><Tooltip />
                    <Bar dataKey="value" fill={chartColor} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card title="User Growth">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" /><YAxis /><Tooltip />
                    <Line type="monotone" dataKey="value" stroke={chartColor2} strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>

          {/* Table */}
          <Card title="Recent Orders" style={{ marginBottom: 24 }}>
            <Table dataSource={orders} columns={columns} rowKey="id" pagination={false} size="middle" />
          </Card>

          {/* Activity */}
          <Card title="Recent Activity" style={{ marginBottom: 24 }}>
            <List
              dataSource={activities}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<div style={{ width: 8, height: 8, borderRadius: '50%', background: '#1677ff', marginTop: 6 }} />}
                    title={`${item.action} — ${item.user}`}
                    description={item.time}
                  />
                </List.Item>
              )}
            />
          </Card>

          {/* Tech Footer */}
          <Card>
            <Title level={5}>Tech Details</Title>
            <Descriptions column={{ xs: 1, sm: 2, md: 3 }} size="small">
              <Descriptions.Item label="Library">Ant Design v5</Descriptions.Item>
              <Descriptions.Item label="Styling Approach">CSS-in-JS (cssinjs) + design tokens</Descriptions.Item>
              <Descriptions.Item label="Theme Mechanism">ConfigProvider + theme algorithms</Descriptions.Item>
              <Descriptions.Item label="Charts">Recharts</Descriptions.Item>
              <Descriptions.Item label="Philosophy">Enterprise-grade React UI library from Alibaba — comprehensive design system with design tokens and powerful data components.</Descriptions.Item>
            </Descriptions>
          </Card>
        </Content>
      </Layout>
    </ConfigProvider>
  );
}
