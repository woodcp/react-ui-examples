import { useState, useMemo } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import {
  AppBar, Toolbar, Typography, IconButton, Container, Grid, Card, CardContent,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Chip, List, ListItem, ListItemText, ListItemIcon, Box, Divider
} from '@mui/material';
import {
  DarkMode, LightMode, AttachMoney, People, ShoppingCart, TrendingUp,
  Circle
} from '@mui/icons-material';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from 'recharts';
import { stats, revenueData, userGrowthData, orders, activities } from './data';

const statusColor: Record<string, 'success' | 'warning' | 'error' | 'info'> = {
  Completed: 'success',
  Pending: 'warning',
  Cancelled: 'error',
  Processing: 'info',
};

const iconMap: Record<string, React.ReactNode> = {
  revenue: <AttachMoney />,
  users: <People />,
  orders: <ShoppingCart />,
  growth: <TrendingUp />,
};

export default function App() {
  const [dark, setDark] = useState(false);
  const theme = useMemo(() => createTheme({ palette: { mode: dark ? 'dark' : 'light' } }), [dark]);
  const chartColor = dark ? '#90caf9' : '#1976d2';
  const chartColorSecondary = dark ? '#ce93d8' : '#9c27b0';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Dashboard</Typography>
          <Chip label="Material UI" size="small" sx={{ mr: 2, color: 'inherit', borderColor: 'rgba(255,255,255,0.5)' }} variant="outlined" />
          <IconButton color="inherit" onClick={() => setDark(!dark)}>
            {dark ? <LightMode /> : <DarkMode />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        {/* Stat Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.title}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">{stat.title}</Typography>
                    {iconMap[stat.icon]}
                  </Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>{stat.value}</Typography>
                  <Typography variant="body2" color={stat.changeType === 'positive' ? 'success.main' : 'error.main'}>
                    {stat.change} from last month
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Charts */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Monthly Revenue</Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill={chartColor} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>User Growth</Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke={chartColorSecondary} strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Data Table */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Recent Orders</Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Order ID</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell align="right">${order.amount.toFixed(2)}</TableCell>
                      <TableCell>
                        <Chip label={order.status} color={statusColor[order.status]} size="small" />
                      </TableCell>
                      <TableCell>{order.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Activity List */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Recent Activity</Typography>
            <List>
              {activities.map((item, i) => (
                <Box key={item.id}>
                  {i > 0 && <Divider />}
                  <ListItem>
                    <ListItemIcon><Circle sx={{ fontSize: 10 }} color="primary" /></ListItemIcon>
                    <ListItemText
                      primary={`${item.action} — ${item.user}`}
                      secondary={item.time}
                    />
                  </ListItem>
                </Box>
              ))}
            </List>
          </CardContent>
        </Card>

        {/* Tech Footer */}
        <Paper sx={{ p: 3 }} variant="outlined">
          <Typography variant="h6" gutterBottom>Tech Details</Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="body2" color="text.secondary">Library</Typography>
              <Typography variant="body1">Material UI (MUI) v6</Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="body2" color="text.secondary">Styling Approach</Typography>
              <Typography variant="body1">Emotion (CSS-in-JS) + sx prop</Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="body2" color="text.secondary">Theme Mechanism</Typography>
              <Typography variant="body1">ThemeProvider + createTheme</Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="body2" color="text.secondary">Charts</Typography>
              <Typography variant="body1">Recharts</Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="body2" color="text.secondary">Philosophy</Typography>
              <Typography variant="body1">Google's Material Design — comprehensive, opinionated component library with built-in theming and accessibility.</Typography>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </ThemeProvider>
  );
}
