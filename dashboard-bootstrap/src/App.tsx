import { useState, useEffect } from 'react';
import { Navbar, Container, Row, Col, Card, Table, Badge, ListGroup, Button } from 'react-bootstrap';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { stats, revenueData, userGrowthData, orders, activities } from './data';

const statusVariant: Record<string, string> = {
  Completed: 'success', Pending: 'warning', Cancelled: 'danger', Processing: 'info',
};

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const chartColor = dark ? '#6ea8fe' : '#0d6efd';
  const chartColor2 = dark ? '#c29ffa' : '#6f42c1';

  return (
    <>
      <Navbar bg={dark ? 'dark' : 'primary'} variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand>Dashboard</Navbar.Brand>
          <div className="d-flex align-items-center gap-2">
            <Badge bg="outline-light" className="border text-white">React Bootstrap</Badge>
            <Button variant="outline-light" size="sm" onClick={() => setDark(!dark)}>
              {dark ? '☀️' : '🌙'}
            </Button>
          </div>
        </Container>
      </Navbar>

      <Container>
        {/* Stat Cards */}
        <Row className="mb-4 g-3">
          {stats.map((stat) => (
            <Col xs={12} sm={6} md={3} key={stat.title}>
              <Card>
                <Card.Body>
                  <div className="d-flex justify-content-between mb-2">
                    <small className="text-muted">{stat.title}</small>
                  </div>
                  <h3 className="fw-bold">{stat.value}</h3>
                  <small className={stat.changeType === 'positive' ? 'text-success' : 'text-danger'}>
                    {stat.change} from last month
                  </small>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Charts */}
        <Row className="mb-4 g-3">
          <Col md={6}>
            <Card>
              <Card.Body>
                <Card.Title>Monthly Revenue</Card.Title>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" /><YAxis /><Tooltip />
                    <Bar dataKey="value" fill={chartColor} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card>
              <Card.Body>
                <Card.Title>User Growth</Card.Title>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" /><YAxis /><Tooltip />
                    <Line type="monotone" dataKey="value" stroke={chartColor2} strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Table */}
        <Card className="mb-4">
          <Card.Body>
            <Card.Title>Recent Orders</Card.Title>
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Order ID</th><th>Customer</th><th className="text-end">Amount</th><th>Status</th><th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td className="text-end">${order.amount.toFixed(2)}</td>
                    <td><Badge bg={statusVariant[order.status]}>{order.status}</Badge></td>
                    <td>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>

        {/* Activity */}
        <Card className="mb-4">
          <Card.Body>
            <Card.Title>Recent Activity</Card.Title>
            <ListGroup variant="flush">
              {activities.map((item) => (
                <ListGroup.Item key={item.id}>
                  <div className="d-flex align-items-center gap-2">
                    <span className="rounded-circle bg-primary d-inline-block" style={{ width: 8, height: 8 }} />
                    <div>
                      <div className="small">{item.action} — {item.user}</div>
                      <div className="text-muted" style={{ fontSize: '0.75rem' }}>{item.time}</div>
                    </div>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card.Body>
        </Card>

        {/* Tech Footer */}
        <Card className="mb-4 border">
          <Card.Body>
            <Card.Title>Tech Details</Card.Title>
            <Row className="g-3">
              <Col sm={6} md={4}><small className="text-muted d-block">Library</small><span>React Bootstrap v2</span></Col>
              <Col sm={6} md={4}><small className="text-muted d-block">Styling Approach</small><span>Bootstrap CSS + React components</span></Col>
              <Col sm={6} md={4}><small className="text-muted d-block">Theme Mechanism</small><span>data-bs-theme attribute (Bootstrap 5.3)</span></Col>
              <Col sm={6} md={4}><small className="text-muted d-block">Charts</small><span>Recharts</span></Col>
              <Col sm={6} md={4}><small className="text-muted d-block">Philosophy</small><span>Bootstrap rebuilt for React — familiar Bootstrap components as proper React components without jQuery.</span></Col>
            </Row>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}
